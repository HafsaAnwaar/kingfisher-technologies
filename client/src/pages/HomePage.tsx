import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { usePageMeta } from '../app/usePageMeta'
import { Footer } from '../components/footer/Footer'
import { Access } from '../components/home/Access'
import { CustomerVoices } from '../components/customer-voices/CustomerVoices'
import { Clips } from '../components/home/Clips'
import { DemoPlan } from '../components/home/DemoPlan'
import { DemoRequest } from '../components/home/DemoRequest'
import { Faq } from '../components/home/Faq'
import { HomeHero } from '../components/home/HomeHero'
import { Showcase } from '../components/home/Showcase'
import { SystemTabs } from '../components/home/SystemTabs'
import { ModuleStack } from '../components/modules/ModuleStack'
import { Navbar } from '../components/navbar/Navbar'
import { HOME_META } from '../content/seo'
import '../components/home/home.css'

export function HomePage() {
  const { hash, key } = useLocation()
  usePageMeta(HOME_META)

  // Supports links such as /#how-it-works and the logo link /#top.
  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView()
    else if (key !== 'default') window.scrollTo(0, 0)
  }, [hash, key])

  return (
    <>
      <a className="kf-skip" href="#content">
        Skip to content
      </a>
      <span id="top" />
      <Navbar />
      <main className="kf-home" id="content" tabIndex={-1}>
        <HomeHero />
        <SystemTabs />
        <Clips />
        <ModuleStack />
        <Showcase />
        <CustomerVoices />
        <Access />
        <DemoPlan />
        <Faq />
        <DemoRequest />
      </main>
      <Footer />
    </>
  )
}
