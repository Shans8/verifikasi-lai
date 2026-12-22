
import { NextResponse } from 'next/server'
import { getSession } from '@/lib/session'
import QRCode from 'qrcode'
import fs from 'fs'
import path from 'path'

export async function GET(request: Request) {
  try {
    const session = await getSession()

    if (!session) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      )
    }

    const { searchParams } = new URL(request.url)
    const code = searchParams.get('code')

    if (!code) {
      return NextResponse.json(
        { error: 'Code parameter required' },
        { status: 400 }
      )
    }

    const baseUrl =
      process.env.NEXT_PUBLIC_APP_URL ||
      (process.env.VERCEL_URL
        ? `https://${process.env.VERCEL_URL}`
        : null) ||
      process.env.NEXTAUTH_URL ||
      'http://localhost:3000'

    const verificationUrl = `${baseUrl}/verifikasi/${code}`

    // Membuat QR Code dasar
    const qrBuffer = await QRCode.toBuffer(verificationUrl, {
      type: 'png',
      width: 300,
      margin: 3,
      errorCorrectionLevel: 'H',
      color: {
        dark: '#000000',
        light: '#FFFFFF',
      },
    })

    // Memuat logo
    const logoPath = path.join(
      process.cwd(),
      'public',
      'images',
      'logo.png'
    )

    let qrCodeDataUrl = `data:image/png;base64,${qrBuffer.toString('base64')}`

    if (fs.existsSync(logoPath)) {
      const sharp = (await import('sharp')).default

      const logoBuffer = await sharp(logoPath)
        .resize(72, 62, { fit: 'contain' })
        .png()
        .toBuffer()

      // Menambahkan latar putih dan logo di tengah QR
      const finalBuffer = await sharp(qrBuffer)
        .composite([
          {
            input: Buffer.from(
              `<svg width="72" height="70">
                <rect width="72" height="70" rx="12" fill="white"/>
              </svg>`
            ),
            gravity: 'centre',
          },
          {
            input: logoBuffer,
            gravity: 'centre',
          },
        ])
        .png()
        .toBuffer()

      qrCodeDataUrl = `data:image/png;base64,${finalBuffer.toString('base64')}`
    }

    return NextResponse.json({
      qrCode: qrCodeDataUrl,
      url: verificationUrl,
    })
  } catch (error) {
    console.error('Error generating QR code:', error)

    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
