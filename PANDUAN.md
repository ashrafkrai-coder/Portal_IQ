# Pasang Portal IQ
1. Buat Google Sheet baharu (jangan kongsi umum). Extensions > Apps Script, tampal Code.gs, Save.
2. Jalankan fungsi `setup` sekali dan benarkan akses.
3. Deploy > New deployment > Web app. Execute as: Me. Who has access: Anyone. Salin URL /exec.
4. URL Web App lalai sudah ditetapkan dalam `app/config.js`. Jika deployment berubah, kemas kini `window.API_URL` di situ.
5. Muat naik folder `app` ke Vercel (projek baharu).
6. Buka app dan daftar akaun guru. Untuk akaun Penyelaras pertama, tetapkan peranan dan status Aktif secara manual di Sheet Pengguna menggunakan akaun pemilik Sheet.
7. Log masuk. Guru lain daftar sendiri dan diluluskan di menu Urus.

Tarik data: isi Sheet "Portal IQ - Nama Murid" (satu tab satu kelas; nama tab = nama kelas; lajur nama, emel_guru), kemudian Urus > Tarik data dari Sheet. Kelas tanpa emel guru yang aktif diberi kepada Penyelaras.

Offline: rekod bacaan dan kehadiran boleh dibuat tanpa internet dan dihantar automatik apabila app dibuka dengan internet. Baris gilir disimpan dalam IndexedDB dengan salinan setempat sebagai sandaran. Daftar, log masuk, tambah kelas/murid perlukan internet. Cache shell dikemas kini apabila aplikasi mendapat versi baharu; navigasi utama boleh dibuka daripada cache ketika offline.

Sheet nama murid mesti boleh dibuka oleh akaun yang deploy Apps Script.

Kemas kini versi lama: tampal Code.gs baharu, jalankan setup, deploy New version, muat naik semula folder app (kekalkan config.js).
Jika Code.gs diubah: Deploy > Manage deployments > Edit > New version.

