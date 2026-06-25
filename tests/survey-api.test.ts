import { describe, it, expect, afterAll } from 'vitest'
import { prisma } from '@/lib/db'
import { POST } from '@/app/api/survey/route'

const validEarlyAccessPayload = {
  name: 'John Kamau',
  workEmail: 'john@example.com',
  teamSize: '3-5',
  currentTools: ['PagerDuty', 'Grafana OnCall'],
  topDislikes: ['USD pricing', 'Unreliable SMS'],
  primaryChannel: 'SMS',
  smsCriticality: 'Critical (Must Have)',
  smsFailureFreq: 'Occasionally',
  replyToAck: 'Essential',
  mustHaves: ['Escalation Chains', 'On-call Rotations'],
  monitoringTools: ['Grafana', 'Prometheus'],
  fairPrice: 'KES 5,000 - 10,000',
  billingModel: 'Flat Monthly Fee',
  betaInterest: 'YES — I WANT EARLY ACCESS',
  whatsappPhone: '+254712345678',
}

function createRequest(body: unknown): Request {
  return new Request('http://localhost:3000/api/survey', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  })
}

describe('POST /api/survey', () => {
  afterAll(async () => {
    await prisma.surveyResponse.deleteMany({
      where: { workEmail: 'john@example.com' },
    })
    await prisma.surveyResponse.deleteMany({
      where: { name: 'Jane Mwangi' },
    })
    await prisma.$disconnect()
  })

  it('submits a valid early-access survey and returns 201', async () => {
    const response = await POST(createRequest(validEarlyAccessPayload))
    expect(response.status).toBe(201)

    const body = await response.json()
    expect(body.name).toBe('John Kamau')
    expect(body.workEmail).toBe('john@example.com')
    expect(body.id).toBeDefined()
    expect(body.createdAt).toBeDefined()
  })

  it('rejects early-access survey without name with 400', async () => {
    const { name: _, ...payload } = validEarlyAccessPayload
    const response = await POST(createRequest(payload))
    expect(response.status).toBe(400)

    const body = await response.json()
    expect(body.error).toBeDefined()
  })

  it('rejects early-access survey without workEmail with 400', async () => {
    const { workEmail: _, ...payload } = validEarlyAccessPayload
    const response = await POST(createRequest(payload))
    expect(response.status).toBe(400)

    const body = await response.json()
    expect(body.error).toBeDefined()
  })

  it('rejects early-access survey with invalid email with 400', async () => {
    const response = await POST(createRequest({ ...validEarlyAccessPayload, workEmail: 'not-an-email' }))
    expect(response.status).toBe(400)

    const body = await response.json()
    expect(body.error).toBeDefined()
  })

  it('submits survey without personal info when not opting into early access', async () => {
    const response = await POST(createRequest({
      teamSize: '1-2',
      currentTools: ['WhatsApp Groups'],
      betaInterest: 'MAYBE — SEND MORE INFO',
    }))
    expect(response.status).toBe(201)

    const body = await response.json()
    expect(body.id).toBeDefined()
  })

  it('submits empty body as 201 when not early access', async () => {
    const response = await POST(createRequest({}))
    expect(response.status).toBe(201)

    const body = await response.json()
    expect(body.id).toBeDefined()
  })
})
