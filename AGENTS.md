# AGENTS.md — Quy tắc phát triển FastCalc & JSAtlas

## 1. Đồng bộ Public API vào JSAtlas
- **Luôn update các lệnh public API mới của `fastcalc` vào `apps/atlas` (JSAtlas).**
- Quy trình chuẩn khi thêm hoặc sửa public API trong `packages/fastcalc`:
  1. Export symbol mới qua entrypoint phù hợp trong `packages/fastcalc/src/index.ts` (và các subpath liên quan như `types`, `serialization`, `ir`, v.v.) và cập nhật `packages/fastcalc/docs/reference/api-surface.json` (nếu có quản lý danh sách public API).
  2. Bổ sung / cập nhật ví dụ chạy thử (MWE) tại `apps/atlas/scripts/mwe-registry/fastcalc.mjs` (hoặc cấu hình sinh MWE trong `apps/atlas/scripts/mwe-generator.mjs` / `sync-js-libraries.mjs`).
  3. Chạy đồng bộ và kiểm chứng toàn diện:
     - `npm run sync:atlas` (build `fastcalc` và sinh lại dữ liệu `apps/atlas/src/data/libraries/fastcalc.ts`)
     - `npm run verify:atlas` (chạy thử thực tế tất cả ví dụ trong Atlas)
     - `npm run check` (lint + test `fastcalc` + sync + verify + build production)

## 2. Thiết kế lệnh mới chuẩn kiến trúc `fastcalc`
- **Khi xây dựng một lệnh mới của `fastcalc`, luôn cần tìm hiểu các lệnh tương tự đã có trước khi build để đạt chuẩn về cú pháp, tư duy và kiến trúc.**
- Cụ thể, trước khi implement hãy đọc kỹ các file mẫu trong `packages/fastcalc/src/`:
  - `src/compute/index.ts`: cách đặt tên (`compute*`, `solve*`), chữ ký `(target, options)` với `EvaluableTarget`, strict option validation (`assertPlainObject`, `rejectUnknownKeys`), kiểm tra đầu vào (`validateFinite`, `validateRange`, `enforceLimit`), hỗ trợ `AbortSignalLike` (`checkAborted`), và trả về kết quả bất biến (`deepFreeze`).
  - `src/core/factories.ts`: quy ước factory `create*` / `derive*`, quản lý `id` và `ContextStore` (`defaultContext`, `registerIfIdProvided`), `params`, và `BaseEntity<CoreEntityKind>`.
  - `src/errors/index.ts`: dùng `FastCalcError` với đúng bộ `FASTCALC_ERROR_CODES` (12 mã lỗi chuẩn) và truyền tên `operation`.
  - `src/serialization/index.ts` & `src/ir/index.ts`: quy ước `build*Table`, `build*Model`, `SceneIR` khi lệnh tạo mô hình bảng biểu hoặc lớp đồ họa.
  - `tests/*.test.ts`: viết unit test theo chuẩn `node --test` hiện có cho các case chuẩn, biên, bất biến và mã lỗi.

## 3. Đánh dấu bảng kiểm kê sau khi build xong
- **Bắt buộc phải đánh dấu cập nhật trạng thái trong `/docs/reviews/giai-tich-coverage-review.md` ngay sau khi đã build và kiểm chứng xong bất kỳ đối tượng/chuyên đề mới nào cho `fastcalc`.**
- Quy trình thực hiện:
  1. Chỉ cập nhật bảng kiểm kê sau khi hoàn tất code, đồng bộ Atlas và chạy pass kiểm chứng (`npm run check`, `compile_applet`, `lint_applet`).
  2. Cập nhật ký hiệu trạng thái (`✅` hoặc `🟡`), cột `API / Thành phần liên quan`, và cột `Ghi chú & Khoảng trống` cho từng STT bị tác động.
  3. Tính lại và cập nhật số lượng ở bảng **"Tóm tắt mức độ bao phủ theo cấp độ"** cho khớp thực tế.
