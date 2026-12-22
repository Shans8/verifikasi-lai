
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
    const number = searchParams.get('number') || ''

    if (!code) {
      return NextResponse.json(
        { error: 'Code parameter required' },
        { status: 400 }
      )
    }

    if (number && !/^\d{5}$/.test(number)) {
      return NextResponse.json(
        { error: 'Number must contain exactly 5 digits' },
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

    const verificationUrl =
      `${baseUrl}/verifikasi/${encodeURIComponent(code)}`

    // Generate QR Code berwarna biru
    const qrSvg = await QRCode.toString(verificationUrl, {
      type: 'svg',
      width: 300,
      margin: 0,
      errorCorrectionLevel: 'H',
      color: {
        dark: '#1565C0',
        light: '#FFFFFF',
      },
    })

    // Embed SVG QR secara utuh agar ukuran dan posisi terjaga
    const qrBase64 = Buffer
      .from(qrSvg)
      .toString('base64')

    let logoElement = ''

    const logoPath = path.join(
      process.cwd(),
      'public',
      'images',
      'logo-lama.webp'
    )

    if (fs.existsSync(logoPath)) {
      const logoBuffer = fs.readFileSync(logoPath)
      const logoBase64 = logoBuffer.toString('base64')

      // Logo tanpa kotak putih tambahan
      logoElement = `
        <image
          x="125"
          y="125"
          width="50"
          height="50"
          href="data:image/png;base64,${logoBase64}"
          preserveAspectRatio="xMidYMid meet"
        />
      `
    }

        // Nomor berada di bawah QR Code
        const numberElement = number
          ? `
            <text
              x="150"
              y="318"
              text-anchor="middle"
              font-family="Arial, sans-serif"
              font-size="28"
              font-weight="bold"
              fill="#1565C0"
              letter-spacing="2"
            >${number}</text>
          `
          : ''

      const finalSvg = `
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="300"
        height="335"
        viewBox="0 0 300 335"
      >
        <rect width="300" height="345" fill="#FFFFFF"/>

        <image
          x="0"
          y="0"
          width="300"
          height="300"
          href="data:image/svg+xml;base64,${qrBase64}"
        />

        ${logoElement}
        ${numberElement}
      </svg>
    `

    const qrCodeDataUrl =
      `data:image/svg+xml;base64,${Buffer
        .from(finalSvg)
        .toString('base64')}`

    return NextResponse.json({
      qrCode: qrCodeDataUrl,
      url: verificationUrl,
      number,
    })

  } catch (error) {
    console.error('Error generating QR code:', error)

    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
