import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'
export const revalidate = 0

type KneePainLeadData = {
  name: string
  phone?: string
  email?: string
  department?: string
  source?: string
  consultation_type?: string
  pageUrl?: string      // NEW
  pageTitle?: string    // NEW
  referrer?: string     // NEW
  userAgent?: string    // NEW
}

const PHONE_RE = /^[\+]?[0-9\s\-\(\)]{10,}$/

async function sendToTeleCRM(lead: KneePainLeadData) {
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
        'Lead Request Type': lead.consultation_type || 'consultation',
        PageName: domain,
        State: '',
        Age: '',
        Area_of_Pain: lead.department || 'Knee Pain',
        Treatment_Plan: '',
        Source_Type: 'vedaa-kneepain-lp',
      },
      actions: [
        { type: 'SYSTEM_NOTE', text: `Lead Source: ${lead.source || 'vedaa-kneepain-lp'}` },
        { type: 'SYSTEM_NOTE', text: `Live URL: ${lead.pageUrl || 'Not captured'}` },
        { type: 'SYSTEM_NOTE', text: `Page Title: ${lead.pageTitle || 'Not captured'}` },
        { type: 'SYSTEM_NOTE', text: `Referrer: ${lead.referrer || 'direct'}` },
        { type: 'SYSTEM_NOTE', text: `Department/Pain Area: ${lead.department || 'Knee Pain'}` },
        { type: 'SYSTEM_NOTE', text: `Consultation Type: ${lead.consultation_type || 'consultation'}` },
        { type: 'SYSTEM_NOTE', text: 'Submitted via: consultation' },
      ],
    }

    const res = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        Authorization: `Bearer ${apiKey}`,
        'X-Client-ID': 'knee-pain-chatbot-integration',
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
    const body = (await request.json()) as Partial<KneePainLeadData>

    if (!body?.name || !body?.email) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields: name, email' },
        { status: 400 },
      )
    }

    if (body.phone && !PHONE_RE.test(body.phone.replace(/\s/g, ''))) {
      return NextResponse.json(
        { success: false, error: 'Invalid phone number format' },
        { status: 400 },
      )
    }

    const cleanLead: KneePainLeadData = {
      name: body.name.trim(),
      phone: body.phone?.trim() || '',
      email: body.email.trim(),
      department: body.department || 'Knee Pain',
      source: body.source || 'vedaa-kneepain-lp',
      consultation_type: body.consultation_type || 'consultation',
      pageUrl: body.pageUrl,
      pageTitle: body.pageTitle,
      referrer: body.referrer,
      userAgent: body.userAgent,
    }

    // Log the URL being saved
    console.log(`Knee Pain - Saving lead with URL: ${cleanLead.pageUrl || 'Not provided'}`)

    // 1) Save to Prisma with enhanced URL tracking
    const dbLead = await prisma.lead.create({
      data: {
        name: cleanLead.name,
        phone: cleanLead.phone || '',
        email: cleanLead.email,
        department: cleanLead.department,
        source: cleanLead.source!,
        formType: cleanLead.consultation_type,
        pageSlug: 'kneepain',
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
        pageUrl: cleanLead.pageUrl,
        telecrmResponse,
        timestamp: new Date().toISOString(),
        message: 'Knee consultation request submitted successfully',
      },
      { status: 201 },
    )
  } catch (error: any) {
    console.error('TeleCRM submission error for knee pain:', {
      error: error?.message || String(error),
    })
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to submit knee consultation to TeleCRM',
        details: error?.message || 'Unknown error',
        referenceId: `KNEE-ERR-${Date.now()}`,
      },
      { status: 500 },
    )
  }
}

export async function GET() {
  return NextResponse.json({
    ok: true,
    service: 'Knee Pain Chatbot API',
    env: {
      TELECRM_API_URL: Boolean(process.env.TELECRM_API_URL),
      TELECRM_API_KEY: Boolean(process.env.TELECRM_API_KEY),
    },
    timestamp: new Date().toISOString(),
  })
}