import React, { useEffect, useState } from 'react';
import { useParams, Navigate } from 'react-router-dom';
import { getServiceDetail } from '../data/serviceDetailContent';
import { getRelatedServices } from '../data/servicesCatalog';
import PageLoader from '../Component/PageLoader';
import ServiceDetailHero from '../Component/Services/Detail/ServiceDetailHero';
import ServiceDetailIntro from '../Component/Services/Detail/ServiceDetailIntro';
import ServiceDetailReasons from '../Component/Services/Detail/ServiceDetailReasons';
import ServiceDetailSteps from '../Component/Services/Detail/ServiceDetailSteps';
import ServiceDetailCoverage from '../Component/Services/Detail/ServiceDetailCoverage';
import ServiceDetailCoverAreas from '../Component/Services/Detail/ServiceDetailCoverAreas';
import DoctorOnCallAreasSection from '../Component/Services/Detail/DoctorOnCallAreasSection';
import ServiceDetailVisitExpect from '../Component/Services/Detail/ServiceDetailVisitExpect';
import ServiceDetailFamilies from '../Component/Services/Detail/ServiceDetailFamilies';
import ServiceDetailRelated from '../Component/Services/Detail/ServiceDetailRelated';
import ServiceDetailFAQs from '../Component/Services/Detail/ServiceDetailFAQs';
import ServiceDetailCTA from '../Component/Services/Detail/ServiceDetailCTA';
import ServiceDetailEmergency from '../Component/Services/Detail/ServiceDetailEmergency';
import ServiceDetailCompare from '../Component/Services/Detail/ServiceDetailCompare';
import ServiceDetailFees from '../Component/Services/Detail/ServiceDetailFees';
import ServiceBookActions from '../Component/Services/Detail/ServiceBookActions';
import ServiceStickyBookBar from '../Component/Services/Detail/ServiceStickyBookBar';
import Seo from '../Component/Seo';
import { clipText, servicePageJsonLd, SITE_NAME } from '../seo/site';

const BookingCta = () => (
  <div className="bg-white px-6 py-8 lg:px-10">
    <div className="mx-auto max-w-7xl">
      <ServiceBookActions />
    </div>
  </div>
);

