# Góc của hai đứa

Website riêng cho hai người: đếm ngày yêu, album ảnh, góc thú tội, giao diện tự đổi theo ngày lễ.

## Chạy thử trên máy

Cần Node.js 20.9 trở lên. Mở terminal trong thư mục này:

```
npm install
npm run dev
```

Mở http://localhost:3000. Khi chưa nối Supabase, web chạy **chế độ dùng thử**: dữ liệu chỉ nằm trong trình duyệt đó và không chuyển sang bản thật.

## Nối Supabase (để hai máy thấy chung dữ liệu)

1. Tạo project mới trên supabase.com, chọn vùng Singapore cho gần.
2. Vào **SQL Editor**, dán toàn bộ `supabase/schema.sql` và chạy.
3. Vào **Authentication > Users**, tạo 2 tài khoản cho hai bạn (chọn tự xác nhận email). Trong phần cài đặt đăng nhập, **tắt cho phép người mới đăng ký**.
4. Mở `supabase/them-hai-tai-khoan.sql`, sửa 2 email rồi chạy trong SQL Editor. Kết quả phải ra đúng 2 dòng.
5. Chép `.env.example` thành `.env.local`, điền Project URL và khóa **publishable**. Không bao giờ dùng khóa **secret** ở đây.
6. Chạy lại `npm run dev` rồi đăng nhập.

## Đưa lên mạng bằng Vercel

1. Đưa code lên một repo GitHub **riêng tư** (`.env.local` đã được loại sẵn).
2. Trên vercel.com, chọn Import repo đó, thêm 2 biến môi trường giống `.env.local`, rồi Deploy.

`vercel.json` gọi `/api/ping` mỗi ngày để project Supabase miễn phí có hoạt động, tránh bị tạm dừng.

## Sửa ở đâu

- Tên, ngày yêu, sinh nhật, hình phạt: trang **Cài đặt** trong web
- Màu từng ngày lễ: đầu file `app/globals.css`
- Khoảng ngày của từng giao diện: hàm `themeFor` trong `lib/dates.ts` (ngày Tết có sẵn tới 2036)
- Đồ treo trên dây: `components/Garland.tsx`
- Cảnh trang trí hai bên trên màn hình rộng (từ 1280px): `components/SideDecor.tsx`
- Khoảng cách, bo góc, tốc độ chuyển động: các biến `--s*`, `--r-*`, `--ease` trong `app/globals.css`

## Stocking Dock

Thanh điều hướng ở `components/StockingDock.tsx`, phần kiểu nằm ở mục "Stocking Dock" trong `app/globals.css`. Không cần thư viện thêm. Tất chỉ hiện khi `festive` là `true`, đồ trang trí trên nóc truyền qua `topper` (xem `components/DockTop.tsx`); web này chỉ bật ở giao diện Noel:

```tsx
import { usePathname } from "next/navigation";
import { StockingDock, destinations } from "@/components/StockingDock";

<StockingDock items={destinations} current={usePathname()} festive={theme === "noel"} />
```

Thêm mục mới: thêm `{ href, label, icon }` vào mảng `destinations` (nên giữ tối đa 5 mục trên điện thoại).

## Lưu ý

- Ảnh được thu nhỏ còn tối đa 1600px trước khi tải lên. Hãy giữ ảnh gốc ở nơi khác.
- Người quản lý Supabase xem được toàn bộ dữ liệu, kể cả lời thú tội đang hẹn ngày.

## Thông báo về điện thoại

- Chạy `supabase/thong-bao.sql` trong SQL Editor (project DailyLove đã chạy rồi).
- Cần 3 biến `NEXT_PUBLIC_VAPID_PUBLIC_KEY`, `VAPID_PRIVATE_KEY`, `CRON_SECRET` ở cả `.env.local` lẫn Vercel. Hai biến sau là **bí mật**.
- Đổi `CRON_SECRET` thì phải cập nhật bản băm SHA-256 của nó trong bảng `private.app_secrets`. Đổi khóa VAPID thì mỗi máy phải tắt rồi bật lại thông báo.
- Lời nhắc buổi sáng: `lib/reminders.ts`, Vercel gọi `/api/ping` mỗi ngày lúc 9 giờ (có thể trễ trong vòng một giờ).

