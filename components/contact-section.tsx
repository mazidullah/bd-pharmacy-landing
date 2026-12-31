'use client';

import { useState, type FormEvent } from 'react';
import { CheckIcon, MailIcon, PhoneIcon, SendIcon, WhatsAppIcon } from '@/components/icons';
import { DEVELOPER } from '@/lib/site';
import type { SiteContent } from '@/lib/content';
import { isContactFormConfigured, submitContactMessage } from '@/lib/supabase';

type Status = 'idle' | 'sending' | 'success' | 'error';

export function ContactSection({ content }: { content: SiteContent }) {
  const { contact, locale } = content;
  const f = contact.form;
  const dev = contact.developer;
  const configured = isContactFormConfigured();

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [website, setWebsite] = useState('');
  const [status, setStatus] = useState<Status>('idle');
  const [error, setError] = useState('');

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === 'sending') return;

    const trimmedName = name.trim();
    const trimmedPhone = phone.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    // Honeypot: bots that fill every field are silently ignored.
    if (website.trim() !== '') {
      setStatus('success');
      return;
    }

    if (!trimmedName || !trimmedPhone || !trimmedMessage) {
      setError(f.validation);
      setStatus('error');
      return;
    }
    if (!configured) {
      setError(f.notConfigured);
      setStatus('error');
      return;
    }

    setStatus('sending');
    setError('');
    try {
      await submitContactMessage({
        name: trimmedName,
        phone: trimmedPhone,
        email: trimmedEmail || null,
        message: trimmedMessage,
        locale,
      });
      setName('');
      setPhone('');
      setEmail('');
      setMessage('');
      setStatus('success');
    } catch {
      setError(f.error);
      setStatus('error');
    }
  }

  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">{contact.eyebrow}</span>
          <h2>{contact.title}</h2>
          <p>{contact.lede}</p>
        </div>

        <div className="contact-grid">
          <form className="contact-card contact-form" onSubmit={(e) => void handleSubmit(e)} aria-label={contact.formAria}>
            {status === 'success' && (
              <div className="contact-alert contact-alert-success" role="status" aria-live="polite">
                <CheckIcon />
                <div>
                  <strong>{f.successTitle}</strong>
                  <span>{f.successBody}</span>
                </div>
              </div>
            )}
            {status === 'error' && (
              <div className="contact-alert contact-alert-error" role="alert">
                <MailIcon />
                <div>
                  <strong>{f.errorTitle}</strong>
                  <span>{error}</span>
                </div>
              </div>
            )}
            {!configured && status !== 'error' && (
              <div className="contact-alert contact-alert-info" role="note">
                <MailIcon />
                <div>
                  <span>{f.notConfigured}</span>
                </div>
              </div>
            )}

            <div className="contact-form-grid">
              <div className="contact-field">
                <label htmlFor="contact-name">{f.name}</label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  maxLength={120}
                  placeholder={f.namePlaceholder}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>
              <div className="contact-field">
                <label htmlFor="contact-phone">{f.phone}</label>
                <input
                  id="contact-phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  required
                  maxLength={30}
                  placeholder={f.phonePlaceholder}
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </div>
              <div className="contact-field contact-field-full">
                <label htmlFor="contact-email">{f.email}</label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  maxLength={200}
                  placeholder={f.emailPlaceholder}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
              <div className="contact-field contact-field-full">
                <label htmlFor="contact-message">{f.message}</label>
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  maxLength={4000}
                  rows={5}
                  placeholder={f.messagePlaceholder}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                />
              </div>
              <div className="contact-hp" aria-hidden="true">
                <label htmlFor="contact-website">Website</label>
                <input
                  id="contact-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                />
              </div>
            </div>

            <div className="contact-actions">
              <button className="btn btn-primary btn-lg" type="submit" disabled={status === 'sending'}>
                <SendIcon />
                {status === 'sending' ? f.sending : f.submit}
              </button>
              <span className="contact-note">{f.note}</span>
            </div>
          </form>

          <aside className="dev-card" aria-label={dev.eyebrow}>
            <div className="dev-head">
              <img
                className="dev-photo"
                src={DEVELOPER.photo}
                alt={DEVELOPER.name}
                width={96}
                height={96}
              />
              <div>
                <span className="eyebrow">{dev.eyebrow}</span>
                <h3>{DEVELOPER.name}</h3>
                <p className="dev-role">{dev.role}</p>
              </div>
            </div>
            <p className="dev-availability">{dev.availability}</p>
            <dl className="dev-facts">
              <div>
                <dt>{dev.nameLabel}</dt>
                <dd>{DEVELOPER.name}</dd>
              </div>
              <div>
                <dt>{dev.phoneLabel}</dt>
                <dd>
                  <a href={DEVELOPER.phoneHref}>{DEVELOPER.phoneDisplay}</a>
                </dd>
              </div>
            </dl>
            <div className="dev-actions">
              <a
                className="btn btn-primary"
                href={DEVELOPER.whatsappUrl}
                target="_blank"
                rel="noreferrer"
              >
                <WhatsAppIcon />
                {dev.whatsapp}
              </a>
              <a className="btn btn-ghost" href={DEVELOPER.phoneHref}>
                <PhoneIcon />
                {dev.call}
              </a>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
