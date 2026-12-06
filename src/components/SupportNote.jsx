import { Coffee } from '@phosphor-icons/react/dist/csr/Coffee';
import { site } from '../site';

// A quiet, optional Ko-fi note. Only for free tools, the About page and the footer, never next to paid products.
export function SupportNote({ title = 'Like the free tools?', text = 'They stay free. If one saves you time, you can buy me a coffee. Totally optional, and thank you either way.', className = '' }) {
  if (!site.kofiUrl) return null;
  return (
    <aside className={`support-coffee ${className}`.trim()} aria-label="Support GOUTAM Lab">
      <Coffee size={26} weight="duotone" aria-hidden="true" />
      <div><h2>{title}</h2><p>{text}</p></div>
      <a className="documentation-button coffee-button" href={site.kofiUrl} target="_blank" rel="noopener noreferrer">Buy me a coffee</a>
    </aside>
  );
}
