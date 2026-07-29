import Image from 'next/image'
import { BellRing, MapPin, UserPlus } from 'lucide-react'

const steps = [
  {
    icon: UserPlus,
    step: '01',
    title: 'Profilini oluştur',
    description:
      'Kendin ve patin için profil aç. Tür, yaş, aşı takvimi ve alerji bilgilerini bir kez gir, hep kullan.',
  },
  {
    icon: MapPin,
    step: '02',
    title: 'İhtiyacını seç',
    description:
      'Petshop, veteriner, kuaför, otel ya da eğitim… Konumuna en yakın, en yüksek puanlı işletmeleri karşılaştır.',
  },
  {
    icon: BellRing,
    step: '03',
    title: 'Onayla ve takip et',
    description:
      'Randevunu ya da siparişini anında onayla. Hatırlatma bildirimleriyle hiçbir tarihi kaçırma.',
  },
]

export function HowItWorks() {
  return (
    <section id="nasil-calisir" className="scroll-mt-20 bg-secondary py-20 md:py-28">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2">
        <div className="relative overflow-hidden rounded-[2.5rem] border border-border bg-card shadow-sm">
          <Image
            src="/hero-dog-cat.png"
            alt="Yan yana oturan mutlu bir golden retriever ve turuncu kedi yavrusu"
            width={1024}
            height={1024}
            className="h-full w-full object-cover"
          />
        </div>

        <div className="flex flex-col gap-8">
          <div className="flex flex-col gap-4">
            <span className="inline-flex w-fit items-center rounded-full bg-card px-3 py-1 text-xs font-bold tracking-wide text-accent-foreground uppercase">
              Nasıl çalışır?
            </span>
            <h2 className="font-display text-3xl leading-tight font-extrabold tracking-tight text-balance sm:text-4xl">
              Üç adımda patinin tüm işi tamam
            </h2>
            <p className="text-lg leading-relaxed text-muted-foreground text-pretty">
              Karmaşık aramalar, telefon trafiği ve unutulan randevular yok. Patim Cepte her şeyi
              tek akışta topluyor.
            </p>
          </div>

          <ol className="flex flex-col gap-4">
            {steps.map(({ icon: Icon, step, title, description }) => (
              <li
                key={step}
                className="flex gap-4 rounded-2xl border border-border bg-card p-5 shadow-sm"
              >
                <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <div className="flex flex-col gap-1">
                  <p className="font-display text-lg font-extrabold tracking-tight">
                    <span className="mr-2 text-primary">{step}</span>
                    {title}
                  </p>
                  <p className="leading-relaxed text-muted-foreground">{description}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
