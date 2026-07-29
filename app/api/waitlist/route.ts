import { NextRequest, NextResponse } from 'next/server'

export const runtime = 'nodejs'

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

type WaitlistRequest = {
  email?: unknown
  consent?: unknown
  website?: unknown
}

type ResendError = {
  message?: string
  name?: string
}

function isDuplicateContact(status: number, body: ResendError) {
  const message = `${body.name ?? ''} ${body.message ?? ''}`.toLowerCase()
  return status === 409 || message.includes('already exists') || message.includes('duplicate')
}

export async function POST(request: NextRequest) {
  const origin = request.headers.get('origin')
  const host = request.headers.get('host')

  if (origin && host) {
    try {
      if (new URL(origin).host !== host) {
        return NextResponse.json({ message: 'Geçersiz istek.' }, { status: 403 })
      }
    } catch {
      return NextResponse.json({ message: 'Geçersiz istek.' }, { status: 403 })
    }
  }

  let body: WaitlistRequest

  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ message: 'Geçerli bir istek gönderilemedi.' }, { status: 400 })
  }

  // Gizli alan botlar içindir. Başarılı yanıt dönmek, botun tekrar denemesini azaltır.
  if (typeof body.website === 'string' && body.website.trim()) {
    return NextResponse.json({ ok: true })
  }

  const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : ''

  if (!emailPattern.test(email) || email.length > 254) {
    return NextResponse.json({ message: 'Lütfen geçerli bir e-posta adresi yaz.' }, { status: 400 })
  }

  if (body.consent !== true) {
    return NextResponse.json(
      { message: 'Listeye katılmak için e-posta bilgilendirme onayı gerekli.' },
      { status: 400 },
    )
  }

  const apiKey = process.env.RESEND_API_KEY

  if (!apiKey) {
    console.error('RESEND_API_KEY is not configured.')
    return NextResponse.json(
      { message: 'Kayıt servisi henüz yapılandırılmadı. Lütfen biraz sonra tekrar dene.' },
      { status: 503 },
    )
  }

  try {
    const resendResponse = await fetch('https://api.resend.com/contacts', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email,
        unsubscribed: false,
      }),
      cache: 'no-store',
    })

    if (resendResponse.ok) {
      return NextResponse.json({ ok: true })
    }

    const resendBody: ResendError = await resendResponse.json().catch(() => ({}))

    if (isDuplicateContact(resendResponse.status, resendBody)) {
      return NextResponse.json({ ok: true, alreadyRegistered: true })
    }

    console.error('Resend contact creation failed.', resendResponse.status, resendBody.name)
    return NextResponse.json(
      { message: 'Kaydın şu an tamamlanamadı. Lütfen tekrar dene.' },
      { status: 502 },
    )
  } catch {
    return NextResponse.json(
      { message: 'Kayıt servisine şu an ulaşılamıyor. Lütfen tekrar dene.' },
      { status: 502 },
    )
  }
}
