'use client';

import { useState } from 'react';

type Errors = Partial<Record<'name' | 'email' | 'message', string>>;

/**
 * No backend and no third-party processor: on submit the form validates input
 * and opens the visitor's email client with the message pre-filled.
 */
export function ContactForm({ to }: { to: string }) {
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState('');

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const name = String(fd.get('name') || '').trim();
    const email = String(fd.get('email') || '').trim();
    const subject = String(fd.get('subject') || '').trim();
    const message = String(fd.get('message') || '').trim();
    const next: Errors = {};
    if (name.length < 2) next.name = 'Please enter your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) next.email = 'Please enter a valid email address.';
    if (message.length < 10) next.message = 'Please write a message of at least 10 characters.';
    setErrors(next);
    if (Object.keys(next).length) {
      setStatus('Please correct the highlighted fields.');
      const first = e.currentTarget.querySelector<HTMLElement>(`[name="${Object.keys(next)[0]}"]`);
      first?.focus();
      return;
    }
    const body = `${message}\n\n— ${name}\n${email}`;
    const href = `mailto:${to}?subject=${encodeURIComponent(subject || `Message from ${name}`)}&body=${encodeURIComponent(body)}`;
    window.location.href = href;
    setStatus(`Your email app should open with the message ready to send. If it doesn’t, write to ${to}.`);
  }

  const field = (id: keyof Errors) => ({
    'aria-invalid': errors[id] ? true : undefined,
    'aria-describedby': errors[id] ? `${id}-error` : undefined,
  });

  return (
    <form className="form" noValidate onSubmit={onSubmit} aria-labelledby="form-title">
      <h2 id="form-title" style={{ fontSize: 'var(--step-2)', margin: 0 }}>
        Send a message
      </h2>
      <div className="field" data-invalid={!!errors.name}>
        <label htmlFor="name">Name</label>
        <input id="name" name="name" type="text" autoComplete="name" required {...field('name')} />
        {errors.name ? (
          <p className="field__error" id="name-error">
            {errors.name}
          </p>
        ) : null}
      </div>
      <div className="field" data-invalid={!!errors.email}>
        <label htmlFor="email">Email</label>
        <input id="email" name="email" type="email" autoComplete="email" inputMode="email" required {...field('email')} />
        {errors.email ? (
          <p className="field__error" id="email-error">
            {errors.email}
          </p>
        ) : null}
      </div>
      <div className="field">
        <label htmlFor="subject">
          Subject <span className="muted">(optional)</span>
        </label>
        <input id="subject" name="subject" type="text" />
      </div>
      <div className="field" data-invalid={!!errors.message}>
        <label htmlFor="message">Message</label>
        <textarea id="message" name="message" required {...field('message')} />
        {errors.message ? (
          <p className="field__error" id="message-error">
            {errors.message}
          </p>
        ) : null}
      </div>
      <div>
        <button type="submit" className="btn">
          Compose email
        </button>
        <p className="field__hint" style={{ marginTop: 'var(--space-3)' }}>
          Opens your email app with the message pre-filled — nothing is stored on this site.
        </p>
      </div>
      <p className="form__status" role="status" aria-live="polite">
        {status}
      </p>
    </form>
  );
}
