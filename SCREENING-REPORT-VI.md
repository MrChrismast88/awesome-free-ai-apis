# Báo cáo sàng lọc API AI miễn phí (không thẻ) + failover — 18/12/2026

Nguồn đối chiếu: danh sách cộng đồng về API AI miễn phí (
89 provider theo repo). Repo chỉ là dữ liệu: không cài package, không chạy script
của repo, code kiểm thử/router tự viết. Hạn mức ghi "repo ghi" là chưa tự kiểm chứng;
chỉ các mục "test live" mới là số đo thật ngày 18/12/2026 từ máy này.

Nhu cầu của Diệt: (1) X Assist comment đọc bài + ảnh (vision bắt buộc, ~30/ngày),
(2) viết bài X Việt/Anh, dịch, tóm tắt, (3) code/agent phụ, (4) ảnh/video contest thỉnh thoảng.

## Kết luận ngắn

- **Dùng ngay không cần key:** Kilo AI Gateway anonymous và BlockRun anonymous —
  cả hai test live đạt vision + tiếng Việt. Đã cấu hình làm mặc định cuối chuỗi failover.
- **Nên lấy thêm 1–2 key free (2 phút/key, không thẻ):** Gemini (tiếng Việt/vision tốt nhất)
  và Groq (nhanh). Có key thì chất lượng comment ổn định hơn hẳn model anonymous.
- **OVH anonymous không dùng được lúc test:** 429 ở cả 4 lần gọi, 2 model khác nhau.
- Router failover đã tích hợp vào X Assist Hub; Hub giờ chạy được cả khi chưa cấu hình key nào.

## Kiểm thử live endpoint anonymous (tự viết `test_anonymous.py`, prompt Việt/Anh/ảnh)

| Provider | Endpoint | Model gửi | Kết quả đo thật |
|---|---|---|---|
| Kilo AI Gateway | `https://ai-gateway.kilo.ai/api/v1` | `nvidia/nemotron-3.5-super-vl:free` | HTTP 200 không key. VI: "Vội lên nắm ngay kèo mint NFT miễn phí này trước khi hết hạn…" (13,8s, max_tokens 1000). Vision ảnh xanh: "Ảnh này màu xanh." (6,6s). `kilo-auto/free` VI cũng đạt (10,5s, tự route Nemotron Ultra). Cost trong usage = 0. |
| BlockRun | `https://blockrun.ai/api/v1` | `nvidia/nemotron-3-super-120b` | HTTP 200 không key. Server tự thay model thành `nvidia/nemotron-3-nano-omni-30b-a3b-reasoning` (đúng như repo cảnh báo model bận thì model khác trả lời). VI đạt (10,6s), vision ảnh đỏ/xanh đều đúng ("Hình ảnh này màu xanh dương.", 15,0s). |
| OVH AI Endpoints | `https://oai.endpoints.kepler.ai.cloud.ovh.net/v1` | `Qwen2.5-VL-72B-Instruct`, `gpt-oss-20b` | HTTP 429 "API rate limit exceeded" cả 4/4 lần gọi dù cách nhau hàng chục giây. Repo ghi anonymous 2 RPM/IP/model — IP máy này có thể đã bị người khác dùng chung/chạm trần. **Không đạt**, chỉ để cuối chuỗi. |

Bài học kỹ thuật quan trọng: model Nemotron ở Kilo/BlockRun là model reasoning —
`max_tokens` nhỏ (30–120) thì token suy luận ăn hết, `content` rỗng dù HTTP 200.
Router đã xử lý: nâng sàn `max_tokens` lên 1024 cho upstream reasoning và coi
content rỗng là lỗi để chuyển upstream. Độ trễ anonymous 6–19s/lượt (có lần 45s
ở BlockRun lượt đầu) — đủ cho comment X (trần 30/ngày, giãn cách 90s), không hợp chat realtime.

## Bảng provider no-card đáng dùng theo nhu cầu

### Vision comment X + viết tiếng Việt (ưu tiên cao nhất)

| Provider | Model free | Hạn mức | Key? | Trạng thái |
|---|---|---|---|---|
| Google AI Studio (Gemini) | `gemini-3.8-flash` vision | Theo model, hiện trong AI Studio (repo ghi) | Cần key free, không thẻ — aistudio.google.com/apikey | Chưa test live (chưa có key của Diệt). Tiếng Việt/vision tốt nhất nhóm free theo kinh nghiệm dùng trước. |
| Groq | `qwen/qwen3.8-27b` | 30 RPM, ~1.000 req/ngày, 200K token/ngày (repo ghi) | Cần key free — console.groq.com/keys | Chưa test live đợt này (chưa có key). Extension đã dùng model này cho vision trước đó. |
| Z.AI | `glm-4.6v-flash` vision | ~1 req/s, ~1.000 req/ngày (repo ghi) | Cần key free, đăng ký email — z.ai | Chưa test live. Dự phòng vision tốt nếu Gemini/Groq hết quota. |
| Kilo anonymous | `nvidia/nemotron-3.5-super-vl:free` vision | 200 req/giờ/IP (repo ghi) | **Không cần** | **Test live đạt** (xem trên). Mặc định không key. |
| BlockRun anonymous | Nemotron (server tự chọn) vision | Không công bố trần (repo ghi) | **Không cần** | **Test live đạt**. Dự phòng sau Kilo; model bị thay tùy tải. |
| OpenRouter | `nvidia/nemotron-3.5-super-vl:free` vision | 20 RPM, 50 req/ngày (repo ghi) | Cần key free — openrouter.ai/keys | Chưa test live. 50/ngày vẫn đủ trần comment 30/ngày. |
| Cloudflare Workers AI | `@cf/meta/llama-4-scout-17b-16e-instruct` vision | 10.000 neurons/ngày (repo ghi) | Cần token + account id — dash.cloudflare.com | Chưa test live. Cấu hình rườm rà hơn, để cuối nhóm key. |

