import Image from 'next/image'
import { Bell, CreditCard, Heart, MessagesSquare, Star, Wallet } from 'lucide-react'

const features = [
  {
    icon: Heart,
    title: 'Çoklu pati profili',
    description: 'Birden fazla dostun varsa hepsi ayrı profilde: mama tercihi, kilo takibi, notlar.',
  },
  {
    icon: Bell,
    title: 'Akıllı hatırlatmalar',
    description: 'Aşı, iç–dış parazit, tıraş ve mama bitiş tarihi için tam zamanında bildirim.',
  },
  {
    icon: Star,
    title: 'Gerçek yorumlar',
    description: 'Yalnızca hizmet alan kullanıcıların puanı sayılır. Şişirilmiş yorum yok.',
  },
  {
    icon: CreditCard,
    title: 'Güvenli ödeme',
    description: '3D Secure altyapısıyla kart bilgilerin uygulamada saklanmadan güvenle işlenir.',
  },
  {
    icon: MessagesSquare,
    title: 'İşletmeyle mesajlaşma',
    description: 'Randevu öncesi soruların için doğrudan klinik veya salonla yazışabilirsin.',
  },
  {
    icon: Wallet,
    title: 'Tek sepet, tek fatura',
    description: 'Ürün ve hizmetleri aynı sepette birleştir, tüm harcamalarını tek yerde gör.',
  },
]

export function AppPreview() {
  return (
    <section id="uygulama" className="scroll-mt-20 py-20 md:py-28">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <div className="mx-auto flex max-w-2xl flex-col items-center gap-4 text-center">
          <span className="inline-flex w-fit items-center rounded-full bg-accent px-3 py-1 text-xs font-bold tracking-wide text-accent-foreground uppercase">
            Uygulamadan bir bakış
          </span>
          <h2 className="font-display text-3xl leading-tight font-extrabold tracking-tight text-balance sm:text-4xl">
            Sade tasarım, hızlı akış, patiye özel detaylar
          </h2>
          <p className="text-lg leading-relaxed text-muted-foreground text-pretty">
            Tasarımını evcil hayvan sahiplerinin gerçek alışkanlıklarına göre kurguladık. İşte
            uygulamada seni bekleyen özelliklerden bazıları.
          </p>
        </div>

        <div className="mt-14 grid items-center gap-10 lg:grid-cols-5">
          <div className="relative lg:col-span-2">
            <div
              aria-hidden="true"
              className="absolute inset-x-4 top-8 bottom-8 rounded-[3rem] bg-accent"
            />
            <Image
              src="/patim-cepte-app-mockup.jpeg"
              alt="Patim Cepte uygulamasının giriş ekranları ve hizmet ikonlarını gösteren tanıtım görseli"
              width={853}
              height={1706}
              className="relative mx-auto w-full max-w-xs rounded-[2rem] shadow-xl"
            />
          </div>

          <ul className="grid gap-5 sm:grid-cols-2 lg:col-span-3">
            {features.map(({ icon: Icon, title, description }) => (
              <li
                key={title}
                className="flex flex-col gap-3 rounded-2xl border border-border bg-card p-5 shadow-sm"
              >
                <span className="flex size-10 items-center justify-center rounded-xl bg-accent text-accent-foreground">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <h3 className="font-display text-lg font-extrabold tracking-tight">{title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{description}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
