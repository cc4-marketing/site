# Phase 02: Module 4 cho 3 gap lớn

Mỗi lesson theo format cc4 hiện tại (trang `/modules/4/<slug>/` + command `.claude/commands/start-4-N.md` trong repo course), cộng với 1 đến 2 recipe trong library.

## Lessons đề xuất

1. `revenue-goal-to-weekly-plan`: đi từ một mục tiêu doanh thu ra kế hoạch tuần (file `plan.md` trong repo marketing, review mỗi tuần bằng command).
   Recipe library: `project-ops/weekly-plan-from-goal`.
2. `icp-from-real-customers`: dựng ICP từ dữ liệu khách thật (CSV, ghi chú call, review), ra file `icp.md` để agent khác đọc.
   Recipe: `competitive/voice-of-customer-miner`, `content/positioning-statement`.
3. `landing-page-and-copy-review`: dựng landing bằng skill `landing-page`, sửa copy bằng `copy-review`, đo trước/sau.
   Recipe: `content/landing-page-audit`, `analytics/conversion-leak-check`.

## Cấu trúc mỗi lesson (để khớp với Prompts/Templates/Workflows/Checklist mà không sao chép)

- Vấn đề, kể bằng case thật (phase 01).
- Làm thử: một command chạy được ngay.
- Artifact: file template trong repo course.
- Checklist trước khi ship.

## Việc kỹ thuật

- Content collection modules: thêm module 4, sửa nav, sửa lesson count ở mọi chỗ hiển thị (nợ đã ghi ở plan 07-18).
- llms.txt, sitemap, FAQ schema cho trang mới (site-kick lo phần lớn).
- Changelog + What's New qua `/ship`.

## Xong khi

- 3 lesson live, `npm run build` sạch, lesson count khớp mọi surface, mỗi command chạy được trong repo course.
