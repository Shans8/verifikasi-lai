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
      <div className="min-h-screen bg-[#c1c1c1] flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Memuat data...</p>
        </div>
      </div>
    )
  }

  if (error || !record) {
    return (
      <div className="min-h-screen bg-[#c1c1c1] flex items-center justify-center">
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
    <div className="min-h-screen bg-[#c1c1c1] py-4">
      {/* Container dengan margin yang disesuaikan */}
      <div className="bg-white rounded shadow-lg mx-0 my-4 p-4 md:mx-4 md:my-4 md:p-8">
        
        {/* Header */}
        <div className="text-center font-bold text-xl border-b border-[#989898] pb-2">
          <div>KEMENTERIAN KEUANGAN REPUBLIK INDONESIA</div>
          <div>DIREKTORAT JENDERAL STABILITAS DAN PENGEMBANGAN SEKTOR KEUANGAN</div>
          <div>DIREKTOR PEMBINAAN DAN PENGAWASAN PROFESI KEUANGAN</div>
        </div>

        {/* Content */}
        <div className="p-2">
          {/* Content Header */}
          <div className="my-3 mx-3">
            Laporan Auditor Independen <span className="font-bold italic">telah terdaftar</span> pada aplikasi Pelita di Direktorat Pembinaan dan Pengawasan Profesi Keuangan dengan informasi sebagai berikut:
          </div>
          
          {/* Data Section */}
          <div className="space-y-0">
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
          </div>

          {/* Disclaimer */}
          <div className="p-4 italic text-sm mt-4">
            &ldquo;Disclaimer: Semua informasi dalam QR Code dibuat oleh KAP yang bersangkutan, DPPPK tidak bertanggung jawab atas kesalahan informasi yang disampaikan KAP.&ldquo;
          </div>
        </div>

        {/* Footer */}
        <div className="border-t border-[#989898] font-bold text-sm pt-2">
          <div className="px-4 text-center mb-2">
            Untuk informasi lebih lanjut silahkan hubungi (021) 3505112 atau email ke{' '}
            <a href="mailto:kemenkeu.prime@kemenkeu.go.id" className="text-blue-600 hover:underline">
              kemenkeu.prime@kemenkeu.go.id
            </a>
          </div>
          <div className="px-4 text-center pt-8 text-xs">
            dibuat oleh sistem pada hari {currentDate} jam {currentTime}
          </div>
        </div>
      </div>
    </div>
  )
}

function DataRow({ label, value }: { label: string; value: string }) {
  return (
    <>
      {/* Desktop Layout */}
      <div className="hidden md:block clear-both min-h-[30px]">
        <div className="float-left w-48">{label}</div>
        <div className="float-left">: {value}</div>
      </div>

      {/* Mobile Layout */}
      <div className="md:hidden p-1">
        <div className="w-full font-bold p-1">{label}</div>
        <div className="w-full p-1 ml-5">{value}</div>
      </div>
    </>
  )
}