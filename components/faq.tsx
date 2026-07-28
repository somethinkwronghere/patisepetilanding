import { Plus } from 'lucide-react'

const faqs = [
  {
    question: 'Patim Cepte ne zaman yayına giriyor?',
    answer:
      'Uygulama şu anda geliştirme aşamasında. İlk 6 aylık planımız kapsamında petshop siparişi ve veteriner randevusu modülleriyle açılış yapacak, ardından kuaför, otel ve eğitim modülleri devreye girecek.',
  },
  {
    question: 'Hangi platformlarda kullanabileceğim?',
    answer:
      'Lansmanda iOS ve Android uygulamaları aynı anda yayınlanacak. Web üzerinden de temel randevu ve sipariş işlemlerini yapabileceksin.',
  },
  {
    question: 'Uygulamayı kullanmak ücretli mi?',
    answer:
      'Uygulamayı indirmek ve hesap oluşturmak ücretsiz. Yalnızca aldığın ürün ve hizmetlerin bedelini ödersin; gizli abonelik ücreti yoktur.',
  },
  {
    question: 'İşletmemi Patim Cepte’ye nasıl eklerim?',
    answer:
      'Petshop, klinik, kuaför salonu, pet oteli ya da eğitim merkezi işletiyorsan iş ortağı başvurusu yapabilirsin. Aşağıdaki iletişim adresinden bize yazman yeterli.',
  },
  {
    question: 'Birden fazla evcil hayvanım için kullanabilir miyim?',
    answer:
      'Evet. Tek hesap altında istediğin kadar pati profili oluşturabilir, her biri için ayrı aşı takvimi, randevu geçmişi ve mama tercihi tutabilirsin.',
  },
]

export function Faq() {
  return (
    <section id="sss" className="scroll-mt-20 bg-secondary py-20 md:py-28">
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-3">
        <div className="flex flex-col gap-4">
          <span className="inline-flex w-fit items-center rounded-full bg-card px-3 py-1 text-xs font-bold tracking-wide text-accent-foreground uppercase">
            S.S.S.
          </span>
          <h2 className="font-display text-3xl leading-tight font-extrabold tracking-tight text-balance sm:text-4xl">
            Sık sorulan sorular
          </h2>
          <p className="leading-relaxed text-muted-foreground text-pretty">
            Aradığın cevabı bulamadıysan bize yazabilirsin; genellikle aynı gün içinde dönüş
            yapıyoruz.
          </p>
        </div>

        <div className="flex flex-col gap-3 lg:col-span-2">
          {faqs.map((faq) => (
            <details
              key={faq.question}
              className="group rounded-2xl border border-border bg-card p-5 shadow-sm"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-lg font-extrabold tracking-tight">
                {faq.question}
                <Plus
                  aria-hidden="true"
                  className="size-5 shrink-0 text-primary transition-transform group-open:rotate-45"
                />
              </summary>
              <p className="mt-3 leading-relaxed text-muted-foreground text-pretty">{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
