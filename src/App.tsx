import { Suspense, lazy, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AboutSection } from './components/AboutSection';
import { CaseStudyModal } from './components/CaseStudyModal';

const AdminDashboard = lazy(() =>
  import('./components/admin/AdminDashboard').then((mod) => ({ default: mod.AdminDashboard })),
);
import { ContactSection, type HireUsDraft } from './components/ContactSection';
import { EngineeringProcess } from './components/EngineeringProcess';
import { ExperienceEducationSection } from './components/ExperienceEducationSection';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { PricingSection } from './components/PricingSection';
import { ProjectShowcase } from './components/ProjectShowcase';
import { ResumeModal } from './components/ResumeModal';
import { ServicesSection } from './components/ServicesSection';
import { SkillsGrid } from './components/SkillsGrid';
import { TestimonialsSection } from './components/TestimonialsSection';
import { BUDGET_OPTIONS } from './data/inquiry';
import type { PricingTier, ProjectItem, ServiceItem } from './data/types';
import { useAgencyData } from './hooks/useAgencyData';

function PublicAgencySite() {
  const { services, projects, categories, pricingPlans, testimonials, agencyProfile } =
    useAgencyData();

  const [activeCaseStudy, setActiveCaseStudy] = useState<ProjectItem | null>(null);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [draft, setDraft] = useState<HireUsDraft>({
    projectType: 'Full-Stack Web App',
    serviceIds: [],
    packageId: null,
    budgetRange: BUDGET_OPTIONS[1],
    timeline: '2–4 Weeks',
    projectDescription: '',
  });

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleDraftChange = (patch: Partial<HireUsDraft>) => {
    setDraft((prev) => ({ ...prev, ...patch }));
  };

  const handleSelectService = (service: ServiceItem) => {
    setDraft((prev) => ({
      ...prev,
      serviceIds: prev.serviceIds.includes(service.id)
        ? prev.serviceIds
        : [...prev.serviceIds, service.id],
    }));
    scrollToSection('contact');
  };

  const handleSelectPackage = (tier: PricingTier, budgetRange: string) => {
    const validPackageId = pricingPlans.some((p) => p.id === tier.id) ? tier.id : null;
    setDraft((prev) => ({
      ...prev,
      packageId: validPackageId,
      budgetRange,
    }));
    scrollToSection('contact');
  };

  const handleInquireSimilar = (projectTitle: string) => {
    setDraft((prev) => ({
      ...prev,
      projectType: 'Full-Stack Web App',
      projectDescription: `Interested in building a custom software solution similar to ${projectTitle}.`,
    }));
    scrollToSection('contact');
  };

  return (
    <div className="min-h-screen bg-[#09090b] bg-architectural-grid text-zinc-100">
      <Navbar onHireClick={() => scrollToSection('contact')} />

      <main>
        <Hero
          onHireClick={() => scrollToSection('contact')}
          onViewProjects={() => scrollToSection('projects')}
          onOpenResume={() => setResumeOpen(true)}
        />
        <AboutSection />
        <ServicesSection services={services} onSelectService={handleSelectService} />
        <SkillsGrid />
        <ProjectShowcase
          projects={projects}
          categories={categories}
          onOpenCaseStudy={setActiveCaseStudy}
        />
        <ExperienceEducationSection />
        <EngineeringProcess />
        <PricingSection
          pricingPlans={pricingPlans}
          hourlyRateUsd={agencyProfile.agency_settings?.hourly_rate_usd ?? 35}
          onSelectPackage={handleSelectPackage}
        />
        <TestimonialsSection testimonials={testimonials} />
        <ContactSection
          services={services}
          pricingPlans={pricingPlans}
          agencyProfile={agencyProfile}
          draft={draft}
          onDraftChange={handleDraftChange}
          onOpenResume={() => setResumeOpen(true)}
        />
      </main>

      <Footer agencyProfile={agencyProfile} />

      <CaseStudyModal
        project={activeCaseStudy}
        onClose={() => setActiveCaseStudy(null)}
        onInquireSimilar={handleInquireSimilar}
      />
      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </div>
  );
}

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<PublicAgencySite />} />
          <Route
            path="/admin"
            element={
              <Suspense
                fallback={
                  <div className="flex min-h-screen items-center justify-center bg-[#09090b] font-mono text-xs text-zinc-400">
                    Loading Admin Console...
                  </div>
                }
              >
                <AdminDashboard />
              </Suspense>
            }
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </MotionConfig>
  );
}

export default App;
