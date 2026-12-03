import { useEffect } from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import FloatingButtons from './components/FloatingButtons'
import HomePage from './pages/HomePage'
import {
  AboutUsPage,
  OurTrustPage,
  LeadershipPage,
  PrincipalPage,
  HandbookCalendarPage,
} from './pages/AboutPages'
import {
  BPharmPage,
  DPharmPage,
  CurriculumPage,
  ExaminationPage,
} from './pages/AcademicsPages'
import {
  LaboratoryPage,
  LibraryPage,
  HostelPage,
  CampusPage,
} from './pages/InfrastructurePages'
import {
  StudentClubsPage,
  SportsPage,
  EventsPage,
  AchievementsPage,
} from './pages/CampusLifePages'
import {
  HowToApplyPage,
  FeeStructurePage,
  ScholarshipsPage,
  ContactAdmissionsPage,
  StudentFeePaymentPage,
} from './pages/AdmissionsPages'
import {
  CommitteesOverviewPage,
  AntiRaggingCommitteePage,
  InternalComplaintsCommitteePage,
  GrievanceRedressalCommitteePage,
  ScStWelfareCommitteePage,
  IqacCommitteePage,
  EthicsResearchCommitteePage,
} from './pages/CommitteePages'
import ContactPage from './pages/ContactPage'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="flex flex-col min-h-screen bg-white overflow-x-hidden">
        <Header />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<HomePage />} />

            {/* About */}
            <Route path="/about/about-us" element={<AboutUsPage />} />
            <Route path="/about/our-trust" element={<OurTrustPage />} />
            <Route path="/about/leadership" element={<LeadershipPage />} />
            <Route path="/about/principal" element={<PrincipalPage />} />
            <Route path="/about/handbook-calendar" element={<HandbookCalendarPage />} />

            {/* Academics */}
            <Route path="/academics/bpharm" element={<BPharmPage />} />
            <Route path="/academics/dpharm" element={<DPharmPage />} />
            <Route path="/academics/curriculum" element={<CurriculumPage />} />
            <Route path="/academics/examination" element={<ExaminationPage />} />

            {/* Infrastructure */}
            <Route path="/infrastructure/laboratory" element={<LaboratoryPage />} />
            <Route path="/infrastructure/library" element={<LibraryPage />} />
            <Route path="/infrastructure/hostel" element={<HostelPage />} />
            <Route path="/infrastructure/campus" element={<CampusPage />} />

            {/* Campus Life */}
            <Route path="/campus-life/student-clubs" element={<StudentClubsPage />} />
            <Route path="/campus-life/sports" element={<SportsPage />} />
            <Route path="/campus-life/events" element={<EventsPage />} />
            <Route path="/campus-life/achievements" element={<AchievementsPage />} />

            {/* Committees */}
            <Route path="/committees" element={<CommitteesOverviewPage />} />
            <Route path="/committees/anti-ragging" element={<AntiRaggingCommitteePage />} />
            <Route path="/committees/internal-complaints" element={<InternalComplaintsCommitteePage />} />
            <Route path="/committees/grievance-redressal" element={<GrievanceRedressalCommitteePage />} />
            <Route path="/committees/sc-st-welfare" element={<ScStWelfareCommitteePage />} />
            <Route path="/committees/iqac" element={<IqacCommitteePage />} />
            <Route path="/committees/ethics-research" element={<EthicsResearchCommitteePage />} />

            {/* Admissions */}
            <Route path="/admissions/how-to-apply" element={<HowToApplyPage />} />
            <Route path="/admissions/fee-structure" element={<FeeStructurePage />} />
            <Route path="/admissions/scholarships" element={<ScholarshipsPage />} />
            <Route path="/admissions/contact-admissions" element={<ContactAdmissionsPage />} />
            <Route path="/student-fee-payment" element={<StudentFeePaymentPage />} />

            {/* Contact */}
            <Route path="/contact" element={<ContactPage />} />

            {/* Fallback */}
            <Route path="*" element={<HomePage />} />
          </Routes>
        </main>
        <Footer />
        <FloatingButtons />
      </div>
    </BrowserRouter>
  )
}

export default App
