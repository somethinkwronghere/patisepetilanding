import { CircleDashed, Loader, CircleCheck } from 'lucide-react'

const phases = [
  {
    period: '1. Aşama',
    title: 'Tasarım ve altyapı',
    status: 'Tamamlandı',
    state: 'done' as const,
    items: ['Marka kimliği ve logo', 'Uygulama arayüz tasarımı', 'Teknik altyapı kurulumu'],
  },
  {
    period: '2. Aşama',
    title: 'Petshop ve veteriner',
    status: 'Geliştiriliyor',
    state: 'active' as const,
    items: ['Ürün kataloğu ve sepet', 'Veteriner randevu sistemi', 'Güvenli ödeme entegrasyonu'],
  },
  {
    period: '3. Aşama',
    title: 'Kuaför, otel ve eğitim',
    status: 'Planlandı',
    state: 'planned' as const,
    items: ['Pet kuaför randevuları', 'Pet oteli rezervasyonu', 'Eğitim merkezi programları'],
  },
  {
    period: '4. Aşama',
    title: 'Lansman',
    status: 'İlk 6 ay',
    state: 'planned' as const,
    items: ['iOS ve Android yayını', 'İşletme paneli', 'Şehir şehir yaygınlaşma'],
  },
]

const stateStyles = {
  done: {
    icon: CircleCheck,
    badge: 'bg-primary text-primary-foreground',
    ring: 'border-primary',
  },
  active: {
    icon: Loader,
    badge: 'bg-accent text-accent-foreground',
    ring: 'border-primary/50',
  },
  planned: {
    icon: CircleDashed,
    badge: 'bg-secondary text-secondary-foreground',
    ring: 'border-border',
  },
}

export function Roadmap() {
  return (
    <section id="yol-haritasi" className="scroll-mt-20 bg-secondary py-20 md:py-28">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <div className="flex max-w-2xl flex-col gap-4">
          <span className="inline-flex w-fit items-center rounded-full bg-card px-3 py-1 text-xs font-bold tracking-wide text-accent-foreground uppercase">
            Yol haritası
          </span>
          <h2 className="font-display text-3xl leading-tight font-extrabold tracking-tight text-balance sm:text-4xl">
            Neredeyiz, nereye gidiyoruz?
          </h2>
          <p className="text-lg leading-relaxed text-muted-foreground text-pretty">
            Şeffaf olmayı seviyoruz. Geliştirme sürecimizin hangi aşamasında olduğumuzu buradan
            takip edebilirsin.
          </p>
        </div>

        <ol className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {phases.map((phase) => {
            const { icon: Icon, badge, ring } = stateStyles[phase.state]
            return (
              <li
                key={phase.period}
                className={`flex flex-col gap-4 rounded-3xl border-2 bg-card p-6 shadow-sm ${ring}`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold tracking-wide text-muted-foreground uppercase">
                    {phase.period}
                  </span>
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-bold ${badge}`}
                  >
                    <Icon className="size-3.5" aria-hidden="true" />
                    {phase.status}
                  </span>
                </div>
                <h3 className="font-display text-xl leading-tight font-extrabold tracking-tight">
                  {phase.title}
                </h3>
                <ul className="flex flex-col gap-2">
                  {phase.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-sm leading-relaxed text-muted-foreground"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-1.5 size-1.5 shrink-0 rounded-full bg-primary"
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
