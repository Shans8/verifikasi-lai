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
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Memuat data...</p>
        </div>
      </div>
    )
  }

  if (error || !record) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="bg-white p-8 rounded-lg shadow-md text-center max-w-md">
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
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit'
  })

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-6 text-center border-t-4 border-blue-600">
          <div className="mb-4">
            <div className="text-sm font-semibold text-gray-700 mb-1">KEMENTERIAN KEUANGAN REPUBLIK INDONESIA</div>
            <div className="text-sm font-semibold text-gray-700 mb-1">DIREKTORAT JENDERAL STABILITAS DAN PENGEMBANGAN SEKTOR KEUANGAN</div>
            <div className="text-sm font-semibold text-gray-700">DIREKTOR PEMBINAAN DAN PENGAWASAN PROFESI KEUANGAN</div>
          </div>
          
          <div className="border-t-2 border-gray-200 pt-4 mt-4">
            <h1 className="text-lg font-bold text-gray-800 mb-2">
              Laporan Auditor Independen telah terdaftar pada aplikasi Pelita di Direktorat Pembinaan dan Pengawasan Profesi Keuangan
            </h1>
            <p className="text-gray-600">dengan informasi sebagai berikut:</p>
          </div>
        </div>

        {/* Data */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-6">
          <div className="space-y-4">
            <DataRow label="A. Nama KAP" value={record.namaKap} />
            <DataRow label="B. Nama Klien" value={record.namaKlien} />
            <DataRow 
              label="C. Periode" 
              value={`${record.periodeStart} s.d. ${record.periodeEnd}`} 
            />
            <DataRow label="D. No. LAI" value={record.noLai} />
            <DataRow label="E. Tgl. LAI" value={record.tglLai} />
            <DataRow label="F. AP Penanggungjawab" value={record.apPenanggungJawab} />
            <DataRow label="G. Opini" value={record.opini} highlight />
            <DataRow label="H. Total Aset" value={record.totalAset} />
            <DataRow label="I. Laba/Rugi Bersih" value={record.labaRugiBersih} />
          </div>
        </div>

        {/* Disclaimer */}
        <div className="bg-yellow-50 border-l-4 border-yellow-400 p-6 mb-6 rounded">
          <p className="text-sm text-gray-700">
            <strong>Disclaimer:</strong> Semua informasi dalam QR Code dibuat oleh KAP yang bersangkutan, 
            DPPPK tidak bertanggung jawab atas kesalahan informasi yang disampaikan KAP.
          </p>
        </div>

        {/* Contact */}
        <div className="bg-white rounded-lg shadow-lg p-6 text-center">
          <p className="text-sm text-gray-600 mb-2">
            Untuk informasi lebih lanjut silahkan hubungi{' '}
            <a href="tel:02135505112" className="text-blue-600 font-semibold hover:underline">
              (021) 3505112
            </a>
            {' '}atau email ke{' '}
            <a href="mailto:kemenkeu.prime@kemenkeu.go.id" className="text-blue-600 font-semibold hover:underline">
              kemenkeu.prime@kemenkeu.go.id
            </a>
          </p>
          <p className="text-xs text-gray-500 mt-4">
            dibuat oleh sistem pada hari {currentDate}
          </p>
        </div>
      </div>
    </div>
  )
}

function DataRow({ label, value, highlight = false }: { label: string; value: string; highlight?: boolean }) {
  return (
    <div className="flex flex-col sm:flex-row border-b border-gray-200 pb-3">
      <div className="sm:w-1/3 font-semibold text-gray-700 mb-1 sm:mb-0">{label}</div>
      <div className={`sm:w-2/3 ${highlight ? 'font-bold text-green-600 text-lg' : 'text-gray-800'}`}>
        {value}
      </div>
    </div>
  )
}
