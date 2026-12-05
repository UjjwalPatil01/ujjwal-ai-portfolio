import React from 'react';
import { Award, BookOpen, Briefcase, CheckCircle2, ExternalLink } from 'lucide-react';
import { certificationItems } from '../../data/portfolioData';
import { CertificationCategory, CertificationItem } from '../../types/portfolio';
import { Reveal } from '../animations/Reveal';
import { Badge } from '../ui/Badge';
import { SectionHeading } from '../ui/SectionHeading';

const CREDENTIAL_GROUPS: {
  category: CertificationCategory;
  heading: string;
  subtitle: string;
  gridClass: string;
  icon: React.ReactNode;
}[] = [
  {
    category: 'assessment',
    heading: 'Professional Assessments',
    subtitle: 'Standardized technical aptitude and hands-on coding evaluation',
    gridClass: 'grid grid-cols-1 gap-6',
    icon: <Award className="w-4 h-4 text-cyan-400" />,
  },
  {
    category: 'certification',
    heading: 'Technical Certifications & Courses',
    subtitle: 'Verified training and coursework in prompt engineering, web design, and C programming',
    gridClass: 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6',
    icon: <BookOpen className="w-4 h-4 text-blue-400" />,
  },
  {
    category: 'internship',
    heading: 'Internship Certificates',
    subtitle: 'Verified completion credential for industry internship work',
    gridClass: 'grid grid-cols-1 gap-6',
    icon: <Briefcase className="w-4 h-4 text-violet-400" />,
  },
];

const CredentialCard: React.FC<{ cert: CertificationItem }> = ({ cert }) => {
  const isAssessment = cert.category === 'assessment';
  const hasVerifiedUrl = Boolean(cert.credentialUrl && cert.credentialUrl.trim().length > 0);

  return (
    <article
      className={`h-full rounded-2xl glass-panel-interactive p-6 flex flex-col justify-between border ${
        isAssessment
          ? 'border-cyan-500/40 bg-gradient-to-br from-cyan-950/25 via-slate-900/90 to-slate-950/90'
          : 'border-slate-800/90'
      }`}
    >
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-slate-900 text-cyan-300 border border-slate-700/80">
            {cert.categoryLabel}
          </span>
          <Badge variant={isAssessment ? 'emerald' : cert.category === 'internship' ? 'violet' : 'cyan'}>
            {cert.badgeText}
          </Badge>
        </div>

        <p className="text-xs font-mono text-slate-300 mb-1 flex items-center gap-1.5">
          <Award className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
          <span>{cert.issuer}</span>
        </p>

        <h4 className="text-lg sm:text-xl font-bold text-white mb-1">{cert.name}</h4>
        <p className="text-xs font-mono text-slate-400 mb-3">{cert.date}</p>
        <p className="text-sm text-slate-300 leading-relaxed mb-4">{cert.description}</p>

        {cert.metrics && cert.metrics.length > 0 && (
          <div className="mb-4 p-3.5 rounded-xl bg-slate-950/80 border border-cyan-500/25 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {cert.metrics.map((metric) => (
              <div
                key={metric}
                className="flex items-center gap-2 text-xs sm:text-sm font-mono text-emerald-300"
              >
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>{metric}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      {hasVerifiedUrl && (
        <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between gap-3">
          <span className="text-[11px] font-mono text-slate-400">Verified Credential</span>
          <a
            href={cert.credentialUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-cyan-500/15 hover:bg-cyan-500/25 text-cyan-300 border border-cyan-500/30 transition-colors"
          >
            <span>{cert.actionLabel || 'View Certificate'}</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      )}
    </article>
  );
};

export const Certifications: React.FC = () => {
  return (
    <section
      id="certifications"
      className="py-20 sm:py-24 border-t border-slate-800/80"
      aria-label="Certifications and Courses"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Certifications & Courses"
            title="Certifications & Courses"
            description="Verified technical assessments, completed courses, and internship credentials across Python programming, prompt engineering, and software development."
          />
        </Reveal>

        <div className="space-y-10">
          {CREDENTIAL_GROUPS.map((group) => {
            const items = certificationItems.filter((item) => item.category === group.category);
            if (items.length === 0) return null;

            return (
              <div key={group.category} className="space-y-4">
                <Reveal>
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 border-b border-slate-800/80 pb-2.5">
                    <h3 className="text-base sm:text-lg font-bold text-slate-100 flex items-center gap-2">
                      {group.icon}
                      <span>{group.heading}</span>
                    </h3>
                    <p className="text-xs text-slate-400">{group.subtitle}</p>
                  </div>
                </Reveal>

                <div className={group.gridClass}>
                  {items.map((cert, index) => (
                    <Reveal key={cert.id} delay={index * 0.05}>
                      <CredentialCard cert={cert} />
                    </Reveal>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
