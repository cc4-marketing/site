# cc4.marketing: bản cập nhật lớn từ gap so với BeaverMind

Ngày: 2026-11-29. Trạng thái: đã chốt hướng (2026-11-29), chờ phase 01. Chưa viết nội dung nào.

## Quyết định đã chốt (2026-11-29)

- Nội dung mới đi thành Module 4 riêng.
- Quiz 60s thu email: để báo bài mới và làm nền cho doanh thu (xem phase 05).
- Mô hình trả phí (cập nhật 2026-11-29 sau bài thử 4.1): lý thuyết miễn phí, file DFY tính tiền. Bài học, prompt, dữ liệu luyện tập và output mẫu miễn phí. Template, slash command đã test, bản cho export thật là gói DFY $19.99 mỗi bài. Các tầng cao hơn ở phase 05 để dành.
- Plan nằm trong repo `cc4-marketing/site`.

## Nguồn

- Benchmark: bản lưu `~/Projects/tasks/beavermind-claude-marketing-guide/index.html` (live tại beavermind.ai/claude-marketing-guide). 13 chương (00 đến 12), mỗi chương chia Prompts / Templates / Workflows / Checklist, kèm quiz "leak check" 60 giây và kế hoạch 30 ngày.
- cc4 hiện tại: sitemap live cc4.marketing (modules 0 đến 3, library 9 category, blog 15 bài). Repo `cc4-marketing/site`, main @ PR #51 (2026-10-01).
- Plan trước đó: `plans/20260718-0100-content-growth-strategy` (library + spoke tutorial + Polar). Plan này bổ sung, không thay thế.

## Nguyên tắc

- BeaverMind chỉ là thước đo khoảng trống. Không chép câu chữ, prompt, template hay thứ tự chương của họ.
- cc4 dạy Claude Code: mỗi bài kết thúc bằng một artifact chạy được trong repo (skill, command, file template), không phải prompt dán vào chat.
- Case Strategy/ICP: hư cấu, ghi nhãn rõ (quyết định 2026-11-29). Phần khác lấy từ việc Tri đã làm.

## Gap map (13 chương BeaverMind so với cc4)

| BM | Chủ đề | cc4 hiện có | Mức |
|---|---|---|---|
| 00 | Setup / dạy Claude về business | module 0, 1/project-memory, library brand-voice-memory | đủ |
| 01 | Strategy: mục tiêu doanh thu ra kế hoạch tuần | 2/campaign-brief (một phần) | thiếu |
| 02 | Market + customer research | 2/competitive-analysis, last-30-days | một phần (thiếu voice of customer) |
| 03 | ICP, segmentation, positioning | không | thiếu |
| 04 | Messaging + offer | 2/marketing-copy, 2/service-package | một phần |
| 05 | Content | 2/content-strategy, library content | đủ |
| 06 | SEO + AEO / AI search | 2/seo-optimization, library seo | một phần (thiếu AEO) |
| 07 | Social / LinkedIn | library social | đủ |
| 08 | Email, lifecycle, CRM | 3/merge-campaigns, library email | một phần (thiếu reactivation) |
| 09 | Paid ads + creative test | library paid-ads (2 recipe) | một phần (chưa có module) |
| 10 | Landing page + CRO | không | thiếu |
| 11 | Analytics + reporting | 2/analytics, library reporting | đủ |
| 12 | Automation | 1/agents, 1/custom-agents, 3/ship-with-sigil | đủ, mạnh hơn BM |
| x | Quiz 60s + kế hoạch 30 ngày | không | thiếu |

## Phases

| # | File | Nội dung | Phụ thuộc |
|---|---|---|---|
| 01 | phase-01-case-inventory.md | Gom case thật cho từng gap, chốt scope | Tri cung cấp |
| 02 | phase-02-new-modules.md | Module 4: Strategy, ICP/positioning, Landing/CRO | 01 |
| 03 | phase-03-extend-existing.md | AEO, voice of customer, email reactivation, paid ads | 01 |
| 04 | phase-04-topic-hubs-quiz-30-day.md | Hub theo chủ đề nối module với library, quiz thu email, kế hoạch 30 ngày | 02, 03 |
| 05 | phase-05-monetization.md | Gói DFY $19.99 mỗi bài, nối với quiz; tầng cao hơn để dành | 04 (quiz + list) |

Mỗi phase ship độc lập (một release + changelog). Thứ tự: 02, 03, 04. Phase 05 có thể ship pack đầu tiên song song với 02.

## Không làm

- Không đổi persona, brand system, giá $19.99, Polar, phân vai Substack/Resend đã chốt 2026-07-18.
- Không chuyển cc4 sang dạy Claude bản chat.
- Không gate lesson, recipe library, blog. Ngoại lệ duy nhất: báo cáo chi tiết của quiz và PDF kế hoạch 30 ngày đổi lấy email. Điểm quiz vẫn hiện ngay, không cần email.
- Giữ skill pack $19.99 đã chốt 07-18. Chưa làm tầng giá nào cao hơn.

## Câu hỏi mở

- Chưa có.
