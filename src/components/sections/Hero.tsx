import { useEffect, useState } from 'react';
import { profile, typedRoles } from '../../i18n/types';
import { useApp } from '../../context/AppContext';
import { useTranslation } from '../../i18n/useTranslation';

export function Hero() {
  const { scrollTo, locale } = useApp();
  const { t } = useTranslation();
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  const roles = typedRoles.map((key) => t[key]);
  const currentRole = roles[roleIndex] ?? '';

  useEffect(() => {
    setDisplayText('');
    setRoleIndex(0);
    setIsDeleting(false);
  }, [locale]);

  useEffect(() => {
    if (!currentRole) return;

    let timeout: number;

    if (!isDeleting && displayText.length < currentRole.length) {
      timeout = window.setTimeout(() => {
        setDisplayText(currentRole.slice(0, displayText.length + 1));
      }, 80);
    } else if (!isDeleting && displayText.length === currentRole.length) {
      timeout = window.setTimeout(() => setIsDeleting(true), 2000);
    } else if (isDeleting && displayText.length > 0) {
      timeout = window.setTimeout(() => {
        setDisplayText(currentRole.slice(0, displayText.length - 1));
      }, 40);
    } else if (isDeleting && displayText.length === 0) {
      setIsDeleting(false);
      setRoleIndex((i) => (i + 1) % roles.length);
    }

    return () => window.clearTimeout(timeout);
  }, [displayText, isDeleting, currentRole, roles.length]);

  return (
    <section id="home" className="hero">
      <div className="hero__overlay">
        <div
          className="hero__bg"
          style={{ backgroundImage: `url(${profile.heroBg})` }}
        />
      </div>
      <div className="container hero__content">
        <div className="avatar">
          <div className="avatar__shape" />
          <img className="avatar__img" src={profile.avatar} alt={profile.name} />
        </div>
        <h1 className="text-white">
          {t.heroPrefix}{' '}
          <span className="hero__typed font-weight-bold">{displayText}</span>
          <span className="hero__typed" style={{ opacity: 0.7 }}>|</span>
        </h1>
        <p>{t.heroBio}</p>
        <div className="hero__actions">
          <a href={profile.cvUrl} download className="btn btn--white">
            {t.heroDownloadCv}
          </a>
          <button
            type="button"
            className="btn btn--soft-white"
            onClick={() => scrollTo('about-me')}
          >
            {t.heroLearnMore}
          </button>
        </div>
      </div>
    </section>
  );
}
