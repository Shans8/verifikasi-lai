'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { DateInput, MoneyInput } from '@/components/FormInputs'

interface LaiRecord {
  id: string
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

interface QrCodeItem {
  code: string
  number: string
  url: string
  qrCode: string
}

export default function AdminDashboard() {
  const router = useRouter()

  const [records, setRecords] = useState<LaiRecord[]>([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [editingRecord, setEditingRecord] = useState<LaiRecord | null>(null)
  const [qrCodes, setQrCodes] = useState<QrCodeItem[] | null>(null)
  const [qrLoading, setQrLoading] = useState(false)

  useEffect(() => {
    fetchRecords()
  }, [])

  async function fetchRecords() {
    try {
      const response = await fetch('/api/admin/lai')

      if (response.status === 401) {
        router.push('/admin/login')
        return
      }

      if (!response.ok) {
        throw new Error('Gagal mengambil data LAI')
      }

      const data = await response.json()
      setRecords(data)
    } catch (error) {
      console.error('Error fetching records:', error)
    } finally {
      setLoading(false)
    }
  }

  async function handleLogout() {
    await fetch('/api/admin/logout', { method: 'POST' })
    router.push('/admin/login')
  }

  async function handleDelete(id: string) {
    if (!confirm('Apakah Anda yakin ingin menghapus record ini?')) return

    try {
      const response = await fetch(`/api/admin/lai?id=${id}`, {
        method: 'DELETE',
      })

      if (response.ok) {
        fetchRecords()
      } else {
        alert('Gagal menghapus data LAI.')
      }
    } catch (error) {
      console.error('Error deleting record:', error)
      alert('Terjadi kesalahan saat menghapus data.')
    }
  }

  // Generate dua QR Code dengan nomor berbeda 
async function generateQrCode(code: string, noLai: string) {
  setQrLoading(true)

  try {
    // Ambil 5 digit pertama dari No. LAI
    const match = noLai.match(/^(\d{5})\//)

    if (!match) {
      alert('Format No. LAI tidak valid.')
      return
    }

    const number = match[1]

    if (!['00466', '00469'].includes(number)) {
      alert(`Nomor QR Code ${number} belum dikonfigurasi.`)
      return
    }

    // Generate satu QR Code sesuai nomor LAI
    const response = await fetch(
      `/api/admin/qrcode?code=${encodeURIComponent(code)}&number=${number}`
    )

    const data = await response.json()

    if (!response.ok) {
      throw new Error(data.error || 'Gagal membuat QR Code.')
    }

    setQrCodes([
      {
        code,
        number,
        url: data.url,
        qrCode: data.qrCode,
      },
    ])
  } catch (error) {
    console.error('Error generating QR code:', error)
    alert(
      error instanceof Error
        ? error.message
        : 'Gagal membuat QR Code.'
    )
  } finally {
    setQrLoading(false)
  }
}


  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-gray-900">
            Admin Dashboard - Verifikasi LAI
          </h1>

          <button
            onClick={handleLogout}
            className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
          >
            Logout
          </button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Actions */}
        <div className="mb-6 flex justify-between items-center">
          <h2 className="text-xl font-semibold text-gray-800">
            LAI Records ({records.length})
          </h2>

          <button
            onClick={() => {
              setEditingRecord(null)
              setShowForm(true)
            }}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-semibold"
          >
            + Tambah Record Baru
          </button>
        </div>

        {/* Form Modal */}
        {showForm && (
          <RecordForm
            record={editingRecord}
            onClose={() => {
              setShowForm(false)
              setEditingRecord(null)
            }}
            onSuccess={() => {
              setShowForm(false)
              setEditingRecord(null)
              fetchRecords()
            }}
          />
        )}

        {/* QR Code Modal */}
        {qrCodes && (
          <QrCodeModal
            qrCodes={qrCodes}
            onClose={() => setQrCodes(null)}
          />
        )}

        {/* Records Table */}
        <div className="bg-white rounded-lg shadow overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Klien
                  </th>

                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    KAP
                  </th>

                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Periode
                  </th>

                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Opini
                  </th>

                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    No. LAI
                  </th>

                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>

              <tbody className="bg-white divide-y divide-gray-200">
                {records.map((record) => (
                  <tr key={record.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">
                        {record.namaKlien}
                      </div>
                    </td>

                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-500">
                        {record.namaKap}
                      </div>
                    </td>

                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-500">
                        {record.periodeStart} - {record.periodeEnd}
                      </div>
                    </td>

                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                        {record.opini}
                      </span>
                    </td>

                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {record.noLai}
                    </td>

                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                     <button
                        type="button"
                        onClick={() => {
                          router.push(`/verifikasi/${record.code}`)
                        }}
                        className="text-blue-600 hover:text-blue-900 mr-3"
                        title="View"
                      >
                        👁️
                      </button>

                      <button
                        onClick={() => generateQrCode(record.code, record.noLai)}
                        disabled={qrLoading}
                        className="text-purple-600 hover:text-purple-900 mr-3 disabled:opacity-50"
                        title="QR Code"
                      >
                        📱
                      </button>

                      <button
                        onClick={() => {
                          setEditingRecord(record)
                          setShowForm(true)
                        }}
                        className="text-indigo-600 hover:text-indigo-900 mr-3"
                        title="Edit"
                      >
                        ✏️
                      </button>

                      <button
                        onClick={() => handleDelete(record.id)}
                        className="text-red-600 hover:text-red-900"
                        title="Delete"
                      >
                        🗑️
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {records.length === 0 && (
            <div className="text-center py-12 text-gray-500">
              Belum ada data LAI. Klik "Tambah Record Baru" untuk memulai.
            </div>
          )}
        </div>
      </main>
    </div>
  )
}

// Record Form Component
function RecordForm({
  record,
  onClose,
  onSuccess,
}: {
  record: LaiRecord | null
  onClose: () => void
  onSuccess: () => void
}) {
  const [formData, setFormData] = useState({
    namaKap: record?.namaKap || '',
    namaKlien: record?.namaKlien || '',
    periodeStart: record?.periodeStart || '',
    periodeEnd: record?.periodeEnd || '',
    noLai: record?.noLai || '',
    tglLai: record?.tglLai || '',
    apPenanggungJawab: record?.apPenanggungJawab || '',
    opini: record?.opini || 'WTP',
    totalAset: record?.totalAset || '',
    labaRugiBersih: record?.labaRugiBersih || '',
  })

  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)

    try {
      const url = '/api/admin/lai'
      const method = record ? 'PUT' : 'POST'
      const body = record
        ? { id: record.id, ...formData }
        : formData

      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      })

      if (response.ok) {
        onSuccess()
      } else {
        const data = await response.json()
        alert(data.error || 'Gagal menyimpan data LAI.')
      }
    } catch (error) {
      console.error('Error saving record:', error)
      alert('Terjadi kesalahan saat menyimpan data.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xl font-bold text-gray-900">
              {record ? 'Edit Record' : 'Tambah Record Baru'}
            </h3>

            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 text-2xl"
            >
              ×
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Nama KAP <span className="text-red-500">*</span>
                </label>

                <input
                  type="text"
                  required
                  value={formData.namaKap}
                  onChange={(e) =>
                    setFormData({ ...formData, namaKap: e.target.value })
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  placeholder="Nama Kantor Akuntan Publik"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Nama Klien <span className="text-red-500">*</span>
                </label>

                <input
                  type="text"
                  required
                  value={formData.namaKlien}
                  onChange={(e) =>
                    setFormData({ ...formData, namaKlien: e.target.value })
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  placeholder="Nama Perusahaan Klien"
                />
              </div>

              <DateInput
                label="Periode Start"
                value={formData.periodeStart}
                onChange={(value) =>
                  setFormData({ ...formData, periodeStart: value })
                }
                required
              />

              <DateInput
                label="Periode End"
                value={formData.periodeEnd}
                onChange={(value) =>
                  setFormData({ ...formData, periodeEnd: value })
                }
                required
              />

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  No. LAI <span className="text-red-500">*</span>
                </label>

                <input
                  type="text"
                  required
                  value={formData.noLai}
                  onChange={(e) =>
                    setFormData({ ...formData, noLai: e.target.value })
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  placeholder="00975/2.0342/AU.2/05/0993-1/1/XII/2024"
                />
              </div>

              <DateInput
                label="Tgl. LAI"
                value={formData.tglLai}
                onChange={(value) =>
                  setFormData({ ...formData, tglLai: value })
                }
                required
              />

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  AP Penanggung Jawab <span className="text-red-500">*</span>
                </label>

                <input
                  type="text"
                  required
                  value={formData.apPenanggungJawab}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      apPenanggungJawab: e.target.value,
                    })
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  placeholder="Nama Akuntan Publik"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Opini <span className="text-red-500">*</span>
                </label>

                <select
                  value={formData.opini}
                  onChange={(e) =>
                    setFormData({ ...formData, opini: e.target.value })
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                >
                  <option value="WTP">WTP (Wajar Tanpa Pengecualian)</option>
                  <option value="WDP">WDP (Wajar Dengan Pengecualian)</option>
                  <option value="TW">TW (Tidak Wajar)</option>
                  <option value="TMP">TMP (Tidak Menyatakan Pendapat)</option>
                </select>
              </div>

              <MoneyInput
                label="Total Aset"
                value={formData.totalAset}
                onChange={(value) =>
                  setFormData({ ...formData, totalAset: value })
                }
                required
                placeholder="46.785.378.216"
              />

              <MoneyInput
                label="Laba/Rugi Bersih"
                value={formData.labaRugiBersih}
                onChange={(value) =>
                  setFormData({ ...formData, labaRugiBersih: value })
                }
                required
                placeholder="3.693.556.442"
              />
            </div>

            <div className="flex gap-3 mt-6">
              <button
                type="submit"
                disabled={loading}
                className="flex-1 bg-blue-600 text-white py-2 rounded-lg font-semibold hover:bg-blue-700 transition-colors disabled:bg-gray-400"
              >
                {loading
                  ? 'Menyimpan...'
                  : record
                    ? 'Update'
                    : 'Simpan'}
              </button>

              <button
                type="button"
                onClick={onClose}
                className="flex-1 bg-gray-200 text-gray-700 py-2 rounded-lg font-semibold hover:bg-gray-300 transition-colors"
              >
                Batal
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}

// QR Code Modal Component
function QrCodeModal({
  qrCodes,
  onClose,
}: {
  qrCodes: QrCodeItem[]
  onClose: () => void
}) {
  function downloadQrCode(item: QrCodeItem) {
    const link = document.createElement('a')

    link.href = item.qrCode
    link.download = `qr-code-${item.number}-${item.code}.svg`

    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-3xl w-full max-h-[90vh] overflow-y-auto p-6">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-xl font-bold text-gray-900">
            QR Code Verifikasi LAI
          </h3>

          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 text-2xl"
          >
            ×
          </button>
        </div>

        <div className="flex justify-center items-center w-full">
          {qrCodes.map((item) => (
            <div
              key={item.number}
              className="border border-gray-200 rounded-xl p-4 text-center w-full max-w-sm mx-auto"
            >
              <div className="flex flex-col items-center gap-0">
                  <h4 className="text-2xl font-bold text-blue-700 mb-0">
                    {item.number}
                  </h4>

                  <img
                    src={item.qrCode}
                    alt={`QR Code ${item.number}`}
                    className="mx-auto w-full max-w-[300px] h-auto object-contain"
                  />
                </div>

              <p className="text-xs text-gray-500 mb-2">
                URL Verifikasi
              </p>

              <p className="text-xs bg-gray-100 p-2 rounded break-all font-mono mb-4">
                {item.url}
              </p>

              <button
                onClick={() => downloadQrCode(item)}
                className="w-full bg-blue-600 text-white py-2 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
              >
                Download QR {item.number}
              </button>
            </div>
          ))}
        </div>

        <button
          onClick={onClose}
          className="w-full mt-6 bg-gray-200 text-gray-700 py-2 rounded-lg font-semibold hover:bg-gray-300 transition-colors"
        >
          Tutup
        </button>
      </div>
    </div>
  )
}
