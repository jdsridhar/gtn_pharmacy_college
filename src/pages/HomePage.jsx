import HeroSection from '../components/HeroSection'
import FeatureCards from '../components/FeatureCards'
import AboutSection from '../components/AboutSection'
import LeadershipSection from '../components/LeadershipSection'
import StatsSection from '../components/StatsSection'
import ProgrammesSection from '../components/ProgrammesSection'
import InfrastructureSection from '../components/InfrastructureSection'
import EventsSection from '../components/EventsSection'
import TestimonialsSection from '../components/TestimonialsSection'

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <FeatureCards />
      <AboutSection />
      <StatsSection />
      <ProgrammesSection />
      <LeadershipSection />
      <InfrastructureSection />
      <EventsSection />
      <TestimonialsSection />
    </>
  )
}
