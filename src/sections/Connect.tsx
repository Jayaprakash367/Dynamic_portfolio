import { useState, type FormEvent } from 'react';
import { ArrowUpRight, Github, Mail } from 'lucide-react';
import { contactFormId, profile } from '../data/collection';

export default function Connect() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>(
    'idle',
  );
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === 'sending') return;
    const form = event.currentTarget;
    const fields = new FormData(form);
    fields.set('access_key', contactFormId);
    fields.set('from_name', 'Portfolio contact');
    setStatus('sending');
    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: fields,
        headers: { Accept: 'application/json' },
      });
      if (!response.ok || !(await response.json()).success)
        throw new Error('Submission failed');
      setStatus('sent');
      form.reset();
    } catch {
      setStatus('error');
    }
  }
  return (
    <section id="contact" className="connect">
      <div className="wrap connect-grid">
        <div>
          <p className="eyebrow">
            <b />
            Get in touch
          </p>
          <h2>
            Let’s build
            <br />
            <em>something.</em>
          </h2>
          <p>
            Have a project in mind, a role to talk about, or feedback on my
            work? I’d love to hear from you.
          </p>
          <a className="contact-link" href={'mailto:' + profile.email}>
            <Mail size={17} />
            {profile.email}
            <ArrowUpRight size={15} />
          </a>
          <a
            className="contact-link"
            href={profile.github}
            target="_blank"
            rel="noreferrer"
          >
            <Github size={17} /> GitHub <ArrowUpRight size={15} />
          </a>
        </div>
        <form onSubmit={submit}>
          <div className="form-pair">
            <label>
              Your name
              <input name="name" autoComplete="name" required />
            </label>
            <label>
              Email address
              <input type="email" name="email" autoComplete="email" required />
            </label>
          </div>
          <label>
            Subject
            <input name="subject" required />
          </label>
          <label>
            Message
            <textarea name="message" rows={3} required />
          </label>
          <button className="primary-button" disabled={status === 'sending'}>
            {status === 'sending' ? 'Sending…' : 'Send message'}
            <ArrowUpRight size={17} />
          </button>
          <p className="form-status" role="status">
            {status === 'sent'
              ? 'Thanks for reaching out. Your message was sent.'
              : status === 'error'
                ? 'Your message couldn’t be sent. Please try again or use the email link.'
                : ''}
          </p>
        </form>
      </div>
    </section>
  );
}
