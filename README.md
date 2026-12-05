# FastCalc-Atlas

Monorepo gồm:

| Thư mục | Vai trò |
| :--- | :--- |
| [`packages/fastcalc`](packages/fastcalc) | **FastCalc v2** – engine giải tích hàm số thực (TypeScript, ESM). |
| [`apps/atlas`](apps/atlas) | **JSAtlas** – web app tra cứu API & chạy thử trực tiếp các lệnh của FastCalc (React + Vite). |

JSAtlas **sinh dữ liệu từ chính FastCalc**: `docs/reference/api-surface.json` (danh sách public API) + `dist/` đã build + các ví dụ trong `apps/atlas/scripts/mwe-registry/fastcalc.mjs`.

## Bắt đầu

```bash
npm install
npm run dev          # build fastcalc rồi chạy Atlas tại http://localhost:3001
```

## Lệnh

| Lệnh | Tác dụng |
| :--- | :--- |
| `npm run lint` | Type-check FastCalc và Atlas |
| `npm run test:fastcalc` | Build + chạy test FastCalc (`node --test`) |
| `npm run sync:atlas` | Build FastCalc + sinh dữ liệu Atlas |
| `npm run verify:atlas` | Chạy thử toàn bộ ví dụ trong Atlas |
| `npm run build` | Build FastCalc + production build Atlas |
| `npm run check` | Chạy tất cả các bước trên (nên chạy trước khi push) |
