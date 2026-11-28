import { useState } from 'react'
import { Tombol } from '../components/Tombol'
import { PANDUAN } from '../data/panduan'
import { TEKS } from '../data/teks'

const BASE_TENTANG = `${import.meta.env.BASE_URL}assets/img/tentang/`

type Props = {
  onReset: () => void
}

// S13: 1 halaman teks tips pendampingan (PRD §5, Lampiran A.6). Navigasi kembali ke Menu lewat tombol Beranda.
export function Panduan({ onReset }: Props) {
  const [konfirmasi, setKonfirmasi] = useState(false)
  const [selesaiReset, setSelesaiReset] = useState(false)
  const [tampilTentang, setTampilTentang] = useState(false)

  const jalankanReset = () => {
    onReset()
    setKonfirmasi(false)
    setSelesaiReset(true)
  }

  return (
    <section className="layar layar-teks">
      {/* Kumpulan Tombol di Pojok Kanan Atas */}
      <div
        style={{
          position: 'absolute',
          top: '40px',
          right: '40px',
          display: 'flex',
          alignItems: 'center',
          gap: '16px',
          zIndex: 10,
        }}
      >
        {/* Tombol Tentang (Muncul jika sedang tidak konfirmasi reset) */}
        {!konfirmasi && (
          <Tombol
            varian="kecil"
            onClick={() => setTampilTentang(true)}
          >
            Tentang
          </Tombol>
        )}

        {/* Status Selesai Reset */}
        {selesaiReset && !konfirmasi && (
          <span style={{ fontSize: '28px', fontWeight: 700, color: 'var(--benar)' }}>
            ✓ Bintang direset
          </span>
        )}

        {/* Logika Tombol Reset */}
        {!konfirmasi ? (
          <Tombol
            varian="kecil"
            onClick={() => {
              setSelesaiReset(false)
              setKonfirmasi(true)
            }}
          >
            Reset Bintang
          </Tombol>
        ) : (
          <>
            <span style={{ fontSize: '28px', fontWeight: 700, color: 'var(--salah)' }}>
              Hapus semua bintang?
            </span>
            <Tombol varian="kecil" onClick={jalankanReset}>
              Ya, Reset
            </Tombol>
            <Tombol varian="kecil" onClick={() => setKonfirmasi(false)}>
              Batal
            </Tombol>
          </>
        )}
      </div>

      <h1>{TEKS.menu.panduan}</h1>
      {PANDUAN.length === 0 ? (
        <p className="penanda">[Teks Panduan Pendamping dari klien, paling lambat 8 November]</p>
      ) : (
        <ol className="daftar-petunjuk">
          {PANDUAN.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ol>
      )}

      {/* Overlay Modal Tentang */}
      {tampilTentang && (
        <div
          onClick={() => setTampilTentang(false)}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 100, // Harus paling atas
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: 'var(--kertas)', // Jaga-jaga jika background gagal muat
            cursor: 'pointer', // Memberi petunjuk visual bahwa area ini bisa diklik
          }}
        >
          {/* Latar Belakang Sekolah */}
          <img
            src={`${BASE_TENTANG}background.webp`}
            alt=""
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
            }}
          />

          {/* Wadah Bingkai & Konten agar sejajar di tengah */}
          <div style={{ position: 'relative', width: '1380px', height: 'auto', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            {/* Bingkai Luar */}
            <img
              src={`${BASE_TENTANG}bingkaislide3.webp`}
              alt="Apa itu PeerNorm?"
              style={{
                width: '100%',
                height: 'auto',
                display: 'block',
              }}
            />

            {/* Konten Teks di dalam Bingkai */}
            <img
              src={`${BASE_TENTANG}konten.webp`}
              alt="Penjelasan PeerNorm"
              style={{
                position: 'absolute',
                top: '55%', // Menyesuaikan agar turun sedikit dari header kuning "APA ITU PEERNORM"
                left: '50%',
                transform: 'translate(-50%, -50%)',
                width: '90%', // Agak lebih kecil dari bingkai agar tidak menabrak batas
                height: 'auto',
                pointerEvents: 'none', // Mencegah drag/ghost image saat tak sengaja diklik
              }}
            />
          </div>
        </div>
      )}
    </section>
  )
}