import { useEffect, useState } from 'react';
import { useTranslation } from '../../i18n/useTranslation';

export function Loader() {
  const { t } = useTranslation();
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setHidden(true), 800);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <div className={`loader${hidden ? ' hidden' : ''}`} aria-hidden={hidden}>
      <div className="loader__spinner" role="status">
        <span className="sr-only">{t.loading}</span>
      </div>
    </div>
  );
}
