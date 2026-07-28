import Image from 'next/image'
import { CalendarHeart, GraduationCap, Hotel, Scissors, ShoppingBag } from 'lucide-react'

const services = [
  {
    icon: ShoppingBag,
    title: 'Petshop Siparişi',
    description:
      'Mama, kum, oyuncak ve bakım ürünlerini karşılaştır, sepete ekle, kapına gelsin. Favori ürünlerin için tekrar sipariş tek dokunuş.',
    image: '/service-petshop.png',
    imageAlt: 'Mama kabı, oyuncak ve bakım ürünlerinden oluşan petshop ürünleri',
    tag: 'Alışveriş',
    span: 'lg:col-span-2',
  },
  {
    icon: CalendarHeart,
    title: 'Veteriner Randevusu',
    description:
      'Yakınındaki klinikleri gör, uygun saati seç, aşı ve kontrol tarihlerini kaçırma. Tüm sağlık geçmişi patinin profilinde.',
    image: '/service-vet.png',
    imageAlt: 'Küçük bir köpeği muayene eden veteriner hekim',
    tag: 'Sağlık',
    span: '',
  },
  {
    icon: Scissors,
    title: 'Pet Kuaför Randevusu',
    description:
      'Tıraş, banyo ve tırnak bakımı için salon seç, saat ayırt, öncesi–sonrası fotoğraflarını gör.',
    image: '/service-grooming.png',
    imageAlt: 'Kuaförde taranan küçük beyaz köpek',
    tag: 'Bakım',
    span: '',
  },
  {
    icon: Hotel,
    title: 'Pet Oteli Rezervasyonu',
    description:
      'Tatilde ya da yoğun günlerinde patin güvende. Müsait tarihleri gör, konaklama tipini seç, rezervasyonu anında oluştur.',
    image: '/service-hotel.png',
    imageAlt: 'Rahat yataklarda dinlenen kedi ve köpek ile pet oteli odası',
    tag: 'Konaklama',
    span: 'lg:col-span-2',
  },
  {
    icon: GraduationCap,
    title: 'Eğitim Merkezi Randevusu',
    description:
      'Temel itaat, sosyalleşme ve davranış eğitimi için uzman eğitmenlerle program oluştur, gelişimi adım adım takip et.',
    image: '/service-training.png',
    imageAlt: 'Çimlerde köpeğine eğitim veren eğitmen',
    tag: 'Eğitim',
    span: 'lg:col-span-3',
  },
]

export function Services() {
  return (
    <section id="hizmetler" className="scroll-mt-20 py-20 md:py-28">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <div className="flex max-w-2xl flex-col gap-4">
          <span className="inline-flex w-fit items-center rounded-full bg-accent px-3 py-1 text-xs font-bold tracking-wide text-accent-foreground uppercase">
            Hizmetlerimiz
          </span>
          <h2 className="font-display text-3xl leading-tight font-extrabold tracking-tight text-balance sm:text-4xl">
            Evcil dostunun tüm ihtiyacı, tek uygulamada
          </h2>
          <p className="text-lg leading-relaxed text-muted-foreground text-pretty">
            Patim Cepte, evcil hayvan sahiplerinin günlük tüm ihtiyaçlarını tek çatı altında
            toplar. İlk 6 ay içinde aşağıdaki 5 hizmeti tam kapasite ile açıyoruz.
          </p>
        </div>

        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map(({ icon: Icon, title, description, image, imageAlt, tag, span }) => (
            <li
              key={title}
              className={`group flex flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-sm transition-shadow hover:shadow-lg ${span}`}
            >
              <div className="relative h-48 overflow-hidden sm:h-52">
                <Image
                  src={image}
                  alt={imageAlt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute left-4 top-4 rounded-full bg-card/90 px-3 py-1 text-xs font-bold text-card-foreground backdrop-blur">
                  {tag}
                </span>
              </div>
              <div className="flex flex-1 flex-col gap-3 p-6">
                <div className="flex items-center gap-3">
                  <span className="flex size-10 items-center justify-center rounded-xl bg-accent text-accent-foreground">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <h3 className="font-display text-xl font-extrabold tracking-tight">{title}</h3>
                </div>
                <p className="leading-relaxed text-muted-foreground">{description}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
