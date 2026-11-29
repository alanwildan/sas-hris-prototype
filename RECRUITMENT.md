### Tahap 3 — Rekrutmen

Halaman Rekrutmen tersedia di `/recruitment`.

Fitur:
- Daftar lowongan dan ringkasan rekrutmen
- Kanban berdasarkan 6 tahap seleksi
- Pencarian kandidat dan filter posisi
- Penilaian skor per tahap dengan validasi 0–100
- Pindah kandidat ke tahap sebelumnya atau berikutnya
- Konversi kandidat pada tahap Keputusan ke data karyawan mock
- Loading, empty per kolom, error, dan pemberitahuan
- Penyimpanan frontend melalui `localStorage`

#### Pengujian
1. Jalankan `npm run dev` dan buka `/recruitment`.
2. Cari kandidat atau filter berdasarkan posisi.
3. Pilih kandidat, masukkan skor tidak valid, lalu skor valid.
4. Pindahkan kandidat antar tahap.
5. Buka kandidat dengan tahap Keputusan dan skor minimal 70, lalu konversi menjadi karyawan.
6. Buka `/employees` untuk memastikan kandidat masuk sebagai karyawan simulasi.
7. Refresh halaman untuk memastikan data tetap tersimpan di browser.

Catatan integrasi API: placeholder API sudah ditandai di state rekrutmen untuk lowongan, kandidat, tahapan, skor, dan konversi.
