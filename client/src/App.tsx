import { lazy, Suspense } from 'react'
import { Route, Routes } from 'react-router-dom'
import { RestoreTheme } from './app/RestoreTheme'
import { ThemeProvider } from './app/ThemeProvider'
import { HomePage } from './pages/HomePage'

// The homepage loads first. Every other page is a separate file.
const MarketingLayout = lazy(() => import('./layouts/MarketingLayout').then((m) => ({ default: m.MarketingLayout })))
const AboutPage = lazy(() => import('./pages/about/AboutPage').then((m) => ({ default: m.AboutPage })))
const CareersPage = lazy(() => import('./pages/careers/CareersPage').then((m) => ({ default: m.CareersPage })))
const ContactPage = lazy(() => import('./pages/contact/ContactPage').then((m) => ({ default: m.ContactPage })))
const CustomersPage = lazy(() => import('./pages/customers/CustomersPage').then((m) => ({ default: m.CustomersPage })))
const FeaturePage = lazy(() => import('./pages/features/FeaturePage').then((m) => ({ default: m.FeaturePage })))
const FeaturesHubPage = lazy(() => import('./pages/features/FeaturesHubPage').then((m) => ({ default: m.FeaturesHubPage })))
const LegalPage = lazy(() => import('./pages/legal/LegalPage').then((m) => ({ default: m.LegalPage })))
const NotFoundPage = lazy(() => import('./pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage })))
const ModulePage = lazy(() => import('./pages/platform/ModulePage').then((m) => ({ default: m.ModulePage })))
const PlatformHubPage = lazy(() => import('./pages/platform/PlatformHubPage').then((m) => ({ default: m.PlatformHubPage })))
const CustomerPortalPage = lazy(() => import('./pages/portals/CustomerPortalPage').then((m) => ({ default: m.CustomerPortalPage })))
const PortalsHubPage = lazy(() => import('./pages/portals/PortalsHubPage').then((m) => ({ default: m.PortalsHubPage })))
const VendorPortalPage = lazy(() => import('./pages/portals/VendorPortalPage').then((m) => ({ default: m.VendorPortalPage })))
const PricingPage = lazy(() => import('./pages/pricing/PricingPage').then((m) => ({ default: m.PricingPage })))
const FaqPage = lazy(() => import('./pages/resources/FaqPage').then((m) => ({ default: m.FaqPage })))
const GuidesPage = lazy(() => import('./pages/resources/GuidesPage').then((m) => ({ default: m.GuidesPage })))
const InsightsPage = lazy(() => import('./pages/resources/InsightsPage').then((m) => ({ default: m.InsightsPage })))
const ProductUpdatesPage = lazy(() => import('./pages/resources/ProductUpdatesPage').then((m) => ({ default: m.ProductUpdatesPage })))
const ResourcesHubPage = lazy(() => import('./pages/resources/ResourcesHubPage').then((m) => ({ default: m.ResourcesHubPage })))
const SecurityPage = lazy(() => import('./pages/security/SecurityPage').then((m) => ({ default: m.SecurityPage })))
const SolutionPage = lazy(() => import('./pages/solutions/SolutionPage').then((m) => ({ default: m.SolutionPage })))
const SolutionsHubPage = lazy(() => import('./pages/solutions/SolutionsHubPage').then((m) => ({ default: m.SolutionsHubPage })))

/** The router is supplied by main.tsx (browser) or entry-server.tsx (build). */
export default function App({ prerendered }: { prerendered: boolean }) {
  return (
    <ThemeProvider prerendered={prerendered}>
      <Suspense fallback={null}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route element={<MarketingLayout />}>
            <Route path="/platform" element={<PlatformHubPage />} />
            <Route path="/platform/:slug" element={<ModulePage />} />
            <Route path="/features" element={<FeaturesHubPage />} />
            <Route path="/features/:slug" element={<FeaturePage />} />
            <Route path="/solutions" element={<SolutionsHubPage />} />
            <Route path="/solutions/:slug" element={<SolutionPage />} />
            <Route path="/portals" element={<PortalsHubPage />} />
            <Route path="/portals/customer" element={<CustomerPortalPage />} />
            <Route path="/portals/vendor" element={<VendorPortalPage />} />
            <Route path="/security" element={<SecurityPage />} />
            <Route path="/customers" element={<CustomersPage />} />
            <Route path="/pricing" element={<PricingPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/careers" element={<CareersPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/resources" element={<ResourcesHubPage />} />
            <Route path="/resources/faq" element={<FaqPage />} />
            <Route path="/resources/guides" element={<GuidesPage />} />
            <Route path="/resources/insights" element={<InsightsPage />} />
            <Route path="/resources/product-updates" element={<ProductUpdatesPage />} />
            <Route path="/legal/:slug" element={<LegalPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
        <RestoreTheme />
      </Suspense>
    </ThemeProvider>
  )
}
