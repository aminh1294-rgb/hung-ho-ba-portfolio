import { useTranslation } from '../../i18n/useTranslation';

export function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="footer">
      <div className="shape-top">
        <svg viewBox="0 0 1000 20" preserveAspectRatio="none" fill="#1a1a2e">
          <path d="M 0 0 C 200 20 400 18 500 18 C 600 18 800 20 1000 0 L 1000 20 L 0 20 L 0 0 Z" />
        </svg>
      </div>
      <div className="container">
        <div className="footer__brand">{t.brand}</div>
        <p>{t.footerText}</p>
      </div>
    </footer>
  );
}
