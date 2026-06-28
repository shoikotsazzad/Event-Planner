import Hero from '@/components/home/Hero'
import PetalDivider from '@/components/ui/PetalDivider'
import IntroStrip from '@/components/home/IntroStrip'
import PortfolioTeaser from '@/components/home/PortfolioTeaser'
import PackagesTeaser from '@/components/home/PackagesTeaser'
import ProcessSection from '@/components/home/ProcessSection'
import GalleryTeaser from '@/components/home/GalleryTeaser'
import TestimonialsTeaser from '@/components/home/TestimonialsTeaser'
import CTASection from '@/components/home/CTASection'

export default function Home() {
  return (
    <>
      <Hero />
      <PetalDivider />
      <IntroStrip />
      <PortfolioTeaser />
      <PackagesTeaser />
      <ProcessSection />
      <GalleryTeaser />
      <TestimonialsTeaser />
      <CTASection />
    </>
  )
}