### Code / agent phụ

- Kilo `kilo-auto/free` (anonymous, test VI đạt, tự route model lớn) và BlockRun dùng luôn được.
- Groq `openai/gpt-oss-120b`, Z.AI `glm-4.7-flash`, OpenRouter các model `:free` khi có key.
- Repo còn nhiều provider code free khác (FreeInference, Pollinations…) nhưng
  không hơn nhóm trên cho nhu cầu hiện tại; không đưa vào chuỗi để tránh loãng.

### Ảnh / video contest (thỉnh thoảng)

| Provider | Free | Ghi chú |
|---|---|---|
| NovAI (aiapi-pro.com) | CogView-3-Flash ảnh, CogVideoX-Flash video; 10 lượt free/ngày, 5 video/ngày (repo ghi) | Cần đăng ký email lấy key, chưa test live. Đáng thử khi có contest video, chất lượng chưa kiểm chứng. |
| Agnes AI | Agnes Image 2.1 Flash; ~30 RPM (repo ghi, nguồn bên thứ ba) | Cần key email, chưa test. Hạn mức không công bố chính thức — dè chừng. |
| Cloudflare Workers AI | FLUX.2 Dev ảnh trong 10.000 neurons/ngày (repo ghi) | Nếu đã có token Cloudflare thì dùng luôn. |

## Loại bỏ và lý do

- **Cần thẻ:** Cerebras (thẻ mới có $5 trial), Nous Portal (thẻ $0) và mọi provider
  dạng trial-credit cần payment method — trái luật không thẻ.
- **Cần xác minh điện thoại:** NVIDIA NIM, ModelScope, SiliconFlow, Zhipu BigModel (bản Trung),
  iFlytek, SenseNova — có lựa chọn email/no-account tương đương nên loại.
- **Credit một lần / trial ngắn:** không bền cho dùng hằng ngày, không đưa vào chuỗi.
- **Reseller "free GPT/Claude"**: repo tuyên bố không liệt kê; nếu gặp nơi khác cũng tránh
  (key trộm/chia sẻ, rủi ro tài khoản + dữ liệu).

## Rủi ro cần biết

- Free tier đổi liên tục: model free hôm nay mai có thể bị gỡ/đổi hạn mức
  (repo có cả "graveyard" 26 free tier đã chết). Chuỗi failover nhiều lớp là cách chống chính.
- Dữ liệu gửi lên provider free có thể bị dùng để cải thiện dịch vụ (BlockRun ghi rõ).
  Chỉ gửi nội dung bài X công khai/comment — không gửi thông tin cá nhân, key, ví, tài liệu riêng.
- Anonymous theo IP: dùng chung IP có thể chạm trần bất ngờ (OVH là ví dụ). Có key riêng ổn định hơn.
- Chất lượng tiếng Việt của Nemotron anonymous: dùng được, tự nhiên vừa phải,
  chưa bằng Gemini. Comment X vẫn qua bước Diệt duyệt/gõ chậm kiểm chứng của extension.

## Đã dựng

- `~/workspace/free-ai-apis/router.js` — router failover (Node stdlib), `config.example.env`, `README.md`.
- X Assist Hub (`~/workspace/x-assist-hub/`): gateway dùng router, tương thích `UPSTREAM_*` cũ,
  không key vẫn chạy nhờ anonymous; usage log thêm upstream + số lần thử; header `X-Upstream`.
- Test: mock 429 → chuyển, content rỗng → chuyển, vision `image_url` qua được (4/4 pass);
  Hub local: trang chủ 200, tải extension 200 (48.989 byte), đăng ký 201,
  gateway với upstream mock 429 → tự chuyển Kilo anonymous thật → HTTP 200 tiếng Việt (16,1s).

## Việc Diệt cần làm (duy nhất, tùy chọn nhưng nên làm)

Lấy 2 key free, mỗi key ~2 phút, không thẻ, rồi dán vào env khi deploy Hub
(hoặc gửi Pax đặt vào cấu hình máy):

1. Gemini: https://aistudio.google.com/apikey → đăng nhập Google → Create API key → `GEMINI_API_KEY`
2. Groq: https://console.groq.com/keys → Create API Key → `GROQ_API_KEY`

Không lấy key cũng dùng được ngay nhờ Kilo + BlockRun anonymous, chỉ là chậm hơn
và tiếng Việt kém hơn Gemini một bậc.
