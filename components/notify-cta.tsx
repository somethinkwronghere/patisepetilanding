'use client'

import { useEffect, useState } from 'react'
import { CheckCircle2, Mail, PawPrint, Send, X } from 'lucide-react'

type FormStatus = 'idle' | 'submitting' | 'success' | 'error'

export function NotifyCta() {
  const [email, setEmail] = useState('')
  const [consent, setConsent] = useState(false)
  const [status, setStatus] = useState<FormStatus>('idle')
  const [errorMessage, setErrorMessage] = useState('')

  useEffect(() => {
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setStatus((currentStatus) => (currentStatus === 'success' ? 'idle' : currentStatus))
      }
    }

    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [])

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (status === 'submitting') return

    setStatus('submitting')
    setErrorMessage('')

    const formData = new FormData(event.currentTarget)

    try {
      const response = await fetch('/api/waitlist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email,
          consent,
          website: formData.get('website'),
        }),
      })
      const result: { message?: string } = await response.json()

      if (!response.ok) {
        throw new Error(result.message || 'Kaydın şu an tamamlanamadı. Lütfen tekrar dene.')
      }

      setEmail('')
      setConsent(false)
      setStatus('success')
    } catch (error) {
      setErrorMessage(
        error instanceof Error ? error.message : 'Kaydın şu an tamamlanamadı. Lütfen tekrar dene.',
      )
      setStatus('error')
    }
  }

  function closeSuccessDialog() {
    setStatus('idle')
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
            <div className="space-y-3">
              <p className="font-display text-sm font-extrabold tracking-[0.18em] text-primary-foreground/75 uppercase">
                Patim Cepte waitlist
              </p>
              <h2 className="font-display text-3xl leading-tight font-extrabold tracking-tight text-balance sm:text-4xl">
                Lansmanda ilk sen haberdar ol
              </h2>
              <p className="text-lg leading-relaxed text-primary-foreground/90 text-pretty">
                E-posta adresini bırak; Patim Cepte&apos;deki gelişmeleri, erken erişim fırsatlarını
                ve uygulama yayına girdiğindeki haberi ilk sen al.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="w-full max-w-lg space-y-4">
              <div className="flex flex-col gap-3 sm:flex-row">
                <label htmlFor="notify-email" className="sr-only">
                  E-posta adresin
                </label>
                <div className="relative flex-1">
                  <Mail
                    aria-hidden="true"
                    className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-muted-foreground"
                  />
                  <input
                    id="notify-email"
                    type="email"
                    autoComplete="email"
                    required
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    placeholder="ornek@eposta.com"
                    className="h-12 w-full rounded-full bg-card pl-12 pr-4 text-base text-card-foreground placeholder:text-muted-foreground focus:outline-none focus-visible:ring-3 focus-visible:ring-primary-foreground/60"
                  />
                </div>
                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="inline-flex h-12 min-w-35 items-center justify-center gap-2 rounded-full bg-primary-foreground px-6 text-base font-bold text-primary transition-transform hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:translate-y-0"
                >
                  <Send className="size-4" aria-hidden="true" />
                  {status === 'submitting' ? 'Kaydediliyor…' : 'Listeye katıl'}
                </button>
              </div>

              <div className="flex items-start gap-3 px-1 text-left">
                <input
                  id="notify-consent"
                  type="checkbox"
                  required
                  checked={consent}
                  onChange={(event) => setConsent(event.target.checked)}
                  className="mt-1 size-4 shrink-0 cursor-pointer accent-primary-foreground"
                />
                <label htmlFor="notify-consent" className="cursor-pointer text-sm leading-relaxed text-primary-foreground/85">
                  Lansman ve ürün gelişmeleriyle ilgili e-postalar almak istiyorum. Dilediğin zaman
                  abonelikten çıkabilirsin.
                </label>
              </div>

              <input
                tabIndex={-1}
                autoComplete="off"
                name="website"
                aria-hidden="true"
                className="absolute h-px w-px overflow-hidden opacity-0"
              />

              {status === 'error' && (
                <p role="alert" className="rounded-2xl bg-primary-foreground/15 px-4 py-3 text-sm font-semibold text-primary-foreground">
                  {errorMessage}
                </p>
              )}
            </form>

            <p className="text-sm text-primary-foreground/75">
              E-posta adresin yalnızca Patim Cepte&apos;deki gelişmeleri paylaşmak için işlenir.
              Dilediğin zaman abonelikten çıkabilirsin.
            </p>
          </div>
        </div>
      </div>

      {status === 'success' && (
        <div
          className="fixed inset-0 z-100 flex items-center justify-center bg-black/45 px-4 py-6 backdrop-blur-sm"
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) closeSuccessDialog()
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="waitlist-success-title"
            className="relative w-full max-w-md rounded-[2rem] bg-card p-7 text-center text-card-foreground shadow-2xl sm:p-9"
          >
            <button
              type="button"
              onClick={closeSuccessDialog}
              className="absolute right-4 top-4 inline-flex size-10 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus:outline-none focus-visible:ring-3 focus-visible:ring-primary/40"
              aria-label="Kapat"
            >
              <X className="size-5" aria-hidden="true" />
            </button>
            <div className="mx-auto flex size-16 items-center justify-center rounded-3xl bg-accent text-primary">
              <CheckCircle2 className="size-9" aria-hidden="true" />
            </div>
            <h3 id="waitlist-success-title" className="font-display mt-5 text-3xl font-extrabold tracking-tight">
              Aramıza hoş geldin!
            </h3>
            <p className="mt-3 leading-relaxed text-muted-foreground">
              Kaydın tamamlandı. Patim Cepte&apos;deki gelişmeleri, erken erişim fırsatlarını ve
              lansman haberini e-posta adresine göndereceğiz.
            </p>
            <button
              type="button"
              onClick={closeSuccessDialog}
              className="mt-7 inline-flex h-11 w-full items-center justify-center rounded-full bg-primary px-5 font-bold text-primary-foreground transition-colors hover:bg-primary/90"
            >
              Harika, bekliyorum
            </button>
          </div>
        </div>
      )}
    </section>
  )
}
