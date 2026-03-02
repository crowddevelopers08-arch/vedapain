// app/api/leads/[id]/route.ts
import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'
export const revalidate = 0

type Status = 'new' | 'contacted' | 'scheduled' | 'converted' | 'lost'

export async function PATCH(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params
    const body = await request.json()
    const newStatus = body.status as Status | undefined

    if (!newStatus) {
      return NextResponse.json(
        { success: false, error: 'Status is required' },
        { status: 400 },
      )
    }

    const lead = await prisma.lead.update({
      where: { id },
      data: { status: newStatus },
    })

    return NextResponse.json({ success: true, lead })
  } catch (error: any) {
    console.error('Error updating lead:', error?.message || error)
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to update lead',
      },
      { status: 500 },
    )
  }
}
