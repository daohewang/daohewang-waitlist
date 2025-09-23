import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export const runtime = 'nodejs'

export async function POST(request: Request) {
  try {
    const contentType = request.headers.get('content-type') || ''
    if (!contentType.includes('application/json')) {
      return NextResponse.json({ error: 'Invalid content type' }, { status: 400 })
    }

    const body = await request.json()
    const emailRaw = (body?.email ?? '') as string
    const email = emailRaw.trim().toLowerCase()

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: 'Invalid email' }, { status: 400 })
    }

    const created = await prisma.subscriber.upsert({
      where: { email },
      update: {},
      create: { email },
    })

    return NextResponse.json({ ok: true, id: created.id })
  } catch (error) {
    console.error('Subscribe error', error)
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }
}