const ServiceDetail = () => {
  const { slug } = useParams();
  const [detail, setDetail] = useState(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    if (slug === 'std-test-at-home' || slug === 'home-visit-doctor') return undefined;
    let active = true;
    setLoading(true);
    setNotFound(false);

    getServiceDetail(slug).then((result) => {
      if (!active) return;
      if (!result) setNotFound(true);
      else {
        setDetail(result);
        window.scrollTo({ top: 0, behavior: 'instant' });
      }
      setLoading(false);
    });

    return () => {
      active = false;
    };
  }, [slug]);

  if (slug === 'std-test-at-home') {
    return <Navigate to="/std-test-at-home-dubai/" replace />;
  }

  if (slug === 'home-visit-doctor') {
    return <Navigate to="/services/doctor-at-home" replace />;
  }

  if (loading) {
    return <PageLoader label="Loading service…" />;
  }

  if (notFound || !detail) {
    return <Navigate to="/services" replace />;
  }

  const related = getRelatedServices(detail.relatedSlugs);
  const introText = detail.intro?.paragraphs?.find((paragraph) => typeof paragraph === 'string');
  const description = clipText(
    detail.metaDescription || introText || detail.hero?.subheadline || detail.title,
  );
  const pageTitle = detail.seoTitle || `${detail.title} | ${SITE_NAME}`;
  const isDoctorAtHome = detail.layout === 'doctor-at-home' || detail.slug === 'doctor-at-home';
  const labTestSlugs = new Set([
    'nipt-test-at-home',
    'dna-test-at-home',
    'hiv-test-at-home',
    'semen-analysis',
    'hormones-lab-test',
    'allergy-food-intolerance-test',
    'beta-hcg-test-at-home',
    'vitamin-minerals-test-at-home',
  ]);
  const hubLink = labTestSlugs.has(detail.slug)
    ? { label: 'Lab Tests at Home', to: '/services/lab-test-at-home' }
    : null;

  return (
    <div key={detail.slug} className={`font-sans antialiased ${isDoctorAtHome ? 'pb-24 md:pb-0' : ''}`}>
      <Seo
        title={pageTitle}
        description={description}
        path={`/services/${detail.slug}`}
        jsonLd={servicePageJsonLd({
          name: detail.title,
          description,
          path: `/services/${detail.slug}`,
          faqs: detail.faqs,
        })}
      />
      <ServiceDetailHero
        {...detail.hero}
        title={detail.title}
        image={detail.image}
        prioritizeImage={isDoctorAtHome}
        hubLink={hubLink}
      />
      {isDoctorAtHome ? (
        <>
          <ServiceDetailSteps
            title={detail.stepsTitle}
            subtitle={detail.stepsSubtitle}
            steps={detail.steps}
            links={[...(detail.stepsLinks || []), ...(detail.afterSteps || [])]}
          />
          <BookingCta />
          {detail.visitExpect && <ServiceDetailVisitExpect {...detail.visitExpect} />}
          <ServiceDetailCoverage
            title={detail.coverageTitle}
            intro={detail.coverageIntro}
            items={detail.coverage}
            idealFor={detail.idealFor}
            afterLinks={detail.coverageLinks}
          />
          {detail.emergency && <ServiceDetailEmergency {...detail.emergency} />}
          {detail.compare && <ServiceDetailCompare {...detail.compare} />}
          {detail.familiesServed && <ServiceDetailFamilies {...detail.familiesServed} />}
          {detail.coverAreas && <ServiceDetailCoverAreas {...detail.coverAreas} />}
          {detail.fees && <ServiceDetailFees {...detail.fees} />}
          <ServiceDetailReasons
            title={detail.reasonsTitle}
            subtitle={detail.reasonsSubtitle}
            reasons={detail.reasons}
            eyebrow={detail.reasonsEyebrow}
            link={detail.reasonsLink}
          />
          <ServiceDetailFAQs title={detail.faqsTitle} faqs={detail.faqs} />
          {detail.cta && (
            <div className="pb-20">
              <ServiceDetailCTA {...detail.cta} />
            </div>
          )}
          <ServiceStickyBookBar />
        </>
      ) : (
        <>
          <ServiceDetailIntro {...detail.intro} />
          <ServiceDetailReasons
            title={detail.reasonsTitle}
            subtitle={detail.reasonsSubtitle}
            reasons={detail.reasons}
            eyebrow={detail.reasonsEyebrow}
          />
          <ServiceDetailSteps
            title={detail.stepsTitle}
            subtitle={detail.stepsSubtitle}
            steps={detail.steps}
            links={[...(detail.stepsLinks || []), ...(detail.afterSteps || [])]}
          />
          {detail.visitExpect && <ServiceDetailVisitExpect {...detail.visitExpect} />}
          <ServiceDetailCoverage
            title={detail.coverageTitle}
            intro={detail.coverageIntro}
            items={detail.coverage}
            idealFor={detail.idealFor}
            afterLinks={detail.coverageLinks}
            linksFirst={detail.coverageLinksFirst}
          />
          {detail.coverAreas && <ServiceDetailCoverAreas {...detail.coverAreas} />}
          {detail.familiesServed && <ServiceDetailFamilies {...detail.familiesServed} />}
          <ServiceDetailRelated
            title={detail.exploreTitle}
            items={detail.exploreServices}
            services={related}
          />
          {detail.slug === 'doctor-on-call' && <DoctorOnCallAreasSection />}
          <ServiceDetailFAQs title={detail.faqsTitle} faqs={detail.faqs} />
          {detail.cta && (
            <div className="pb-20">
              <ServiceDetailCTA {...detail.cta} />
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default ServiceDetail;
