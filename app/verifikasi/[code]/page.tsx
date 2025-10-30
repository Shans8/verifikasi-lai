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
        setError(err instanceof Error ? err.message : 'Failed to load record')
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
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Memuat data...</p>
        </div>
      </div>
    )
  }

  if (error || !record) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="p-8 text-center max-w-md">
          <div className="text-red-500 text-5xl mb-4">⚠️</div>
          <h1 className="text-2xl font-bold text-gray-800 mb-2">Data Tidak Ditemukan</h1>
          <p className="text-gray-600">Kode verifikasi tidak valid atau telah dihapus.</p>
        </div>
      </div>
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
    second: '2-digit'
  })

  return (
    <div className="min-h-screen bg-white py-8 px-4">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="font-bold text-base mb-1">KEMENTERIAN KEUANGAN REPUBLIK INDONESIA</h1>
          <h2 className="font-bold text-base mb-1">DIREKTORAT JENDERAL STABILITAS DAN PENGEMBANGAN SEKTOR KEUANGAN</h2>
          <h3 className="font-bold text-base mb-6">DIREKTOR PEMBINAAN DAN PENGAWASAN PROFESI KEUANGAN</h3>
          
          <div className="mt-8">
            <p className="text-base leading-relaxed">
              Laporan Auditor Independen telah terdaftar pada aplikasi Pelita di Direktorat Pembinaan dan Pengawasan Profesi Keuangan
            </p>
            <p className="text-base mt-4">dengan informasi sebagai berikut:</p>
          </div>
        </div>

        {/* Data */}
        <div className="mb-8">
          <table className="w-full">
            <tbody>
              <DataRow label="A. Nama KAP" value={record.namaKap} />
              <DataRow label="B. Nama Klien" value={record.namaKlien} />
              <DataRow 
                label="C. Periode" 
                value={`${record.periodeStart} s.d. ${record.periodeEnd}`} 
              />
              <DataRow label="D. No. LAI" value={record.noLai} />
              <DataRow label="E. Tgl. LAI" value={record.tglLai} />
              <DataRow label="F. AP Penanggungjawab" value={record.apPenanggungJawab} />
              <DataRow label="G. Opini" value={record.opini} />
              <DataRow label="H. Total Aset" value={record.totalAset} />
              <DataRow label="I. Laba/Rugi Bersih" value={record.labaRugiBersih} />
            </tbody>
          </table>
        </div>

        {/* Disclaimer */}
        <div className="mb-8 text-sm italic">
          <p>
            &quot;Disclaimer: Semua informasi dalam QR Code dibuat oleh KAP yang bersangkutan, 
            DPPPK tidak bertanggung jawab atas kesalahan informasi yang disampaikan KAP.&quot;
          </p>
        </div>

        {/* Contact */}
        <div className="text-center text-sm mb-8">
          <p className="mb-4">
            Untuk informasi lebih lanjut silahkan hubungi (021) 3505112 atau email ke{' '}
            <a href="mailto:kemenkeu.prime@kemenkeu.go.id" className="text-blue-600 underline">
              kemenkeu.prime@kemenkeu.go.id
            </a>
          </p>
        </div>

        {/* Footer */}
        <div className="text-center text-xs text-gray-600">
          <p>dibuat oleh sistem pada hari {currentDate} jam {currentTime}</p>
        </div>
      </div>
    </div>
  )
}

function DataRow({ label, value }: { label: string; value: string }) {
  return (
    <tr className="align-top">
      <td className="py-2 pr-4 whitespace-nowrap">{label}</td>
      <td className="py-2 pr-2">:</td>
      <td className="py-2">{value}</td>
    </tr>
  )
}
