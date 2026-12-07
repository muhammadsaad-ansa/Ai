# NISA AI Cloud Administrator — starter

Versi ini dirancang untuk diatur dari HP Android. Dashboard adalah PWA statis; backend AI menggunakan Cloudflare Workers + Workers AI.

## Penting tentang biaya
Cloudflare memiliki paket gratis dan batas penggunaan yang dapat berubah. Periksa halaman harga/kuota Workers dan Workers AI sebelum deploy. Melebihi kuota dapat menyebabkan layanan berhenti atau memerlukan paket berbayar. Jangan menganggap penggunaan tanpa batas.

## A. Deploy backend AI (perlu akun Cloudflare)
Paling mudah dilakukan dari browser HP dalam mode desktop, tetapi terminal/CLI lebih nyaman dari komputer.
1. Buat akun Cloudflare.
2. Pasang Node.js dan Wrangler di perangkat yang bisa menjalankan CLI: `npm install -g wrangler`
3. Masuk akun: `wrangler login`
4. Dari folder `worker`, jalankan `wrangler secret put ACCESS_KEY`, lalu masukkan kunci acak yang panjang.
5. Jalankan `wrangler deploy`.
6. Salin URL Worker yang diberikan, misalnya `https://nisa-ai-admin.<subdomain>.workers.dev`.

Jika hanya punya HP, gunakan layanan cloud IDE/terminal yang kompatibel dengan Wrangler, atau minta bantuan sekali dari perangkat tepercaya untuk deployment. Jangan pernah membagikan password Cloudflare atau token API kepada orang lain.

## B. Deploy dashboard statis
Unggah isi folder `public` ke layanan static hosting HTTPS yang kamu pilih (contoh Cloudflare Pages atau GitHub Pages). Buka URL dari Chrome Android > menu > Tambahkan ke layar utama.
Di Pengaturan, isi URL Worker dan ACCESS_KEY yang sama.

## C. Cara kerja sekarang
- Chat AI cloud melalui Workers AI.
- Simpan daftar website, skill, dan rencana otomasi di penyimpanan browser.
- Skill/daftar website dikirim ke AI saat chat.
- AI memberi saran, bukan mengedit website langsung.
- Data lokal browser tidak otomatis sinkron antar HP dan perangkat lain.

## Batasan & keamanan
- Ini bukan sistem multi-user; ACCESS_KEY adalah kunci bersama. Jangan gunakan untuk layanan publik atau membagikan dashboard.
- CORS disetel terbuka untuk memudahkan starter. Untuk produksi, batasi Origin ke domain dashboard.
- Jangan simpan rahasia penyedia AI di frontend.
- Pengelolaan website langsung memerlukan integrasi backend terpisah dan autentikasi resmi website (misalnya WordPress REST API dengan application password yang disimpan sebagai Worker Secret), izin minimum, backup, dan persetujuan sebelum perubahan.
- Rencana otomasi di tab Otomasi hanya dicatat; belum dijalankan secara terjadwal. Penjadwalan perlu Worker Cron Triggers + sumber data dan tindakan yang diizinkan.
- AI gratis dapat memiliki batas harian/bulanan, model bisa berubah, dan ketersediaan free tier tidak dijamin permanen.
