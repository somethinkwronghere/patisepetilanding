import Image from 'next/image'
import { CalendarCheck, PawPrint, ShieldCheck, Sparkles, Store } from 'lucide-react'

const badges = [
  { icon: ShieldCheck, title: 'Güvenli', subtitle: 'Alışveriş' },
  { icon: CalendarCheck, title: 'Veteriner', subtitle: 'Randevuları' },
  { icon: Store, title: 'Petshop', subtitle: 'Siparişleri' },
  { icon: PawPrint, title: 'Kuaför', subtitle: 'Randevuları' },
]

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-primary text-primary-foreground">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.14]"
        style={{
          backgroundImage:
            'radial-gradient(circle at 12% 18%, var(--primary-foreground) 0 3px, transparent 3px), radial-gradient(circle at 78% 42%, var(--primary-foreground) 0 4px, transparent 4px), radial-gradient(circle at 40% 82%, var(--primary-foreground) 0 3px, transparent 3px)',
          backgroundSize: '260px 260px',
        }}
      />

      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-12 px-4 py-16 sm:px-6 md:py-24 lg:grid-cols-2 lg:gap-8">
        <div className="flex flex-col items-start gap-6">
          <span className="inline-flex items-center gap-2 rounded-full bg-primary-foreground/15 px-4 py-1.5 text-sm font-bold ring-1 ring-primary-foreground/25">
            <Sparkles className="size-4" aria-hidden="true" />
            Çok yakında hizmetinizde
          </span>

          <h1 className="font-display text-4xl leading-[1.05] font-extrabold tracking-tight text-balance sm:text-5xl lg:text-6xl">
            Patinin ihtiyacı <br className="hidden sm:block" />
            artık <span className="rounded-2xl bg-primary-foreground px-3 text-primary">cepte!</span>
          </h1>

          <p className="max-w-xl text-lg leading-relaxed text-primary-foreground/90 text-pretty">
            Petshop siparişi, veteriner randevusu, pet kuaför, pet oteli ve eğitim merkezi… Evcil
            dostların için aradığın her şey tek uygulamada. Şu anda geliştirme aşamasındayız ve
            lansmana çok az kaldı.
          </p>

          <div className="flex w-full flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href="#haberdar-ol"
              className="inline-flex h-12 items-center justify-center rounded-full bg-primary-foreground px-6 text-base font-bold text-primary shadow-lg shadow-black/10 transition-transform hover:-translate-y-0.5"
            >
              Lansmandan haberdar ol
            </a>
            <a
              href="#hizmetler"
              className="inline-flex h-12 items-center justify-center rounded-full border border-primary-foreground/40 px-6 text-base font-bold text-primary-foreground transition-colors hover:bg-primary-foreground/15"
            >
              Hizmetleri keşfet
            </a>
          </div>

          <dl className="mt-2 grid w-full max-w-md grid-cols-3 gap-4 border-t border-primary-foreground/25 pt-6">
            <div>
              <dt className="text-xs font-semibold tracking-wide text-primary-foreground/80 uppercase">
                Hizmet
              </dt>
              <dd className="font-display text-lg font-extrabold sm:text-2xl">5 kategori</dd>
            </div>
            <div>
              <dt className="text-xs font-semibold tracking-wide text-primary-foreground/80 uppercase">
                Lansman
              </dt>
              <dd className="font-display text-lg font-extrabold sm:text-2xl">İlk 6 ay</dd>
            </div>
            <div>
              <dt className="text-xs font-semibold tracking-wide text-primary-foreground/80 uppercase">
                Platform
              </dt>
              <dd className="font-display text-lg font-extrabold sm:text-2xl">iOS &amp; Android</dd>
            </div>
          </dl>
        </div>

        <div className="relative flex justify-center lg:justify-end">
          <div className="absolute inset-x-6 bottom-6 top-10 rounded-[3rem] bg-primary-foreground/10" />
          <Image
            src="/patim-cepte-app-mockup.jpeg"
            alt="Patim Cepte mobil uygulamasının giriş ve kayıt ekranlarını gösteren tanıtım görseli"
            width={853}
            height={1706}
            priority
            className="relative w-full max-w-sm rounded-[2.5rem] shadow-2xl shadow-black/25"
          />
        </div>
      </div>

      <div className="relative border-t border-primary-foreground/25">
        <ul className="mx-auto grid w-full max-w-6xl grid-cols-2 gap-y-8 px-4 py-8 sm:px-6 md:grid-cols-4">
          {badges.map(({ icon: Icon, title, subtitle }) => (
            <li
              key={title}
              className="flex flex-col items-center gap-2 text-center md:border-l md:border-primary-foreground/25 md:first:border-l-0"
            >
              <Icon className="size-7" aria-hidden="true" />
              <p className="text-sm leading-tight font-extrabold">
                {title}
                <span className="block font-medium text-primary-foreground/85">{subtitle}</span>
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
