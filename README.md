# SAS People — HRIS Prototype

Frontend-only HRIS prototype for PT Samudra Arunika Shipping (SAS), a Surabaya-based inter-island cargo shipping company.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Production build: `npm run build`.

## Milestones

### Dashboard
- Indonesian-language dashboard with headcount against ideal staffing, attendance, pending leave, certificates, and HR cost visualizations.
- Five role simulations in the selector; visible dashboard navigation and summary adapt by role.
- Light/dark mode and role selection persist in browser `localStorage`.
- Leave approval actions update local prototype state; report button opens the browser print view.

### Data Karyawan
- Direktori contoh karyawan kapal dan darat, pencarian, filter divisi/status/lokasi, dan pengurutan.
- Form tambah/edit dengan validasi spesifik, hapus dengan konfirmasi, ekspor CSV, dan profil karyawan.
- Profil mencakup data kontak, riwayat jabatan contoh, dan placeholder dokumen.
- Preferensi peran dibaca bersama dari `localStorage`; HR Admin memiliki aksi ubah, Supervisor melihat tim simulasi, Karyawan melihat profil sendiri.
- Loading, error, dan empty state tersedia. Perubahan data tersimpan di `localStorage`.

## Test milestone Data Karyawan
1. Jalankan `npm install` lalu `npm run dev`, dan buka `http://localhost:3000/employees`.
2. Cari nama/nomor/email, pilih filter divisi/status/lokasi, lalu uji reset filter dan pengurutan.
3. Sebagai HR Admin, tambah data. Coba simpan tanpa nama, email tidak valid, dan nomor karyawan duplikat untuk melihat validasi.
4. Buka profil; edit data, hapus data dengan konfirmasi, lalu refresh untuk memastikan penyimpanan lokal.
5. Klik Ekspor CSV dan periksa file yang diunduh. Ubah role ke Supervisor atau Karyawan dan pastikan cakupan data/aksi berubah.
6. Uji tampilan layar ponsel dan keyboard focus. Tabel dapat digulir horizontal; formulir profil tampil sebagai sheet.

## Scaling notes

Mock data sengaja diisolasi. Ganti penyimpanan lokal dengan API/repository dan otorisasi server saat integrasi sistem nyata. `localStorage` hanya untuk prototipe dan preferensi; jangan gunakan untuk menyimpan data pribadi karyawan produksi. Simulasi role di sisi klien bukan kontrol akses keamanan. Tidak ada backend atau data karyawan aktual.
