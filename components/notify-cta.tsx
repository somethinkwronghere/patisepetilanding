'use client'

import { useState } from 'react'
import { Mail, PawPrint, Send } from 'lucide-react'

const CONTACT_EMAIL = 'bilgi@patimcepte.com'

export function NotifyCta() {
  const [email, setEmail] = useState('')

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!email) return
    const subject = encodeURIComponent('Patim Cepte lansman bildirimi')
    const body = encodeURIComponent(
      `Merhaba,\n\nPatim Cepte yayına girdiğinde bana haber verin.\n\nE-posta: ${email}\n`,
    )
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`
  }

  return (
    <section id="haberdar-ol" className="scroll-mt-20 py-20 md:py-28">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <div className="relative overflow-hidden rounded-[2.5rem] bg-primary px-6 py-14 text-primary-foreground sm:px-12">
          <PawPrint
            aria-hidden="true"
            className="absolute -right-6 -top-6 size-40 rotate-12 text-primary-foreground/10"
          />
          <PawPrint
            aria-hidden="true"
            className="absolute -bottom-10 left-10 size-32 -rotate-12 text-primary-foreground/10"
          />

          <div className="relative mx-auto flex max-w-2xl flex-col items-center gap-6 text-center">
            <h2 className="font-display text-3xl leading-tight font-extrabold tracking-tight text-balance sm:text-4xl">
              Lansmanda ilk sen haberdar ol
            </h2>
            <p className="text-lg leading-relaxed text-primary-foreground/90 text-pretty">
              E-posta adresini bırak, uygulama yayına girdiğinde ilk davetiyelerden birini sana
              gönderelim. İşletme sahibiysen iş ortağı olarak da katılabilirsin.
            </p>

            <form
              onSubmit={handleSubmit}
              className="flex w-full max-w-lg flex-col gap-3 sm:flex-row"
            >
              <label htmlFor="notify-email" className="sr-only">
                E-posta adresiniz
              </label>
              <div className="relative flex-1">
                <Mail
                  aria-hidden="true"
                  className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-muted-foreground"
                />
                <input
                  id="notify-email"
                  type="email"
                  required
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="ornek@eposta.com"
                  className="h-12 w-full rounded-full bg-card pl-12 pr-4 text-base text-card-foreground placeholder:text-muted-foreground focus:outline-none focus-visible:ring-3 focus-visible:ring-primary-foreground/60"
                />
              </div>
              <button
                type="submit"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-primary-foreground px-6 text-base font-bold text-primary transition-transform hover:-translate-y-0.5"
              >
                <Send className="size-4" aria-hidden="true" />
                Haber ver
              </button>
            </form>

            <p className="text-sm text-primary-foreground/80">
              Formu gönderdiğinde e-posta uygulaman açılır ve talebin{' '}
              <span className="font-bold">{CONTACT_EMAIL}</span> adresine iletilir. Adresini asla
              üçüncü taraflarla paylaşmayız.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
