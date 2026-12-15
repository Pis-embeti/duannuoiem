# Minimal Luxury Project Website (Next.js + PostgreSQL)

Website giới thiệu dự án theo phong cách **Minimal Luxury** (chỉ sử dụng màu đen `#000000`/`#111111`, trắng `#FFFFFF`, xám sáng `#F2F2F2`, xám `#888888`), hỗ trợ cả **Desktop (1440px, 12-column grid)** và **Mobile (390px)**, kết nối sẵn **PostgreSQL** và giữ nguyên toàn bộ placeholder để bạn thay tên, nội dung và hình ảnh sau.

## 1. Xem nhanh giao diện ngay (không cần cài Node.js)

Mở trực tiếp file `preview.html` bằng trình duyệt (Chrome/Edge) để xem bố cục 4 phần:
- `01 — HOME`
- `02 — PROJECT`
- `03 — ABOUT`
- `04 — CONTACT`

## 2. Chạy ứng dụng Next.js + PostgreSQL trên máy

### Bước 1: Cài Node.js (LTS)
Nếu máy chưa có Node.js, tải tại https://nodejs.org (bản LTS).

### Bước 2: Cài đặt thư viện
```bash
npm install
```

### Bước 3: Kết nối PostgreSQL
Tạo file `.env.local` (copy từ `.env.example`) và điền `DATABASE_URL` từ PostgreSQL local hoặc cloud (Neon / Supabase / Railway):
```env
DATABASE_URL="postgresql://user:password@host:5432/dbname?sslmode=require"
```

### Bước 4: Khởi tạo bảng & dữ liệu placeholder trong PostgreSQL
```bash
npm run db:init
```
Lệnh này sẽ chạy `db/schema.sql` và `db/seed.sql`, tạo 4 bảng:
- `site_project`: tiêu đề, mô tả, năm, danh mục, tác giả, đường dẫn ảnh hero & project
- `team_members`: 3 thành viên (ảnh, tên, vai trò, mô tả, kỹ năng)
- `contact_info`: mô tả liên hệ, email, số điện thoại, địa chỉ
- `contact_messages`: lưu toàn bộ tin nhắn gửi từ form `CONTACT`

### Bước 5: Chạy local
```bash
npm run dev
```
Mở `http://localhost:3000`.
Kiểm tra trạng thái kết nối PostgreSQL tại `http://localhost:3000/api/health`.

## 3. Cách thay hình ảnh và nội dung sau này

1. **Thêm ảnh**: đặt ảnh vào thư mục `public/images/` (ví dụ: `hero.jpg`, `project.jpg`, `member-01.jpg`, `member-02.jpg`, `member-03.jpg`).
2. **Cập nhật trong PostgreSQL** (hoặc sửa tạm ở `src/lib/placeholders.ts` nếu chưa nối DB):
```sql
UPDATE site_project
SET project_name = 'Tên dự án của bạn',
    hero_image_url = '/images/hero.jpg',
    project_image_url = '/images/project.jpg'
WHERE id = 1;
```

## 4. Đưa trực tuyến (Deploy lên Vercel + Neon/Supabase)

1. Tạo database PostgreSQL miễn phí trên **Neon** hoặc **Supabase** và lấy `DATABASE_URL`.
2. Đẩy thư mục `c:\website` lên GitHub.
3. Import repo vào **Vercel**, thêm biến môi trường `DATABASE_URL`.
4. Chạy `db/schema.sql` và `db/seed.sql` trong SQL Editor của Neon/Supabase (hoặc chạy `npm run db:init` một lần).
5. Website của bạn đã chạy trực tuyến với PostgreSQL thật.
