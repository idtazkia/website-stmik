/**
 * Konfigurasi banner / flyer Penerimaan Mahasiswa Baru (PMB) di beranda.
 *
 * Cara mengganti flyer:
 * 1. Simpan file gambar di `frontend/public/images/pmb/` (mis. `flyer-pmb.jpg`).
 * 2. Sesuaikan `image` dan `orientation` di bawah.
 * 3. Jika file gambar belum ada, beranda otomatis menampilkan banner teks
 *    (placeholder) sehingga ruangnya tetap terisi.
 * 4. Set `enabled: false` untuk menyembunyikan banner di luar masa PMB.
 */
export interface AdmissionBannerConfig {
  enabled: boolean;
  /** Path relatif terhadap folder `public/`, diawali "/" */
  image: string;
  /**
   * portrait  = flyer tegak (mis. 1080x1350 / A4) → flyer di kiri, teks di kanan
   * landscape = banner melebar (mis. 1920x640) → tampil selebar konten
   */
  orientation: 'portrait' | 'landscape';
  /** Tahun akademik yang ditampilkan pada judul */
  academicYear: string;
}

export const admissionBanner: AdmissionBannerConfig = {
  enabled: true,
  // Kosongkan untuk menyembunyikan flyer (banner teks tetap tampil).
  // Isi '/images/pmb/flyer-pmb.jpg' untuk menampilkannya lagi.
  image: '',
  orientation: 'portrait',
  academicYear: '2027/2028',
};
