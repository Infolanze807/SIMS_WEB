import React from 'react';
import Seo from '../Component/Seo';
import { pageJsonLd, SERVICES_HUB_DESCRIPTION, SERVICES_HUB_TITLE } from '../seo/site';
import ServiceHero from '../Component/Services/ServiceHero';
import ServicesHubOverview from '../Component/Services/ServicesHubOverview';
import ServicesGrid from '../Component/Services/ServicesGrid';
import ServiceWellnessBanner from '../Component/Services/ServiceWellnessBanner';
import ServiceEmergencyBooking from '../Component/Services/ServiceEmergencyBooking';
import ServiceFAQs from '../Component/Services/ServiceFAQs';
import { SERVICES_HUB_PAGE_FAQS } from '../data/servicesHubContent';

const Service = () => {
  return (
    <div className="font-sans antialiased">
      <Seo
        title={SERVICES_HUB_TITLE}
        description={SERVICES_HUB_DESCRIPTION}
        path="/services"
        jsonLd={pageJsonLd({
          path: '/services',
          name: 'Home Healthcare Services in Dubai',
          description: SERVICES_HUB_DESCRIPTION,
          faqs: SERVICES_HUB_PAGE_FAQS,
        })}
      />
      <ServiceHero />
      <ServicesGrid />
      <ServicesHubOverview />
      <ServiceFAQs />
      <ServiceWellnessBanner />
      <ServiceEmergencyBooking />
    </div>
  );
};

export default Service;