## Thư hẹn ngày mở

- Chạy `supabase/thu.sql` rồi `supabase/thu-hen-gio.sql` (project DailyLove đã chạy rồi).
- Tới giờ, Supabase tự gọi `/api/thu-den` để báo người nhận. Đổi tên miền web thì sửa địa chỉ trong hàm `private.send_due_letters`.

## Hiệu ứng theo chủ đề

- `lib/weather.ts` vẽ tuyết, cánh hoa, giấy, tim và các trò của nút ở góc trên phải. Tên nút nằm trong `actions`.
- Tuyết Noel dày dần: đầy sau khoảng 6 giờ không mở web (`FULL_AWAY`) hoặc hơn 3 phút đang mở (`FULL_OPEN`). Độ dày nhớ riêng trên từng máy.
- Xe dọn tuyết và mèo: `components/Weather.tsx`.

## Nhạc nền

- Tám bản không lời trong `public/nhac`, tên tệp trùng tên chủ đề. Muốn đổi bản nào thì thay tệp `.mp3` cùng tên.
- Noel (Silent Night), Năm mới (Auld Lang Syne), Sinh nhật (Happy Birthday) và Valentine (Canon của Pachelbel) dùng giai điệu đã thuộc về công chúng, phối mới. Bốn bản còn lại là giai điệu viết riêng.
- Mặc định tắt, mỗi máy nhớ lựa chọn riêng. Khi mở thư, nhạc tự phát rồi dừng lúc gấp thư.

## Photobooth

- Trang `app/anh/photobooth/page.tsx`, phần ghép ảnh ở `lib/booth.ts` (kiểu ghép, bộ lọc màu, khung).
- Khung lấy luôn hình trang trí của từng chủ đề. Camera chỉ mở khi bấm nút, tự tắt khi chụp xong hoặc rời trang, và chỉ chạy trên https hoặc localhost.

## Làng tuyết (chủ đề Noel)

- Nền vẽ ở `components/Scene.tsx`, màu theo giờ Việt Nam (sáng, ngày, chiều, đêm) nằm trong `globals.css`, phần "Làng tuyết".
- `components/Frost.tsx`: để yên 30 giây thì băng phủ kín màn hình, chà để lau, chạm để làm nứt (cú chạm đó không bấm vào nút bên dưới). Không chạy khi đang gõ chữ, có hộp quà chờ mở, mở thư, chụp ảnh hay ở trang Tập trung.
- `components/SnowPlay.tsx`: chạm người tuyết, cây, bóng đèn, nhà, ông già Noel; chạm chỗ trống thì ném cầu tuyết.
- `components/SnowRoll.tsx`: tuyết đọng trên mép thẻ, kéo ngang thì cuộn thành cầu tuyết (vẽ ở `lib/roll.ts`), lăn khỏi mép thì rơi xuống nền. Thẻ hộp quà không áp dụng.
- `components/PhotoSnow.tsx`: tuyết đậu trên ảnh treo dây, đầy sau khoảng 2 phút rưỡi thì gấu Bắc Cực (`components/PolarBear.tsx`) bò ra trên tuyết, đứng dậy rung dây cho rụng. Sắp tới lượt gấu thì màn hình không đóng băng.
- Sân tuyết ở `app/tuyet/page.tsx`, dữ liệu trong `supabase/san-tuyet.sql` (project DailyLove đã chạy rồi). Nét vẽ hiện 24 giờ, mỗi người đắp một món cho người tuyết mỗi ngày.
- Tắt cảnh động trong Cài đặt, nhớ riêng từng máy.

## Bảng Thêm

Mục cuối trên thanh điều hướng mở bảng chọn ở `components/MoreMenu.tsx`: Vụ án, Sân tuyết (mùa Noel), Tập trung, Cài đặt. Có chấm đỏ khi người kia vừa vẽ trên tuyết hoặc đang chờ manh mối.

## Vụ án cho hai thám tử

