# Phase 04: hub theo chủ đề, quiz, kế hoạch 30 ngày

Phần này đụng tới IA. Làm sau cùng, khi đã đủ nội dung để nối.

## Hub theo chủ đề

- Trang `/topics/<chu-de>/` (strategy, research, positioning, content, seo-aeo, social, email, paid, landing, analytics, automation).
- Mỗi hub gom lesson, recipe library và bài blog cùng chủ đề. Không viết nội dung mới, chỉ nối.
- Khớp với kiến trúc hub-and-spoke ở plan 07-18 phase 02.

## Quiz 60 giây (thu email)

- 8 đến 10 câu yes/no, mỗi câu gắn một chủ đề. Chạy client-side.
- Điểm tổng và chủ đề yếu nhất hiện ngay trên màn hình, không cần email.
- Email đổi lấy: báo cáo chi tiết theo từng chủ đề, PDF kế hoạch 30 ngày, thông báo khi Module 4 ra bài mới.
- Lưu vào audience hiện có (Resend audiences + `scripts/check-subscriber-sync.mjs`). Gắn tag `quiz-weak-<chu-de>` và điểm, để phase 05 gửi offer đúng chỗ yếu.
- Checkbox đồng ý nhận email marketing, tách khỏi việc nhận báo cáo (khách EU). Có link hủy đăng ký.
- Sequence sau quiz (dry-run trước khi gửi thật, theo `resend-email-campaign`): ngày 0 báo cáo, ngày 2 bài học cho chủ đề yếu nhất, ngày 5 case thật, ngày 7 mời tham gia offer phase 05.
- Đo: tỷ lệ hoàn thành quiz, tỷ lệ để lại email, phân bố chủ đề yếu (ledger s.cc4.marketing hoặc GA4 event).

## Kế hoạch 30 ngày

- Một trang (hoặc command `/start-30-day`) xếp lesson thành 4 tuần, mỗi ngày một việc nhỏ.
- Có thể đóng gói thành PDF bằng skill `book-publisher` làm lead magnet.

## Xong khi

- Hub live cho mọi chủ đề đã có ít nhất 2 bài. Quiz chạy được trên mobile, email vào đúng audience kèm tag, sequence đã dry-run. Trang 30 ngày link tới bài thật.
