import Image from 'next/image'

const navLinks = [
  { href: '#hizmetler', label: 'Hizmetler' },
  { href: '#nasil-calisir', label: 'Nasıl Çalışır?' },
  { href: '#uygulama', label: 'Uygulama' },
  { href: '#yol-haritasi', label: 'Yol Haritası' },
  { href: '#sss', label: 'S.S.S.' },
]

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <a href="#" className="flex items-center gap-2.5" aria-label="Patim Cepte ana sayfa">
          <Image
            src="/patim-cepte-logo.png"
            alt="Patim Cepte logosu"
            width={40}
            height={40}
            className="size-10 rounded-xl shadow-sm"
            priority
          />
          <span className="font-display text-xl leading-none font-extrabold tracking-tight">
            Patim<span className="text-primary">Cepte</span>
          </span>
        </a>

        <nav aria-label="Ana menü" className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-full px-3 py-2 text-sm font-semibold text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <span className="hidden items-center gap-2 rounded-full bg-accent px-3 py-1.5 text-xs font-bold text-accent-foreground sm:inline-flex">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary opacity-70" />
              <span className="relative inline-flex size-2 rounded-full bg-primary" />
            </span>
            Geliştirme aşamasında
          </span>
          <a
            href="#haberdar-ol"
            className="inline-flex h-10 items-center justify-center rounded-full bg-primary px-4 text-sm font-bold text-primary-foreground shadow-sm transition-colors hover:bg-primary/90"
          >
            Haberdar ol
          </a>
        </div>
      </div>
    </header>
  )
}
