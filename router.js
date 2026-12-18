'use strict';
/**
 * Free-AI failover router (tự viết, Node stdlib, không dependency).
 * Chuỗi upstream OpenAI-compatible: có key thì ưu tiên key (Gemini/Groq/Z.AI/
 * OpenRouter/Cloudflare), hết quota/lỗi thì tự chuyển xuống anonymous
 * (Kilo -> BlockRun -> OVH). Không cần key vẫn chạy được nhờ anonymous.
 *
 * Env (tất cả tùy chọn):
 *   GEMINI_API_KEY, GROQ_API_KEY, ZAI_API_KEY, OPENROUTER_API_KEY,
 *   CLOUDFLARE_API_TOKEN + CLOUDFLARE_ACCOUNT_ID,
 *   UPSTREAM_BASE_URL + UPSTREAM_API_KEY + UPSTREAM_MODEL (cấu hình cũ, ưu tiên đầu),
 *   FREE_ANON=0 để tắt anonymous, UPSTREAM_TIMEOUT_MS (mặc định 60000).
 */
function defaultUpstreams(env = process.env) {
  const list = [];
  if (env.UPSTREAM_API_KEY) list.push({
    name: 'legacy-upstream', base: (env.UPSTREAM_BASE_URL || 'https://api.groq.com/openai/v1').replace(/\/$/, ''),
    key: env.UPSTREAM_API_KEY, model: env.UPSTREAM_MODEL || 'qwen/qwen3.8-27b', vision: true, minTokens: 0,
  });
  if (env.GEMINI_API_KEY) list.push({
    name: 'gemini', base: 'https://generativelanguage.googleapis.com/v1beta/openai',
    key: env.GEMINI_API_KEY, model: env.GEMINI_MODEL || 'gemini-3.8-flash', vision: true, minTokens: 0,
  });
  if (env.GROQ_API_KEY) list.push({
    name: 'groq', base: 'https://api.groq.com/openai/v1',
    key: env.GROQ_API_KEY, model: env.GROQ_MODEL || 'qwen/qwen3.8-27b', vision: true, minTokens: 512,
  });
  if (env.ZAI_API_KEY) list.push({
    name: 'z-ai', base: 'https://api.z.ai/api/paas/v4',
    key: env.ZAI_API_KEY, model: env.ZAI_MODEL || 'glm-4.6v-flash', vision: true, minTokens: 0,
  });
  if (env.OPENROUTER_API_KEY) list.push({
    name: 'openrouter', base: 'https://openrouter.ai/api/v1',
    key: env.OPENROUTER_API_KEY, model: env.OPENROUTER_MODEL || 'nvidia/nemotron-3.5-super-vl:free', vision: true, minTokens: 1024,
  });
  if (env.CLOUDFLARE_API_TOKEN && env.CLOUDFLARE_ACCOUNT_ID) list.push({
    name: 'cloudflare', base: `https://api.cloudflare.com/client/v4/accounts/${env.CLOUDFLARE_ACCOUNT_ID}/ai/v1`,
    key: env.CLOUDFLARE_API_TOKEN, model: env.CLOUDFLARE_MODEL || '@cf/meta/llama-4-scout-17b-16e-instruct', vision: true, minTokens: 0,
  });
  if (env.FREE_ANON !== '0') {
    // Anonymous, đã test live 18/12/2026: Kilo + BlockRun đạt (vision + tiếng Việt),
    // OVH 429 liên tục từ IP test nên để cuối chuỗi.
    list.push({ name: 'kilo-anon', base: 'https://ai-gateway.kilo.ai/api/v1', key: '', model: 'nvidia/nemotron-3.5-super-vl:free', vision: true, minTokens: 1024 });
    list.push({ name: 'blockrun-anon', base: 'https://blockrun.ai/api/v1', key: '', model: 'nvidia/nemotron-3-super-120b', vision: true, minTokens: 1024 });
    list.push({ name: 'ovh-anon', base: 'https://oai.endpoints.kepler.ai.cloud.ovh.net/v1', key: '', model: 'Qwen2.5-VL-72B-Instruct', vision: true, minTokens: 0 });
  }
  return list;
}

function hasImage(messages) {
  return Array.isArray(messages) && messages.some(m => Array.isArray(m.content) &&
    m.content.some(c => c && (c.type === 'image_url' || c.type === 'input_image')));
}

