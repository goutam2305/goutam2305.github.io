import { useState } from 'react';
import { DiscordLogo } from '@phosphor-icons/react/dist/csr/DiscordLogo';
import { YoutubeLogo } from '@phosphor-icons/react/dist/csr/YoutubeLogo';
import { PaperPlaneTilt } from '@phosphor-icons/react/dist/csr/PaperPlaneTilt';
import { contactTopics, site } from '../site';

export function ContactPage({ topic: initialTopic }) {
  const [state, setState] = useState('idle'); // idle | sending | sent | error
  const ready = Boolean(site.web3formsKey);
  const submit = async (event) => {
    event.preventDefault();
    if (!ready || state === 'sending') return;
    const form = new FormData(event.currentTarget);
    if (form.get('botcheck')) return; // Bots fill the hidden field; people never see it.
    const topic = form.get('topic');
    setState('sending');
    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: site.web3formsKey,
          subject: `GOUTAM Lab contact: ${topic}`,
          from_name: 'GOUTAM Lab website',
          name: form.get('name'), email: form.get('email'), topic, message: form.get('message'),
        }),
      });
      const result = await response.json().catch(() => ({}));
      setState(response.ok && result.success !== false ? 'sent' : 'error');
    } catch { setState('error'); }
  };
  return (
    <article className="contact-page">
      <header className="contact-hero">
        <p className="eyebrow">Contact</p>
        <h1>Say hello.</h1>
        <p className="project-lead">Questions, ideas, a collaboration or a bug you found: send a message and I will get back to you by email.</p>
      </header>
      <div className="contact-layout">
        {state === 'sent' ? (
          <div className="contact-sent" role="status"><h2>Message sent. Thank you!</h2><p>I will reply to the email address you gave.</p><button className="text-button" type="button" onClick={() => setState('idle')}>Send another message</button></div>
        ) : (
          <form className="contact-form" onSubmit={submit} aria-describedby={ready ? undefined : 'contact-not-ready'}>
            <label>Your name<input name="name" autoComplete="name" required maxLength={120} /></label>
            <label>Your email<input name="email" type="email" autoComplete="email" required maxLength={200} /></label>
            <label>Topic<select name="topic" defaultValue={initialTopic || contactTopics[0]}>{contactTopics.map((topic) => <option key={topic}>{topic}</option>)}</select></label>
            <label>Message<textarea placeholder={initialTopic ? 'Which browser did you use? What did you try, what did you expect and what happened? Please leave out private artwork.' : undefined} name="message" required rows={7} maxLength={5000} /></label>
            <input className="contact-trap" type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" aria-hidden="true" />
            {!ready && <p className="contact-note" id="contact-not-ready">The form opens very soon. Until then, reach me on Discord.</p>}
            {state === 'error' && <p className="contact-note contact-error" role="alert">The message could not be sent. Please try again, or reach me on Discord.</p>}
            <button className="primary-button" type="submit" disabled={!ready || state === 'sending'}><PaperPlaneTilt size={20} aria-hidden="true" /> {state === 'sending' ? 'Sending…' : 'Send message'}</button>
          </form>
        )}
        <aside className="contact-side" aria-label="Other ways to reach GOUTAM Lab">
          <div><h2>Help with a product</h2><p>The fastest answers are on Discord, where every product has its own help channel and step-by-step guides.</p>
            <a className="documentation-button" href={site.discordUrl} target="_blank" rel="noopener noreferrer"><DiscordLogo size={20} aria-hidden="true" /> Join the Discord</a></div>
          <div><h2>Videos and tutorials</h2><p>Overviews and how-tos for every tool.</p>
            <a className="documentation-button" href={site.youtubeUrl} target="_blank" rel="noopener noreferrer"><YoutubeLogo size={20} aria-hidden="true" /> YouTube channel</a></div>
        </aside>
      </div>
    </article>
  );
}