- Map Năm mới (28/12 tới 2/1): cảnh Hà Nội ở `components/Hanoi.tsx`, hai bạn chibi ở `components/Couple.tsx` (đổi tóc, màu áo trong `LOOK`), đếm ngược và màn 0:00 ở `components/NewYear.tsx`. Đèn trời điều ước ở `app/dieu-uoc/page.tsx`, dữ liệu trong `supabase/dieu-uoc.sql` (project DailyLove đã chạy rồi): máy chủ giữ kín lời ước tới 0:00 ngày 1/1.
- Map Tết (từ 14 ngày trước mùng 1): cảnh phố Hà Nội ở `components/Que.tsx`, người và hàng quán ở `components/PhoTet.tsx`, cánh đào đọng dưới đường và cơn gió ở `lib/petals.ts`, thêm dần theo ngày âm lịch tính trong `lib/tet.ts`. Bốn trò: `app/li-xi`, `app/banh-chung`, `app/o-an-quan` (luật ở `lib/o-an-quan.ts`), `app/khai-but`. Dữ liệu trong `supabase/tet.sql` (project DailyLove đã chạy rồi): lì xì và khai bút do máy chủ khóa tới 0:00 mùng 1. Bảng ngày Tết có tới 2036, sửa thì sửa cả `lib/dates.ts` và hàm `private.tet_date`.
- Map Valentine (12/2 đến 14/2): bãi biển ở `components/Bien.tsx`, hai bạn mặc đồ bơi ở `components/BeachCouple.tsx`, hộp chocolate ở `app/socola` (khóa tới 0:00 ngày 14/2 ngay trên máy chủ), trò Cupid bắn tim ở `app/cupid` và `lib/cupid.ts`. Hai trò hiện trong mục Thêm từ 10/2 tới hết tháng 2. Bảng dữ liệu: `supabase/valentine.sql`.
- Map sinh nhật (trước 2 ngày đến sau 1 ngày, theo ngày sinh trong Cài đặt, nhường các dịp lễ khác trừ đúng ngày): công viên ở `components/CongVien.tsx`, hai bạn ở `components/PartyCouple.tsx`, bánh vẽ ở `components/Cake.tsx`, màn thổi nến ở `components/BdayShow.tsx`, các trang `app/banh-kem`, `app/hop-qua`, `app/pinata`. Người có sinh nhật không thấy bánh và quà trước 0:00, khóa trên máy chủ. Bảng dữ liệu: `supabase/sinh-nhat.sql`. Micro chỉ dùng để đo hơi thổi, không ghi âm.
- Trang `app/vu-an/page.tsx`, dữ liệu trong `supabase/vu-an.sql` (project DailyLove đã chạy rồi). Người thứ nhất đọc dấu vết, người thứ hai lấy lời khai.
- Phim chiếu bằng `components/film/Film.tsx`; nhân vật, bối cảnh, đạo cụ vẽ SVG ở `Actors.tsx`, `Sets.tsx`, `Props.tsx`. Cú pháp kịch bản ghi trong `lib/vu-an/types.ts`.
- Kịch bản ở `lib/vu-an/nu-hon.ts`. **File này có toàn bộ lời giải**, đừng mở nếu còn muốn chơi. Thêm vụ mới thì viết một file cùng dạng rồi thêm vào `lib/vu-an/index.ts`.

## Tập trung cùng nhau (Pomodoro)

- Chạy `supabase/pomodoro.sql` (project DailyLove đã chạy rồi). Đồng hồ ở `lib/pomodoro.ts`, trang ở `app/tap-trung/page.tsx`.
- Tủ nhạc riêng của từng người, lưu trong phần cài đặt (`tracks`, lọc theo `by`). Dán được link video, playlist của YouTube và YouTube Music, playlist phải để Công khai hoặc Không công khai.
- Chỉnh giờ ngay trên đồng hồ: nút trừ, cộng hoặc bấm vào số để nhập (tập trung tối đa 180 phút, nghỉ tối đa 60 phút).
- Tủ nhạc phát như một danh sách: hết bài sang bài kế, hết tủ quay lại đầu, có xáo trộn, lặp một bài, lùi và sang bài (`lib/queue.ts`, `components/YouTube.tsx`). Mục là playlist thì phát hết playlist mới sang mục sau.
- Trình phát YouTube phải luôn hiện trên trang, không được ẩn hay chỉ lấy tiếng, theo chính sách của YouTube.
