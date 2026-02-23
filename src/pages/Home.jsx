
import AboutSection from '../components/AboutSection'
import AboutSection1 from '../components/AboutSection1'
import ClientsSection from '../components/ClientsSection'
import ContactSection from '../components/ContactSection'
import CounterSection from '../components/CounterSection'
import FAQSection from '../components/FAQSection'
import Footer from '../components/Footer'
import Header from '../components/Header'
import HeroBanner from '../components/HeroBanner'
import HeroSection from '../components/HeroSection'
import MarqueeSection from '../components/MarqueeSection'
import Navbar from '../components/Navbar'
import OfferSection from '../components/OfferSection'
import PortfolioSlider from '../components/PortfolioSlider'
import PremiumBeforeAfterSection from '../components/PremiumBeforeAfterSection'
import PremiumServicesSection from '../components/PremiumServicesSection'
import ProcessSection from '../components/ProcessSection'
import ServiceGrid from '../components/ServiceGrid'
import ServiceSection2 from '../components/ServiceSection2'
import ServicesSection from '../components/ServicesSection'
import ServicesSection1 from '../components/ServicesSection1'
import TestimonialSection from '../components/TestimonialSection'
import TestimonialsSection1 from '../components/TestimonialsSection1'

function Home() {


  return (
    <>
      {/* <Header/> */}
      <Navbar/>
      {/* <HeroBanner/> */}
      <HeroSection/>
      <ServiceGrid/>
      <AboutSection1/>
      {/* <AboutSection/> */}
      {/* <ServiceSection2/> */}

      <PremiumServicesSection/>
      <MarqueeSection/>
      {/* <OfferSection/> */}
      {/* <ServicesSection/> */}
      {/* <ClientsSection/> */}
      <PremiumBeforeAfterSection/>
       <CounterSection/>
      <PortfolioSlider/>
     <ProcessSection/>
      {/* <ServicesSection1/> */}
      {/* <CounterSection/> */}
      <TestimonialSection/>
      {/* <TestimonialsSection1/> */}
      {/* <ContactSection/> */}
      <FAQSection/>
      <Footer/>
    </>
  )
}

export default Home
