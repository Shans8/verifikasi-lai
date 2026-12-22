
'use client'

import { useEffect, useRef } from 'react'
import QRCode from 'qrcode'

interface CustomQRCodeProps {
  value: string
  size?: number
  logo?: string
}

export default function CustomQRCode({
  value,
  size = 250,
  logo = '/images/logo.png',
}: CustomQRCodeProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas || !value) return

    const generateQR = async () => {
      await QRCode.toCanvas(canvas, value, {
        width: size,
        margin: 2,
        errorCorrectionLevel: 'H',
        color: {
          dark: '#000000',
          light: '#FFFFFF',
        },
      })

      const ctx = canvas.getContext('2d')
      if (!ctx) return

      const image = new Image()
      image.src = logo

      image.onload = () => {
        const logoSize = size * 0.18
        const x = (canvas.width - logoSize) / 2
        const y = (canvas.height - logoSize) / 2

        // Background putih untuk logo
        ctx.fillStyle = '#FFFFFF'
        ctx.fillRect(
          x - 5,
          y - 5,
          logoSize + 10,
          logoSize + 10
        )

        // Memasang logo di tengah QR
        ctx.drawImage(
          image,
          x,
          y,
          logoSize,
          logoSize
        )
      }

      image.onerror = () => {
        console.error('Logo QR Code gagal dimuat')
      }
    }

    generateQR()
  }, [value, size, logo])

  const downloadQR = () => {
    const canvas = canvasRef.current
    if (!canvas) return

    const link = document.createElement('a')
    link.download = 'QR-Verifikasi-LAI.png'
    link.href = canvas.toDataURL('image/png')
    link.click()
  }

  return (
    <div className="flex flex-col items-center gap-3">
      <canvas
        ref={canvasRef}
        className="max-w-full h-auto"
      />

      <button
        onClick={downloadQR}
        className="rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
      >
        Download QR Code
      </button>
    </div>
  )
}
