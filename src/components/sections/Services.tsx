import { services } from '../../i18n/types';
import { useApp } from '../../context/AppContext';
import { useTranslation } from '../../i18n/useTranslation';

const iconClassMap = {
  primary: 'service-icon--primary',
  secondary: 'service-icon--secondary',
  danger: 'service-icon--danger',
  success: 'service-icon--success',
} as const;

export function Services() {
  const { scrollTo } = useApp();
  const { t } = useTranslation();

  return (
    <section id="services" className="services">
      <div className="shape-top">
        <svg viewBox="0 0 1000 20" preserveAspectRatio="none" fill="#f8f9fc">
          <path d="M 0 0 C 200 20 400 18 500 18 C 600 18 800 20 1000 0 L 1000 20 L 0 20 L 0 0 Z" />
        </svg>
      </div>

      <div className="container">
        <div className="text-center" style={{ maxWidth: 700, margin: '0 auto 3rem' }}>
          <h2>{t.servicesTitle}</h2>
          <p>{t.servicesDesc}</p>
        </div>

        <div className="services-grid">
          {services.map((svc) => (
            <div key={svc.id}>
              <div className={`service-icon ${iconClassMap[svc.color]}`}>
                {svc.icon}
              </div>
              <h4>{t[svc.titleKey]}</h4>
              <p>{t[svc.descKey]}</p>
            </div>
          ))}
        </div>

        <div className="services-cta">
          <h3>{t.servicesCtaTitle}</h3>
          <button type="button" className="btn btn--primary" onClick={() => scrollTo('contact')}>
            {t.servicesCtaBtn}
          </button>
        </div>
      </div>

      <div className="shape-bottom">
        <svg viewBox="0 0 1000 20" preserveAspectRatio="none" fill="#ffffff">
          <path d="M 0 0 C 200 20 400 18 500 18 C 600 18 800 20 1000 0 L 1000 20 L 0 20 L 0 0 Z" />
        </svg>
      </div>
    </section>
  );
}
