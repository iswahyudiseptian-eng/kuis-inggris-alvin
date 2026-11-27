# Latihan Bahasa Inggris Kelas 1 SD (Audio Narator + Pantau Real-Time HP Orang Tua)

Aplikasi web kuis interaktif **Bahasa Inggris Kelas 1 SD** yang dirancang ramah anak (gaya kartu pastel 3D, tanpa timer, audio narator bilingual berintonasi Bahasa Indonesia yang natural) serta terhubung **real-time ke HP Orang Tua** via **GitHub Pages + QR Code**.

---

## Fitur Utama

1. **Audio Narator Berintonasi Bahasa Indonesia Natural**
   - Memilih otomatis voice Indonesia terbaik di perangkat (`Google Bahasa Indonesia`, `Microsoft Gadis/Ardi Natural`, dll.) + pilihan manual di halaman awal.
   - **Bilingual Prosody**: kalimat pengantar dibacakan dengan suara guru Bahasa Indonesia yang ramah, sementara kata/frasa Inggris dibacakan dengan pelafalan Inggris (`en-US`), lengkap dengan pilihan kecepatan (`Pelan`, `Normal`, `Cepat`).
   - Tersedia tombol **🔊 Dengarkan Soal**, toggle **Auto ON/OFF**, dan tombol **🔊** kecil di tiap opsi **A, B, C**.

2. **QR Code & Koneksi Real-Time Anak ↔ HP Orang Tua**
   - Menggunakan **Kode Sesi (Room ID)** (contoh: `ALVIN1`).
   - Tersedia **QR Code Tab Anak** dan **QR Code / Link HP Orang Tua** untuk langsung membuka peran masing-masing (`?role=anak&room=...` / `?role=ortu&room=...`).
   - **Sinkronisasi Real-Time** via `PeerJS` (antar-perangkat lewat GitHub Pages) serta `BroadcastChannel` + `localStorage` (antar-tab lokal).
   - **Mode Orang Tua** menampilkan:
     - 4 metrik live: *Nilai Sementara*, *Progres Terjawab*, *Benar / Salah*, *Posisi Soal Aktif*.
     - **Stiker Penyemangat** yang memunculkan pop-up bersuara di layar anak.
     - Notifikasi saat anak menekan **🙋‍♂️ Minta Bantuan Orang Tua**.
     - Filter rincian soal (*Semua*, *Salah / Bimbingan*, *Benar*, *Belum Dijawab*).

---

## Cara Upload & Mengaktifkan GitHub Pages

1. Buat repository baru (Public) di [GitHub](https://github.com).
2. Upload seluruh isi folder proyek ini (`index.html`, `README.md`, `css/`, `js/`).
3. Masuk ke **Settings → Pages → Build and deployment**:
   - **Source**: `Deploy from a branch`
   - **Branch**: `main` (`/ (root)`), lalu klik **Save**.
4. Buka URL `https://<username>.github.io/<nama-repo>/`:
   - Di perangkat anak, klik **📱 QR Code HP Orang Tua** lalu scan dari HP orang tua (atau bagikan link-nya).
   - Keduanya otomatis terhubung pada Kode Sesi yang sama!