function createRouter(upstreams, opts = {}) {
  const timeoutMs = opts.timeoutMs || Number(process.env.UPSTREAM_TIMEOUT_MS || 60000);
  const log = opts.log || ((s) => console.log('[router]', s));
  const fetchFn = opts.fetch || fetch;
  async function chatCompletion(payload) {
    const vision = hasImage(payload.messages);
    const chain = upstreams.filter(u => !vision || u.vision);
    if (!chain.length) return { status: 503, data: { error: { message: 'Không có upstream nào hỗ trợ vision trong cấu hình', type: 'config' } }, attempts: [] };
    const attempts = [];
    let last = null;
    for (const u of chain) {
      const body = { ...payload, model: u.model };
      // Model reasoning (Nemotron...) đốt token suy luận trước khi ra chữ:
      // max_tokens nhỏ -> content rỗng. Nâng sàn cho các upstream đó.
      if (u.minTokens && (!body.max_tokens || body.max_tokens < u.minTokens)) body.max_tokens = u.minTokens;
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), timeoutMs);
      const t0 = Date.now();
      try {
        const headers = { 'Content-Type': 'application/json' };
        if (u.key) headers.Authorization = 'Bearer ' + u.key;
        const r = await fetchFn(u.base.replace(/\/$/, '') + '/chat/completions',
          { method: 'POST', headers, body: JSON.stringify(body), signal: ctrl.signal });
        const text = await r.text();
        let data; try { data = JSON.parse(text); } catch { data = { raw: text }; }
        const content = data && data.choices && data.choices[0] && data.choices[0].message
          ? data.choices[0].message.content : null;
        const ms = Date.now() - t0;
        if (r.ok && content) {
          attempts.push({ upstream: u.name, status: r.status, ms, ok: true });
          if (attempts.length > 1) log(`failover thành công ở ${u.name} sau ${attempts.length - 1} lần lỗi`);
          return { status: 200, data, upstream: u.name, model: data.model || u.model, attempts };
        }
        const why = r.ok ? 'content rỗng (reasoning ăn hết max_tokens?)'
          : r.status === 429 ? '429 hết hạn mức/rate limit'
          : r.status >= 500 ? `${r.status} lỗi phía provider`
          : `${r.status} ${JSON.stringify(data).slice(0, 160)}`;
        attempts.push({ upstream: u.name, status: r.status, ms, ok: false, why });
        log(`${u.name} lỗi: ${why} (${ms}ms) -> chuyển upstream tiếp theo`);
        last = { status: r.ok ? 502 : r.status, data: r.ok ? { error: { message: 'Upstream trả content rỗng', type: 'upstream' } } : data };
      } catch (e) {
        const why = e.name === 'AbortError' ? `timeout ${timeoutMs}ms` : 'lỗi mạng: ' + e.message;
        attempts.push({ upstream: u.name, status: 0, ms: Date.now() - t0, ok: false, why });
        log(`${u.name} lỗi: ${why} -> chuyển upstream tiếp theo`);
        last = { status: 502, data: { error: { message: 'Không gọi được nhà cung cấp AI: ' + why, type: 'upstream' } } };
      } finally { clearTimeout(timer); }
    }
    log(`toàn bộ ${chain.length} upstream đều lỗi`);
    return { status: last ? last.status : 502, data: last ? last.data : { error: { message: 'Không có upstream', type: 'config' } }, attempts };
  }
  return { chatCompletion, upstreams: chainNames(upstreams) };
}
function chainNames(list) { return list.map(u => u.name + ':' + u.model); }

module.exports = { createRouter, defaultUpstreams, hasImage };

if (require.main === module) {
  // CLI test nhanh: node router.js "câu hỏi"
  const q = process.argv.slice(2).join(' ') || 'Viết một câu tiếng Việt chào anh em.';
  const router = createRouter(defaultUpstreams());
  console.log('Chuỗi upstream:', router.upstreams.join(' -> '));
  router.chatCompletion({ messages: [{ role: 'user', content: q }], max_tokens: 300 })
    .then(r => { console.log('HTTP', r.status, 'qua', r.upstream || '(không upstream nào đạt)'); console.log(JSON.stringify(r.data).slice(0, 800)); });
}
