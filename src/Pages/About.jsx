import React, { useMemo } from 'react'
import Seo from '../Component/Seo'
import { pageJsonLd } from '../seo/site'
import AboutHero from '../Component/About/AboutHero'
import AboutTrust from '../Component/About/AboutTrust'
import ClinicalGovernance from '../Component/About/ClinicalGovernance'
import MedicalDirectorMessage from '../Component/About/MedicalDirectorMessage'
import ContentSection from '../Component/About/ContentSection'
import HealthcareServices from '../Component/Home/HealthcareServices'
import WhyChooseUs from '../Component/Home/WhyChooseUs'
import MissionAndVision from '../Component/About/MissionAndVision'
import ExpertTeam from '../Component/About/ExpertTeam'
import ServiceDetailFAQs from '../Component/Services/Detail/ServiceDetailFAQs'
import { ABOUT_FAQ_TITLE, ABOUT_FAQS, ABOUT_H1, ABOUT_META, ABOUT_TITLE } from '../data/aboutPageContent'

const About = () => {
  const jsonLd = useMemo(() => {
    const data = pageJsonLd({
      path: '/about',
      name: ABOUT_H1,
      description: ABOUT_META,
    })
    data['@graph'].push({
      '@type': 'FAQPage',
      mainEntity: ABOUT_FAQS.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: { '@type': 'Answer', text: item.answer },
      })),
    })
    return data
  }, [])

  return (
    <div>
        <Seo
          title={ABOUT_TITLE}
          description={ABOUT_META}
          path="/about"
          jsonLd={jsonLd}
        />
        <AboutHero />
        <AboutTrust />
        <ClinicalGovernance />
        <MedicalDirectorMessage />
        <ContentSection />
        <HealthcareServices />
         <WhyChooseUs />
         <MissionAndVision />
         <ExpertTeam />
         <ServiceDetailFAQs id="about-faqs" title={ABOUT_FAQ_TITLE} faqs={ABOUT_FAQS} />
    </div>
  )
}

export default About