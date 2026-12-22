import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center px-4">
      <div className="max-w-4xl w-full">
        <div className="bg-white rounded-lg shadow-xl p-8 md:p-12 text-center">
          <div className="mb-8">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Sistem Verifikasi LAI
            </h1>
            <p className="text-lg text-gray-600 mb-2">
              Laporan Auditor Independen
            </p>
            <p className="text-sm text-gray-500">
              Kementerian Keuangan Republik Indonesia
            </p>
          </div>

          <div className="border-t-2 border-gray-200 pt-8 mb-8">
            <p className="text-gray-700 mb-6 leading-relaxed">
              Selamat datang di sistem verifikasi Laporan Auditor Independen (LAI). 
              Sistem ini memungkinkan verifikasi keaslian LAI yang terdaftar pada 
              aplikasi Pelita di Direktorat Pembinaan dan Pengawasan Profesi Keuangan.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-blue-50 p-6 rounded-lg border-2 border-blue-200 hover:border-blue-400 transition-colors">
              <div className="text-5xl mb-4">🔍</div>
              <h2 className="text-xl font-bold text-gray-800 mb-3">Verifikasi LAI</h2>
              <p className="text-gray-600 mb-4 text-sm">
                Verifikasi keaslian LAI menggunakan kode QR atau kode verifikasi
              </p>
              <Link
                href="/verifikasi/dd53243f-a972-4aca-ad9e-7930f568783d"
                className="inline-block px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors"
              >
                Lihat Contoh Verifikasi
              </Link>
            </div>

            <div className="bg-purple-50 p-6 rounded-lg border-2 border-purple-200 hover:border-purple-400 transition-colors">
              <div className="text-5xl mb-4">⚙️</div>
              <h2 className="text-xl font-bold text-gray-800 mb-3">Admin Dashboard</h2>
              <p className="text-gray-600 mb-4 text-sm">
                Kelola data LAI, tambah, edit, hapus, dan generate QR code
              </p>
              <Link
                href="/admin/login"
                className="inline-block px-6 py-3 bg-purple-600 text-white rounded-lg font-semibold hover:bg-purple-700 transition-colors"
              >
                Login Admin
              </Link>
            </div>
          </div>

          <div className="mt-8 text-xs text-gray-500">
            <p>Untuk informasi lebih lanjut hubungi (021) 3505112</p>
            <p>atau email ke kemenkeu.prime@kemenkeu.go.id</p>
          </div>
        </div>
      </div>
    </div>
  );
}

