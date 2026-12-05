// Tự tạo ảnh thu nhỏ (WebP, rộng 720px) cho album, lưới ảnh, thẻ ảnh,
// giúp thiệp tải nhanh và cuộn mượt trên điện thoại. Chạy tự động trước
// "npm run dev" và "npm run build"; chỉ tạo lại ảnh mới hoặc vừa thay đổi.
import { readdir, stat, mkdir } from 'node:fs/promises';
import { join, parse } from 'node:path';

const DIR = 'public/assets/photos';
const OUT = join(DIR, 'thumbs');

let sharp;
try { sharp = (await import('sharp')).default; }
catch { console.warn('[thumbs] Chưa có thư viện sharp, bỏ qua tạo ảnh thu nhỏ (chạy npm install).'); process.exit(0); }

await mkdir(OUT, { recursive: true });
const files = (await readdir(DIR)).filter(f => /\.(jpe?g|png|webp)$/i.test(f));
let made = 0;
for (const f of files) {
  const src = join(DIR, f);
  const out = join(OUT, parse(f).name + '.webp');
  try {
    const [a, b] = await Promise.all([stat(src), stat(out).catch(() => null)]);
    if (b && b.mtimeMs >= a.mtimeMs) continue;
    await sharp(src).rotate().resize({ width: 720, withoutEnlargement: true }).webp({ quality: 80 }).toFile(out);
    made++;
  } catch (e) {
    console.warn('[thumbs] Lỗi với', f, e.message);
  }
}
if (made) console.log(`[thumbs] Đã tạo ${made} ảnh thu nhỏ.`);
