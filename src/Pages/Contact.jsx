import React from 'react'
import Seo from '../Component/Seo'
import SimsHealthcarePage from '../Component/Contact/SimsHealthcarePage'
import { CONTACT_H1, CONTACT_META, CONTACT_TITLE } from '../data/contactPageContent'
import { pageJsonLd } from '../seo/site'

const Contact = () => {
  return (
    <div>
        <Seo
          title={CONTACT_TITLE}
          description={CONTACT_META}
          path="/contact"
          jsonLd={pageJsonLd({
            path: '/contact',
            name: CONTACT_H1,
            description: CONTACT_META,
            type: 'ContactPage',
          })}
        />
        <SimsHealthcarePage />
    </div>
  )
}
export default Contact
