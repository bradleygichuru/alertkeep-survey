import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'
import { Prisma } from '@/app/generated/prisma/client'

export async function POST(request: NextRequest) {
  let body: Record<string, unknown>
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: 'Invalid JSON body' }, { status: 400 })
  }

  const wantsEarlyAccess = body.betaInterest === 'YES — I WANT EARLY ACCESS'

  if (wantsEarlyAccess) {
    if (!body.name || typeof body.name !== 'string') {
      return NextResponse.json({ error: 'name is required for early access' }, { status: 400 })
    }
    if (!body.workEmail || typeof body.workEmail !== 'string') {
      return NextResponse.json({ error: 'workEmail is required for early access' }, { status: 400 })
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(body.workEmail)) {
      return NextResponse.json({ error: 'workEmail must be a valid email' }, { status: 400 })
    }
  }

  function json(value: unknown) {
    return value ?? Prisma.NullableJsonNullValueInput.DbNull
  }

  const response = await prisma.surveyResponse.create({
    data: {
      name: (body.name as string) ?? null,
      workEmail: (body.workEmail as string) ?? null,
      teamSize: (body.teamSize as string) ?? null,
      currentTools: json(body.currentTools),
      topDislikes: json(body.topDislikes),
      primaryChannel: (body.primaryChannel as string) ?? null,
      smsCriticality: (body.smsCriticality as string) ?? null,
      smsFailureFreq: (body.smsFailureFreq as string) ?? null,
      replyToAck: (body.replyToAck as string) ?? null,
      mustHaves: json(body.mustHaves),
      monitoringTools: json(body.monitoringTools),
      fairPrice: (body.fairPrice as string) ?? null,
      billingModel: (body.billingModel as string) ?? null,
      betaInterest: (body.betaInterest as string) ?? null,
      whatsappPhone: (body.whatsappPhone as string) ?? null,
    },
  })

  return NextResponse.json(
    {
      id: response.id,
      name: response.name,
      workEmail: response.workEmail,
      createdAt: response.createdAt,
    },
    { status: 201 },
  )
}
