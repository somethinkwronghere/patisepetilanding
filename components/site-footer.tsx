import Image from 'next/image'
import { Camera, Heart, Mail } from 'lucide-react'

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6">
        <div className="flex flex-col items-center gap-6 text-center">
          <Image
            src="/patim-cepte-logo.png"
            alt="Patim Cepte logosu"
            width={64}
            height={64}
            className="size-16 rounded-2xl shadow-sm"
          />
          <p className="font-display flex items-center gap-2 text-2xl font-extrabold tracking-tight text-balance sm:text-3xl">
            Çünkü onlar, her şeyimiz.
            <Heart className="size-6 fill-primary text-primary" aria-hidden="true" />
          </p>
          <p className="max-w-xl leading-relaxed text-muted-foreground text-pretty">
            Patim Cepte, evcil hayvan sahiplerinin tüm ihtiyaçlarını tek uygulamada buluşturan bir
            platformdur. Geliştirme aşamasındayız, çok yakında hizmetinizde.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href="mailto:bilgi@patimcepte.com"
              className="inline-flex h-11 items-center gap-2 rounded-full border border-border bg-card px-5 text-sm font-bold text-card-foreground transition-colors hover:bg-muted"
            >
              <Mail className="size-4" aria-hidden="true" />
              bilgi@patimcepte.com
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center gap-2 rounded-full border border-border bg-card px-5 text-sm font-bold text-card-foreground transition-colors hover:bg-muted"
            >
              <Camera className="size-4" aria-hidden="true" />
              Instagram
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border pt-6 sm:flex-row">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Patim Cepte. Tüm hakları saklıdır.
          </p>
          <p className="text-sm font-semibold text-muted-foreground">
            Bu sayfa geliştirme sürecinde yayınlanan tanıtım sayfasıdır.
          </p>
        </div>
      </div>
    </footer>
  )
}
