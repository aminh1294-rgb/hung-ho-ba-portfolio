import { useEffect, useState } from 'react';
import { navItems, profile } from '../../i18n/types';
import { useApp } from '../../context/AppContext';
import { useTranslation } from '../../i18n/useTranslation';

export function Navbar() {
  const {
    mobileMenuOpen,
    setMobileMenuOpen,
    navbarLight,
    setNavbarLight,
    locale,
    setLocale,
    scrollTo,
  } = useApp();
  const { t } = useTranslation();

  useEffect(() => {
    const onScroll = () => setNavbarLight(window.scrollY > 60);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [setNavbarLight]);

  return (
    <>
      <nav className={`navbar${navbarLight ? ' navbar--light' : ' navbar--dark'}`}>
        <div className="container navbar__inner">
          <a
            href="#home"
            className="navbar__brand"
            onClick={(e) => {
              e.preventDefault();
              scrollTo('home');
            }}
          >
            {t.brand}
          </a>

          <div className="navbar__nav">
            <ul className="navbar__links">
              {navItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo(item.id);
                    }}
                  >
                    {t[item.labelKey]}
                  </a>
                </li>
              ))}
            </ul>

            <div className="navbar__actions">
              <div className="lang-switch" role="group" aria-label="Language">
                <button
                  type="button"
                  className={locale === 'vi' ? 'active' : ''}
                  onClick={() => setLocale('vi')}
                >
                  VI
                </button>
                <button
                  type="button"
                  className={locale === 'en' ? 'active' : ''}
                  onClick={() => setLocale('en')}
                >
                  EN
                </button>
              </div>
              <a href={profile.cvUrl} download className="btn btn--primary">
                {t.navDownloadCv}
              </a>
              <button
                type="button"
                className="navbar__burger"
                aria-label="Menu"
                aria-expanded={mobileMenuOpen}
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              >
                <span />
                <span />
                <span />
              </button>
            </div>
          </div>
        </div>
      </nav>

      <div className={`mobile-menu${mobileMenuOpen ? ' open' : ''}`}>
        {navItems.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            onClick={(e) => {
              e.preventDefault();
              scrollTo(item.id);
            }}
          >
            {t[item.labelKey]}
          </a>
        ))}
        <div className="lang-switch" style={{ marginTop: '1rem', width: 'fit-content' }}>
          <button type="button" className={locale === 'vi' ? 'active' : ''} onClick={() => setLocale('vi')}>VI</button>
          <button type="button" className={locale === 'en' ? 'active' : ''} onClick={() => setLocale('en')}>EN</button>
        </div>
        <a href={profile.cvUrl} download className="btn btn--primary" style={{ marginTop: '1rem', display: 'inline-flex' }}>
          {t.navDownloadCv}
        </a>
      </div>
    </>
  );
}

export function BackToTop() {
  const { scrollTo } = useApp();
  const { t } = useTranslation();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <button
      type="button"
      className={`btn btn--primary btn--icon${visible ? ' visible' : ''}`}
      aria-label={t.backToTop}
      onClick={() => scrollTo('home')}
    >
      ↑
    </button>
  );
}
