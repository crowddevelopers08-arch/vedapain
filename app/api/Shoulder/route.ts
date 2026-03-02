import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'
export const revalidate = 0

type ShoulderLeadData = {
  name: string
  phone?: string
  email?: string
  department?: string
  source?: string
  formType?: string
  pageUrl?: string      // NEW
  pageTitle?: string    // NEW
  referrer?: string     // NEW
  userAgent?: string    // NEW
}

const PHONE_RE = /^[\+]?[0-9\s\-\(\)]{10,}$/

async function sendToTeleCRM(lead: ShoulderLeadData) {
  const controller = new AbortController()
  const timeout = setTimeout(() => controller.abort(), 15_000)

  const endpoint = process.env.TELECRM_API_URL
  const apiKey = process.env.TELECRM_API_KEY

  if (!endpoint) throw new Error('TELECRM_API_URL environment variable is not set')
  if (!apiKey) throw new Error('TELECRM_API_KEY environment variable is not set')

  try {
    // Extract domain from URL for better categorization
    let domain = "unknown"
    try {
      if (lead.pageUrl) {
        const urlObj = new URL(lead.pageUrl)
        domain = urlObj.hostname
      }
    } catch {
      domain = lead.pageUrl?.substring(0, 50) || "unknown"
    }

    const payload = {
      fields: {
        Id: '',
        name: lead.name,
        email: lead.email || '',
        phone: (lead.phone || '').replace(/\D/g, ''),
        city_1: '',
        Country: '',
        LeadID: '',
        CreatedOn: new Date().toLocaleString('en-US', {
          month: 'short',
          day: 'numeric',
          year: 'numeric',
          hour: 'numeric',
          minute: '2-digit',
          hour12: true,
        }),
        'Lead Stage': '',
        'Lead Status': 'new',
        'Lead Request Type': 'consultation',
        PageName: domain, // Store domain in PageName
        State: '',
        Age: '',
        Area_of_Pain: lead.department || 'Shoulder Pain',
        Treatment_Plan: '',
        Form_Type: lead.formType || 'consultation',
      },
      actions: [
        { type: 'SYSTEM_NOTE', text: `Lead Source: ${lead.source || 'vedaa-Shoulder-lp'}` },
        { type: 'SYSTEM_NOTE', text: `Live URL: ${lead.pageUrl || 'Not captured'}` },
        { type: 'SYSTEM_NOTE', text: `Page Title: ${lead.pageTitle || 'Not captured'}` },
        { type: 'SYSTEM_NOTE', text: `Referrer: ${lead.referrer || 'direct'}` },
        { type: 'SYSTEM_NOTE', text: `Department/Pain Area: ${lead.department || 'Shoulder Pain'}` },
        { type: 'SYSTEM_NOTE', text: `Form Type: ${lead.formType || 'consultation'}` },
        { type: 'SYSTEM_NOTE', text: `User Agent: ${lead.userAgent?.substring(0, 100) || 'Not available'}` },
      ],
    }

    const res = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        Authorization: `Bearer ${apiKey}`,
        'X-Client-ID': 'shoulder-pain-integration',
      },
      body: JSON.stringify(payload),
      signal: controller.signal,
    })

    if (res.status === 204) {
      clearTimeout(timeout)
      return { status: 'success', message: 'Lead created (204 No Content)' }
    }

    const text = await res.text()
    const looksHtml =
      text.trim().startsWith('<!DOCTYPE') ||
      text.trim().startsWith('<html') ||
      text.includes('<!DOCTYPE html>')

    if (looksHtml) {
      throw new Error('TeleCRM returned HTML response instead of JSON')
    }

    const json = text ? JSON.parse(text) : {}
    if (!res.ok) {
      throw new Error(json?.message || `HTTP ${res.status} from TeleCRM`)
    }

    clearTimeout(timeout)
    return json
  } catch (e) {
    clearTimeout(timeout)
    throw e instanceof Error ? e : new Error(String(e))
  }
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Partial<ShoulderLeadData>

    if (!body?.name) {
      return NextResponse.json(
        { success: false, error: 'Missing required field: name' },
        { status: 400 },
      )
    }

    if (body.phone && !PHONE_RE.test(body.phone.replace(/\s/g, ''))) {
      return NextResponse.json(
        { success: false, error: 'Invalid phone number format' },
        { status: 400 },
      )
    }

    const cleanLead: ShoulderLeadData = {
      name: body.name.trim(),
      phone: body.phone?.trim() || '',
      email: (body.email || '').trim(),
      department: body.department || 'Shoulder Pain',
      source: body.source || 'vedaa-Shoulder-lp',
      formType: body.formType || 'consultation',
      pageUrl: body.pageUrl,
      pageTitle: body.pageTitle,
      referrer: body.referrer,
      userAgent: body.userAgent,
    }

    // Log the URL being saved
    console.log(`Shoulder Pain - Saving lead with URL: ${cleanLead.pageUrl || 'Not provided'}`)

    // 1) Save to Prisma with enhanced URL tracking
    const dbLead = await prisma.lead.create({
      data: {
        name: cleanLead.name,
        phone: cleanLead.phone || '',
        email: cleanLead.email,
        department: cleanLead.department,
        source: cleanLead.source!,
        formType: cleanLead.formType,
        pageSlug: 'shoulder',
        // NEW fields
        pageUrl: cleanLead.pageUrl,
        pageTitle: cleanLead.pageTitle,
        referrer: cleanLead.referrer,
        userAgent: cleanLead.userAgent,
      },
    })

    // 2) Send to TeleCRM
    const telecrmResponse = await sendToTeleCRM(cleanLead)

    return NextResponse.json(
      {
        success: true,
        leadId: dbLead.id,
        pageUrl: cleanLead.pageUrl, // Return URL in response
        telecrmResponse,
        timestamp: new Date().toISOString(),
      },
      { status: 201 },
    )
  } catch (error: any) {
    console.error('TeleCRM submission error (shoulder):', {
      error: error?.message || String(error),
    })
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to submit shoulder consultation to TeleCRM',
        details: error?.message || 'Unknown error',
        referenceId: `SHOULDER-ERR-${Date.now()}`,
      },
      { status: 500 },
    )
  }
}

export async function GET() {
  return NextResponse.json({
    ok: true,
    service: 'Shoulder Pain API',
    env: {
      TELECRM_API_URL: Boolean(process.env.TELECRM_API_URL),
      TELECRM_API_KEY: Boolean(process.env.TELECRM_API_KEY),
    },
    timestamp: new Date().toISOString(),
  })
}