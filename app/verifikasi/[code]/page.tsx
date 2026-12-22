
'use client'

import { useEffect, useState } from 'react'
import { useParams } from 'next/navigation'

interface LaiRecord {
  code: string
  namaKap: string
  namaKlien: string
  periodeStart: string
  periodeEnd: string
  noLai: string
  tglLai: string
  apPenanggungJawab: string
  opini: string
  totalAset: string
  labaRugiBersih: string
  createdAt: string
}

export default function VerifikasiPage() {
  const params = useParams()
  const code = params.code as string

  const [record, setRecord] = useState<LaiRecord | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    async function fetchRecord() {
      try {
        const response = await fetch(`/api/verifikasi/${code}`)

        if (!response.ok) {
          throw new Error('Record not found')
        }

        const data = await response.json()
        setRecord(data)
      } catch (err) {
        setError(
          err instanceof Error ? err.message : 'Failed to load record'
        )
      } finally {
        setLoading(false)
      }
    }

    if (code) {
      fetchRecord()
    }
  }, [code])

  if (loading) {
    return (
      <main className="page-container">
        <div className="loading-container">
          <div className="loading-spinner"></div>
          <p>Memuat data...</p>
        </div>
      </main>
    )
  }

  if (error || !record) {
    return (
      <main className="page-container">
        <div className="error-container">
          <div className="error-icon">⚠️</div>
          <h1>Data Tidak Ditemukan</h1>
          <p>Kode verifikasi tidak valid atau telah dihapus.</p>
        </div>
      </main>
    )
  }

  const currentDate = new Date().toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })

  const currentTime = new Date().toLocaleTimeString('id-ID', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  })

  return (
    <main className="page-container">

      {/* HEADER */}
      <header className="header">
        <div>KEMENTERIAN KEUANGAN REPUBLIK INDONESIA</div>
        <div>
          DIREKTORAT JENDERAL STABILITAS DAN PENGEMBANGAN SEKTOR KEUANGAN
        </div>
        <div>
          DIREKTORAT PEMBINAAN DAN PENGAWASAN PROFESI KEUANGAN
        </div>
      </header>

      {/* CONTENT */}
      <section className="content-container">

        <div className="content-header">
          Laporan Auditor Independen{' '}
          <span className="emphasis-text">telah terdaftar</span>{' '}
          pada aplikasi Pelita di Direktorat Pembinaan dan Pengawasan
          Profesi Keuangan dengan informasi sebagai berikut:
        </div>

        {/* DATA LAI */}
        <div className="data-section">
          <DataRow label="A. Nama KAP" value={record.namaKap} />

          <DataRow label="B. Nama Klien" value={record.namaKlien} />

          <DataRow
            label="C. Periode"
            value={`${record.periodeStart} s.d. ${record.periodeEnd}`}
          />

          <DataRow label="D. No. LAI" value={record.noLai} />

          <DataRow label="E. Tgl. LAI" value={record.tglLai} />

          <DataRow
            label="F. AP Penanggungjawab"
            value={record.apPenanggungJawab}
          />

          <DataRow label="G. Opini" value={record.opini} />

          <DataRow label="H. Total Aset" value={record.totalAset} />

          <DataRow
            label="I. Laba/Rugi Bersih"
            value={record.labaRugiBersih}
          />
        </div>

        {/* DISCLAIMER */}
        <div className="disclaimer-container">
          &ldquo;Disclaimer: Semua informasi dalam QR Code dibuat oleh KAP
          yang bersangkutan, DPPPK tidak bertanggung jawab atas kesalahan
          informasi yang disampaikan KAP.&ldquo;
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="footer-content">
          Untuk informasi lebih lanjut silahkan hubungi (021) 3505112
          atau email ke{' '}
          <a href="mailto:kemenkeu.prime@kemenkeu.go.id">
            kemenkeu.prime@kemenkeu.go.id
          </a>
        </div>

        <div className="footer-generated-content">
          dibuat oleh sistem pada hari {currentDate} jam {currentTime}
        </div>
      </footer>

    </main>
  )
}

function DataRow({
  label,
  value,
}: {
  label: string
  value: string
}) {
  return (
    <div className="data-container">
      <div className="data-title">{label}</div>
      <div className="data-content">{value}</div>
    </div>
  )
}
