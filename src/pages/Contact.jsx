import AboutHero from '../components/AboutHero'
import ContactHero from '../components/ContactHero'
import ContactInfoGrid from '../components/ContactInfoGrid'
import ContactSection from '../components/ContactSection'
import ContactSection1 from '../components/ContactSection1'
import Footer from '../components/Footer'

import Navbar from '../components/Navbar'
import ServiceGrid from '../components/ServiceGrid'



function Contact() {


  return (
    <>
      <Navbar/>
      <ContactHero/>
      {/* <ServiceGrid/> */}
      <ContactInfoGrid/>
        {/* <ContactSection1/> */}
        <ContactSection/>
        
      <Footer/>
    </>
  )
}

export default Contact
