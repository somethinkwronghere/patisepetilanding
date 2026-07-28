import { AppPreview } from '@/components/app-preview'
import { Faq } from '@/components/faq'
import { Hero } from '@/components/hero'
import { HowItWorks } from '@/components/how-it-works'
import { NotifyCta } from '@/components/notify-cta'
import { Roadmap } from '@/components/roadmap'
import { Services } from '@/components/services'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'

export default function HomePage() {
  return (
    <div className="min-h-dvh bg-background">
      <SiteHeader />
      <main>
        <Hero />
        <Services />
        <HowItWorks />
        <AppPreview />
        <Roadmap />
        <Faq />
        <NotifyCta />
      </main>
      <SiteFooter />
    </div>
  )
}
