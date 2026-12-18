import React, { useEffect, useState } from 'react';
import { useParams, Navigate } from 'react-router-dom';
import { getServiceDetail } from '../data/serviceDetailContent';
import { getRelatedServices, getServiceBySlug } from '../data/servicesCatalog';
import PageLoader from '../Component/PageLoader';
import ServiceDetailHero from '../Component/Services/Detail/ServiceDetailHero';
import ServiceDetailIntro from '../Component/Services/Detail/ServiceDetailIntro';
import ServiceAtAGlance from '../Component/Services/Detail/ServiceAtAGlance';
import { getMoneyPage } from '../data/moneyPages';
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
import Seo from '../Component/Seo';
import MedicalReview from '../Component/MedicalReview';
import { useSsrData } from '../ssr/SsrContext';
import { clipText, servicePageJsonLd, serviceSeoTitle } from '../seo/site';
import { servicePriceFrom } from '../seo/facts';

const ServiceDetail = () => {
  const { slug } = useParams();
  const preloaded = useSsrData('service', slug);
  const [detail, setDetail] = useState(preloaded || null);
  const [loading, setLoading] = useState(!preloaded);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    if (slug === 'std-test-at-home' || slug === 'home-visit-doctor' || slug === 'doctor-at-home') return undefined;
    // Prerendered page: the data is already in the HTML, so don't reload it.
    if (detail?.slug === slug) return undefined;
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
    // eslint-disable-next-line react-hooks/exhaustive-deps -- reload only when the slug changes
  }, [slug]);

  if (slug === 'std-test-at-home') {
    return <Navigate to="/std-test-at-home-dubai" replace />;
  }

  if (slug === 'home-visit-doctor' || slug === 'doctor-at-home') {
    return <Navigate to="/services/doctor-on-call" replace />;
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
  // Short catalogue name ("Doctor On Call") for the title pattern, schema and breadcrumbs.
  const serviceName = getServiceBySlug(detail.slug)?.title || detail.title;
  const priceFrom = servicePriceFrom(detail.slug);
  const pageTitle = serviceSeoTitle(serviceName, priceFrom);

  return (
    <div key={detail.slug} className="font-sans antialiased">
      <Seo
        title={pageTitle}
        description={description}
        path={`/services/${detail.slug}`}
        jsonLd={servicePageJsonLd({
          name: serviceName,
          description,
          path: `/services/${detail.slug}`,
          faqs: detail.faqs,
          priceFrom,
        })}
      />
      <ServiceDetailHero {...detail.hero} title={detail.title} image={detail.image} />
      <ServiceDetailIntro {...detail.intro} />
      <ServiceAtAGlance page={getMoneyPage(detail.slug, detail.coverage)} />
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
      <MedicalReview serviceSlug={detail.slug} className="py-10" />
      {detail.cta && (
        <div className="pb-20">
          <ServiceDetailCTA {...detail.cta} />
        </div>
      )}
    </div>
  );
};

export default ServiceDetail;
