import React from 'react';
import DoctorsShowcase from '../DoctorsShowcase';

const ExpertTeam = () => (
  <DoctorsShowcase
    sectionId="clinical-team"
    eyebrow="Clinician Qualifications & Profile"
    title={
      <>
        Clinician Qualifications{' '}
        <span className="bg-gradient-to-r from-brand-accent to-brand-dark-mid bg-clip-text text-transparent">
          & Profile
        </span>
      </>
    }
    description="Each profile lists the clinician’s role, DHA professional licence number, and clinical focus."
  />
);

export default ExpertTeam;
