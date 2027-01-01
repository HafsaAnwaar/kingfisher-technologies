import { Outlet } from 'react-router-dom'
import { Footer } from '../components/footer/Footer'
import { Navbar } from '../components/navbar/Navbar'
import '../components/home/home.css'
import '../components/page/page.css'

export function MarketingLayout() {
  return (
    <>
      <a className="kf-skip" href="#content">
        Skip to content
      </a>
      <Navbar />
      <main className="kf-home kp-main" id="content" tabIndex={-1}>
        <Outlet />
      </main>
      <Footer />
    </>
  )
}
