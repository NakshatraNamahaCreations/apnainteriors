import AboutHero from '../components/AboutHero'
import AboutSectionPremium from '../components/AboutSectionPremium'
import Footer from '../components/Footer'
import Header from '../components/Header'
import IndustrialAbout from '../components/IndustrialAbout'
import Navbar from '../components/Navbar'
import OurTeam from '../components/OurTeam'
import ProcessSection from '../components/ProcessSection'
import ServiceGrid from '../components/ServiceGrid'
import WhyChooseSection from '../components/WhyChooseSection'


function About() {


  return (
    <>
      <Navbar/>
      <AboutHero/>
      <AboutSectionPremium/>
      <ServiceGrid/>
      {/* <IndustrialAbout/> */}
          <OurTeam/>
      <ProcessSection/>
  
      {/* <WhyChooseSection/> */}
      <Footer/>
    </>
  )
}

export default About
