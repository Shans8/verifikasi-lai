
'use client'

import { useEffect, useState } from 'react'
import { useParams } from 'next/navigation'

interface LaiRecord {
  id?: string
  code: string
  namaKap: string
  namaKlien: string
  periodeStart: string
  periodeEnd: string
  noLai: string
  tglLai: string
  apPenanggungJawab: string
  opini: string
  totalAset: string | number
  labaRugiBersih: string | number
  createdAt?: string
}

function formatDate(value?: string) {
  if (!value) return '-'

  // Jika tanggal sudah dalam format DD/MM/YYYY, pertahankan.
  if (/^\d{2}\/\d{2}\/\d{4}$/.test(value)) {
    return value
  }

  const date = new Date(value)

  if (Number.isNaN(date.getTime())) {
    return value
  }

  return new Intl.DateTimeFormat('id-ID', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    timeZone: 'Asia/Jakarta',
  }).format(date)
}

function DataRow({
  title,
  children,
}: {
  title: string
  children: React.ReactNode
}) {
  return (
    <div className="data-container">
      <div className="data-title">{title}</div>
      <div className="data-content">{children || '-'}</div>
    </div>
  )
}

export default function VerifikasiPage() {
  const params = useParams()
  const code = Array.isArray(params.code) ? params.code[0] : params.code

  const [data, setData] = useState<LaiRecord | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!code) return

    const fetchData = async () => {
      try {
        setLoading(true)
        setError('')

        const response = await fetch(`/api/verifikasi/${code}`)

        if (!response.ok) {
          throw new Error('Data Laporan Auditor Independen tidak ditemukan.')
        }

        const result = await response.json()
        setData(result)
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : 'Terjadi kesalahan saat mengambil data.'
        )
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [code])

  if (loading) {
    return (
      <main className="loading-container">
        <div className="loading-content">
          <div className="loading-spinner" />
          <div>Memuat data verifikasi...</div>
        </div>
      </main>
    )
  }

  if (error || !data) {
    return (
      <main className="error-container">
        <div className="error-content">
          <div className="error-title">Verifikasi LAI</div>
          <div className="error-message">
            {error || 'Data Laporan Auditor Independen tidak ditemukan.'}
          </div>
        </div>
      </main>
    )
  }

  const periode =
    `${formatDate(data.periodeStart)} s.d. ${formatDate(data.periodeEnd)}`

  const generatedDate = new Intl.DateTimeFormat('en-GB', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
    timeZone: 'Asia/Jakarta',
  }).format(new Date())

  const generatedTime = new Intl.DateTimeFormat('en-GB', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
    timeZone: 'Asia/Jakarta',
  }).format(new Date())

  return (
    <main className="page-container">
      <header className="header">
        <span>KEMENTERIAN KEUANGAN REPUBLIK INDONESIA</span>
        <br />
        <span>
          DIREKTORAT JENDERAL STABILITAS DAN PENGEMBANGAN SEKTOR KEUANGAN
        </span>
        <br />
        <span>DIREKTOR PEMBINAAN DAN PENGAWASAN PROFESI KEUANGAN</span>
      </header>

      <section className="content-container">
        <div className="content-header">
          Laporan Auditor Independen{' '}
          <span className="emphasis-text">telah terdaftar</span> pada aplikasi
          Pelita di Direktorat Pembinaan dan Pengawasan Profesi Keuangan
          dengan informasi sebagai berikut:
        </div>

        <div className="data-section">
          <DataRow title="A. Nama KAP">
            {data.namaKap}
          </DataRow>

          <DataRow title="B. Nama Klien">
            {data.namaKlien}
          </DataRow>

          <DataRow title="C. Periode">
            {periode}
          </DataRow>

          <DataRow title="D. No. LAI">
            {data.noLai}
          </DataRow>

          <DataRow title="E. Tgl. LAI">
            {formatDate(data.tglLai)}
          </DataRow>

          <DataRow title="F. AP Penanggungjawab">
            {data.apPenanggungJawab}
          </DataRow>

          <DataRow title="G. Opini">
            {data.opini}
          </DataRow>

          <DataRow title="H. Total Aset">
            {data.totalAset}
          </DataRow>

          <DataRow title="I. Laba/Rugi Bersih">
            {data.labaRugiBersih}
          </DataRow>
        </div>

        <div className="disclaimer-container">
          <span>
            “Disclaimer: Semua informasi dalam QR Code dibuat oleh KAP yang
            bersangkutan, DPPPK tidak bertanggung jawab atas kesalahan
            informasi yang disampaikan KAP.”
          </span>
        </div>
      </section>

      <footer className="footer">
        <div className="footer-content">
          Untuk informasi lebih lanjut silahkan hubungi (021) 3505112 atau
          email ke{' '}
          <a href="mailto:kemenkeu.prime@kemenkeu.go.id">
            kemenkeu.prime@kemenkeu.go.id
          </a>
        </div>

        <div className="footer-content footer-generated-content">
          dibuat oleh sistem pada hari {generatedDate} jam {generatedTime}
        </div>
      </footer>
    </main>
  )
}
