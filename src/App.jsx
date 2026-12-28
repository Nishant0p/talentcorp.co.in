import { Suspense, lazy, useEffect, useState } from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUp } from 'lucide-react'
import './App.css'
import GlobalTextureOverlay from './components/GlobalTextureOverlay'
import ChatBot from './components/ChatBot'
import Navbar from './components/Navbar'
import AchimentPage from './pages/achiment'
const HomePage = lazy(() => import('./pages/HomePage'))
const JobDetailPage = lazy(() => import('./pages/JobDetailPage'))
const ContactUs = lazy(() => import('./pages/contactus'))
const NewsEventsPage = lazy(() => import('./pages/NewsEventsPage'))
const NatsLandingPage = lazy(() => import('./pages/nats'))
const NapsPage = lazy(() => import('./pages/naps'))
const BvocPage = lazy(() => import('./pages/bvoc'))
const DvocPage = lazy(() => import('./pages/dvoc'))
const MvocPage = lazy(() => import('./pages/mvoc'))
const FlexiItiPage = lazy(() => import('./pages/FLEXI'))
const SkilledPage = lazy(() => import('./pages/skilled'))
const AboutPage = lazy(() => import('./pages/about'))
const HousekeepingPage = lazy(() => import('./pages/housekeeping'))
const ManpowerPage = lazy(() => import('./pages/manpower'))
const PayrollPage = lazy(() => import('./pages/payroll'))
const ContractPage = lazy(() => import('./pages/contract'))
const B2BPage = lazy(() => import('./pages/b2b'))
const ClientPage = lazy(() => import('./pages/client'))
const CompliancePage = lazy(() => import('./pages/Compliance'))
const SecurityPage = lazy(() => import('./pages/security'))
const MapsPage = lazy(() => import('./pages/MAPS'))
const AedpPage = lazy(() => import('./pages/AEDP'))
const JobsPage = lazy(() => import('./pages/jobs'))
const LabourPage = lazy(() => import('./pages/Labour'))
const NewsDetailPage = lazy(() => import('./pages/news/NewsDetailPage'))
const AllNewsPage = lazy(() => import('./pages/news/AllNewsPage'))
const AllEventsPage = lazy(() => import('./pages/events/AllEventsPage'))
const ArticlePage = lazy(() => import('./pages/ArticlePage'))
const TermsPage = lazy(() => import('./pages/terms'))
const PrivacyPolicyPage = lazy(() => import('./pages/privacy'))
const YatraPage = lazy(() => import('./pages/yatra'))
const YatraGalleryPage = lazy(() => import('./pages/yatraGallery'))
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'))
const BlogList = lazy(() => import('./pages/blog/BlogList'))
const BlogPost = lazy(() => import('./pages/blog/BlogPost'))
const LeaderProfilePage = lazy(() => import('./pages/LeaderProfilePage'))
const CalendarPage = lazy(() => import('./pages/CalendarPage'))
const BirthdayCardPage = lazy(() => import('./pages/BirthdayCardPage'))
const Utsav2026Page = lazy(() => import('./pages/Utsav2026Page'))


const PRELOADER_DURATION_MS = 2800

function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
  }, [pathname])

  return null
}

function ScrollToTopButton() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    let hideTimer = null
    let ticking = false

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          if (window.scrollY > 100) {
            setIsVisible(true)
          }
          // Reset the 2-second hide timer
          clearTimeout(hideTimer)
          hideTimer = setTimeout(() => {
            setIsVisible(false)
          }, 2000)
          ticking = false
        })
        ticking = true
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      clearTimeout(hideTimer)
    }
  }, [])

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    })
  }

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.button
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.5 }}
          onClick={scrollToTop}
          className="fixed bottom-8 left-6 z-[100] p-4 rounded-full bg-blue-600 text-white shadow-xl shadow-blue-500/30 hover:bg-blue-700 transition-all hover:scale-110 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
          aria-label="Scroll to top"
        >
          <ArrowUp className="w-6 h-6" />
        </motion.button>
      )}
    </AnimatePresence>
  )
}

function PageLoader({ showLogo = false }) {
  return (
    <div className="page-transition-overlay" role="status" aria-label="Loading page">
      <div className="preloader-layer preloader-layer--orange route-preloader-layer--orange" aria-hidden="true" />
      <div className="preloader-layer preloader-layer--blue route-preloader-layer--blue" aria-hidden="true" />
      <div className="preloader-layer preloader-layer--white route-preloader-layer--white" aria-hidden="true">
        {showLogo ? (
          <img
            src="/TSPL Logo preloader.png"
            alt="TSPL logo"
            className="preloader-logo route-preloader-logo"
          />
        ) : null}
      </div>
    </div>
  )
}

