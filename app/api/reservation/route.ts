import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'

const schema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().optional(),
  date: z.string().min(1),
  time: z.string().min(1),
  guests: z.string().min(1),
  occasion: z.string().optional(),
  requests: z.string().optional(),
})

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const result = schema.safeParse(body)
    if (!result.success) {
      return NextResponse.json({ error: 'Invalid reservation data' }, { status: 400 })
    }
    // In production: send confirmation email via Resend / SendGrid
    console.log('Reservation request:', result.data)
    return NextResponse.json({ success: true })
  } catch {
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }
}
