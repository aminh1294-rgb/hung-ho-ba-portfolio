import { FormEvent, useState } from 'react';
import { profile } from '../../i18n/types';
import { useTranslation } from '../../i18n/useTranslation';

export function Contact() {
  const { t } = useTranslation();
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const name = (form.elements.namedItem('name') as HTMLInputElement).value.trim();
    const email = (form.elements.namedItem('email') as HTMLInputElement).value.trim();
    const message = (form.elements.namedItem('message') as HTMLTextAreaElement).value.trim();

    if (!name || !email || !message) {
      setError(t.formError);
      setSuccess('');
      return;
    }

    setError('');
    setSuccess(t.formSuccess);
    form.reset();
  };

  return (
    <section id="contact" className="contact">
      <div className="container">
        <div className="text-center" style={{ maxWidth: 700, margin: '0 auto 3rem' }}>
          <h2>{t.contactTitle}</h2>
          <p>{t.contactDesc}</p>
        </div>

        <div className="contact-info-grid">
          <div>
            <div className="contact-icon" aria-hidden="true">📱</div>
            <p>
              <strong>{t.contactPhone}</strong>
              <br />
              <a href={`tel:${profile.phone}`}>{profile.phone}</a>
            </p>
          </div>
          <div>
            <div className="contact-icon" aria-hidden="true">📍</div>
            <p>
              <strong>{t.contactAddress}</strong>
              <br />
              {profile.location}
            </p>
          </div>
          <div>
            <div className="contact-icon" aria-hidden="true">✉️</div>
            <p>
              <strong>{t.contactEmail}</strong>
              <br />
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
            </p>
          </div>
        </div>

        <hr className="contact-divider" />

        <form className="contact-form" onSubmit={handleSubmit} noValidate>
          <div className="form-row">
            <input type="text" name="name" placeholder={t.formName} aria-label={t.formName} />
            <input type="email" name="email" placeholder={t.formEmail} aria-label={t.formEmail} />
          </div>
          <input type="text" name="subject" placeholder={t.formSubject} aria-label={t.formSubject} style={{ marginBottom: '1.25rem', width: '100%' }} />
          <textarea name="message" placeholder={t.formMessage} aria-label={t.formMessage} />
          {error && <p className="form-message form-message--error">{error}</p>}
          {success && <p className="form-message form-message--success">{success}</p>}
          <button type="submit" className="btn btn--primary">
            {t.formSubmit}
          </button>
        </form>
      </div>
    </section>
  );
}