function AnimatedRoutes({ isLoading }) {
  const location = useLocation()

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        transition={{ duration: 0.4, ease: 'easeInOut' }}
      >
        <Routes location={location}>
          <Route key="home" path="/" element={<HomePage animateWords={!isLoading} />} />
          <Route key="job-detail" path="/job/:jobId" element={<JobDetailPage />} />
          <Route key="nats" path="/nats" element={<NatsLandingPage />} />
          <Route key="naps" path="/naps" element={<NapsPage />} />
          <Route key="bvoc" path="/bvoc" element={<BvocPage />} />
          <Route key="dvoc" path="/dvoc" element={<DvocPage />} />
          <Route key="mvoc" path="/mvoc" element={<MvocPage />} />
          <Route key="flexi" path="/services/flexi-iti" element={<FlexiItiPage />} />
          <Route key="flexi-legacy" path="/flexi-iti" element={<FlexiItiPage />} />
          <Route key="skilled" path="/skilled" element={<SkilledPage />} />
          <Route key="housekeeping" path="/housekeeping" element={<HousekeepingPage />} />
          <Route key="manpower" path="/manpower" element={<ManpowerPage />} />
          <Route key="payroll" path="/payroll" element={<PayrollPage />} />
          <Route key="contract" path="/contract" element={<ContractPage />} />
          <Route key="b2b" path="/b2b" element={<B2BPage />} />
          <Route key="security" path="/security" element={<SecurityPage />} />
          <Route key="labour-staffing" path="/labour-staffing" element={<LabourPage />} />
          <Route key="labour" path="/labour" element={<LabourPage />} />
          <Route key="maps" path="/maps" element={<MapsPage />} />
          <Route key="aedp" path="/aedp" element={<AedpPage />} />
          <Route key="client" path="/client" element={<ClientPage />} />
          <Route key="compliance" path="/compliance" element={<CompliancePage />} />
          <Route key="achievements" path="/achievements" element={<AchimentPage />} />
          <Route key="achiment" path="/achiment" element={<AchimentPage />} />
          <Route key="about" path="/about" element={<AboutPage />} />
          <Route key="jobs" path="/jobs" element={<JobsPage />} />
          <Route key="news-events" path="/news-events" element={<NewsEventsPage />} />
          <Route key="calendar" path="/calendar" element={<CalendarPage />} />
          {/* <Route key="birthday-card" path="/birthday-card" element={<BirthdayCardPage />} /> */}
          <Route key="all-news" path="/all-news" element={<AllNewsPage />} />
          <Route key="all-events" path="/all-events" element={<AllEventsPage />} />
          <Route key="news-detail" path="/news-events/:newsId" element={<NewsDetailPage />} />

          <Route key="yatra-gallery" path="/rojgaar-yatra/gallery/:slug" element={<YatraGalleryPage />} />
          <Route key="yatra" path="/rojgaar-yatra" element={<YatraPage />} />
          <Route key="yatra-gallery-legacy" path="/yatra/gallery/:slug" element={<YatraGalleryPage />} />
          <Route key="yatra-legacy" path="/yatra" element={<YatraPage />} />
          <Route key="utsav-2026" path="/utsav-2026" element={<Utsav2026Page />} />
          <Route key="medhavi-article" path="/news-events/medhavi-flexi-iti" element={<ArticlePage />} />
          <Route key="terms-and-conditions" path="/terms-and-conditions" element={<TermsPage />} />
          <Route key="terms" path="/terms" element={<TermsPage />} />
          <Route key="privacy" path="/privacy-policy" element={<PrivacyPolicyPage />} />
          <Route key="contact" path="/contact" element={<ContactUs />} />
          <Route key="contact-us" path="/contact-us" element={<ContactUs />} />
          {/* <Route key="blog" path="/blog" element={<BlogList />} /> */}
          {/* <Route key="blog-post" path="/blog/:slug" element={<BlogPost />} /> */}
          <Route key="leader-profile" path="/leader/:slug" element={<LeaderProfilePage />} />
          <Route key="notfound" path="*" element={<NotFoundPage />} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  )
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  )
}

function AppContent() {
  const location = useLocation()
  const skipMainPreloader =
    location.pathname === '/rojgaar-yatra' ||
    location.pathname === '/yatra' ||
    location.pathname === '/utsav-2026'
  const [isLoading, setIsLoading] = useState(() => !skipMainPreloader)

  useEffect(() => {
    if (!isLoading) {
      return undefined
    }

    const timer = window.setTimeout(() => {
      setIsLoading(false)
    }, PRELOADER_DURATION_MS)

    return () => window.clearTimeout(timer)
  }, [isLoading])

  return (
    <>
      <ScrollToTop />
      <ScrollToTopButton />
      <ChatBot />
      {/* Navbar is OUTSIDE page-shell to avoid being trapped inside
          AnimatePresence motion.div transforms, which break position:fixed */}
      <Navbar isGlobal />
      <div className="page-shell">
        <GlobalTextureOverlay />
        {isLoading && !skipMainPreloader && (
          <div className="preloader" role="status" aria-label="Loading TSPL website">
            <div className="preloader-layer preloader-layer--orange" aria-hidden="true" />
            <div className="preloader-layer preloader-layer--blue" aria-hidden="true" />
            <div className="preloader-layer preloader-layer--white">
              <img
                src="/TSPL Logo preloader.png"
                alt="TSPL logo"
                className="preloader-logo"
              />
            </div>
          </div>
        )}

        <main className={`home ${isLoading ? 'home--hidden' : ''}`}>
          <Suspense fallback={skipMainPreloader ? null : <PageLoader />}>
            <AnimatedRoutes isLoading={isLoading} />
          </Suspense>
        </main>
      </div>
    </>
  )
}

export default App
