
import { NextResponse } from 'next/server'
import { getSession } from '@/lib/session'
import QRCode from 'qrcode'
import fs from 'fs'
import path from 'path'

export const runtime = 'nodejs'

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

    const verificationUrl = `${baseUrl}/verifikasi/${encodeURIComponent(code)}`

    // Membuat QR Code dasar dalam format SVG
    const qrSvg = await QRCode.toString(verificationUrl, {
      type: 'svg',
      width: 300,
      margin: 3,
      errorCorrectionLevel: 'H',
      color: {
        dark: '#000000',
        light: '#FFFFFF',
      },
    })

    let qrCodeDataUrl =
      `data:image/svg+xml;base64,${Buffer.from(qrSvg).toString('base64')}`

    // Memeriksa apakah logo tersedia
    const logoPath = path.join(
      process.cwd(),
      'public',
      'images',
      'logo.png'
    )

    if (fs.existsSync(logoPath)) {
      const logoBuffer = fs.readFileSync(logoPath)
      const logoBase64 = logoBuffer.toString('base64')

      // Logo ditampilkan di tengah QR Code
      const logoSvg = `
        <svg xmlns="http://www.w3.org/2000/svg"
             xmlns:xlink="http://www.w3.org/1999/xlink"
             width="300" height="300"
             viewBox="0 0 300 300">

          ${qrSvg.match(/<svg[^>]*>([\s\S]*)<\/svg>/)?.[1] || ''}

          <rect x="114" y="114"
                width="72" height="72"
                rx="12" fill="white"/>

          <image
            x="119" y="119"
            width="62" height="62"
            preserveAspectRatio="xMidYMid meet"
            href="data:image/png;base64,${logoBase64}"
          />
        </svg>
      `

      qrCodeDataUrl =
        `data:image/svg+xml;base64,${Buffer.from(logoSvg).toString('base64')}`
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
