import { useEffect, useRef, useState } from 'react';
import { experiences, skills } from '../../i18n/types';
import { useTranslation } from '../../i18n/useTranslation';

export function About() {
  const { t } = useTranslation();
  const skillsRef = useRef<HTMLDivElement>(null);
  const [animateSkills, setAnimateSkills] = useState(false);

  useEffect(() => {
    const el = skillsRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setAnimateSkills(true);
      },
      { threshold: 0.3 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="about-me" className="about">
      <div className="container">
        <div className="about__block text-center" style={{ maxWidth: 800, margin: '0 auto 3rem' }}>
          <h2>{t.aboutTitle}</h2>
          <p>{t.aboutDesc}</p>
        </div>

        <div className="about__block about__grid-2">
          <div>
            <h5 className="about__subtitle">{t.educationTitle}</h5>
            <p className="about__item-title">{t.eduDegree}</p>
            <p className="text-muted">{t.eduSchool}, {t.eduPeriod}</p>
          </div>
          <div>
            <h5 className="about__subtitle">{t.awardsTitle}</h5>
            <p className="about__item-title">{t.award1Title}</p>
            <p className="text-muted">{t.award1Org}</p>
            <p className="about__item-title" style={{ marginTop: '1rem' }}>{t.award2Title}</p>
            <p className="text-muted">{t.award2Org}</p>
          </div>
        </div>

        <div className="about__block text-center" style={{ maxWidth: 800, margin: '0 auto 2.5rem' }}>
          <h2>{t.skillsTitle}</h2>
          <p>{t.skillsDesc}</p>
        </div>

        <div className="about__block skills-grid" ref={skillsRef}>
          {skills.map((skill) => (
            <div key={skill.nameKey}>
              <p className="about__item-title">{t[skill.nameKey]}</p>
              <div className="progress">
                <div
                  className="progress__bar"
                  style={{ width: animateSkills ? `${skill.percent}%` : '0%' }}
                />
              </div>
            </div>
          ))}
        </div>

        <h2 className="text-center" style={{ marginBottom: '2.5rem' }}>{t.experienceTitle}</h2>

        {experiences.map((exp) => (
          <div key={exp.titleKey + exp.companyKey} className="experience-row">
            <div>
              <h5>{t[exp.titleKey]}</h5>
              <p className="text-muted" style={{ fontSize: '0.875rem' }}>{t[exp.companyKey]}</p>
            </div>
            <div>
              <p>{t[exp.descriptionKey]}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
