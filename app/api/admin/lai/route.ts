import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { getSession } from '@/lib/session'
import { v4 as uuidv4 } from 'uuid'

async function requireAuth() {
  const session = await getSession()
  if (!session) {
    throw new Error('Unauthorized')
  }
  return session
}

// GET all LAI records
export async function GET() {
  try {
    await requireAuth()
    
    const records = await prisma.laiRecord.findMany({
      orderBy: { createdAt: 'desc' },
    })

    return NextResponse.json(records)
  } catch (error) {
    if (error instanceof Error && error.message === 'Unauthorized') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }
    console.error('Error fetching LAI records:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

// POST create new LAI record
export async function POST(request: Request) {
  try {
    await requireAuth()
    
    const data = await request.json()
    
    // Generate unique code if not provided
    const code = data.code || uuidv4()
    
    const record = await prisma.laiRecord.create({
      data: {
        code,
        namaKap: data.namaKap,
        namaKlien: data.namaKlien,
        periodeStart: data.periodeStart,
        periodeEnd: data.periodeEnd,
        noLai: data.noLai,
        tglLai: data.tglLai,
        apPenanggungJawab: data.apPenanggungJawab,
        opini: data.opini,
        totalAset: data.totalAset,
        labaRugiBersih: data.labaRugiBersih,
      },
    })

    return NextResponse.json(record, { status: 201 })
  } catch (error) {
    if (error instanceof Error && error.message === 'Unauthorized') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }
    console.error('Error creating LAI record:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

// PUT update LAI record
export async function PUT(request: Request) {
  try {
    await requireAuth()
    
    const data = await request.json()
    const { id, ...updateData } = data
    
    if (!id) {
      return NextResponse.json(
        { error: 'Record ID required' },
        { status: 400 }
      )
    }

    const record = await prisma.laiRecord.update({
      where: { id },
      data: updateData,
    })

    return NextResponse.json(record)
  } catch (error) {
    if (error instanceof Error && error.message === 'Unauthorized') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }
    console.error('Error updating LAI record:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

// DELETE LAI record
export async function DELETE(request: Request) {
  try {
    await requireAuth()
    
    const { searchParams } = new URL(request.url)
    const id = searchParams.get('id')
    
    if (!id) {
      return NextResponse.json(
        { error: 'Record ID required' },
        { status: 400 }
      )
    }

    await prisma.laiRecord.delete({
      where: { id },
    })

    return NextResponse.json({ message: 'Record deleted successfully' })
  } catch (error) {
    if (error instanceof Error && error.message === 'Unauthorized') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }
    console.error('Error deleting LAI record:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
