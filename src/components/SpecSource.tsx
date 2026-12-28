import type { Product } from '../data/types';
import sources from '../data/sources.json';

interface Source {
  d: string; // date checked
  l: [string, string][]; // label, link
  n?: string; // what to know about the figures
}
const SOURCES = sources as unknown as Record<string, Source>;

const when = (iso: string) => new Date(`${iso}T12:00:00`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });

/** The date a product's specs were last checked against a source, or null if they haven't been. */
export const checkedOn = (p: Product) => (SOURCES[p.id] ? when(SOURCES[p.id].d) : null);

/** Opens a report on the project's public GitHub page, already filled in. Nothing is sent until the visitor submits it there. */
export function reportUrl(items: Product[] = []) {
  const names = items.map((p) => `${p.brand} ${p.model}`).join(', ');
  const pages = items.map((p) => `https://zeenstrusts.github.io/spec-shootout/#/p/${p.id}`).join('\n');
  const body = [names ? `Product: ${names}\n${pages}` : 'Product or page:', 'What is wrong:', 'What it should be:', 'A link that shows the right figure (maker’s page, manual or review):'].join('\n\n') + '\n';
  return `https://github.com/ZEENSTRUSTS/spec-shootout/issues/new?title=${encodeURIComponent(names ? `Wrong spec: ${names}` : 'Wrong spec')}&body=${encodeURIComponent(body)}`;
}

/** Where a product's specs come from, when they were checked, and a way to tell us when something is wrong. */
export function SpecSource({ product }: { product: Product }) {
  const s = SOURCES[product.id];
  return (
    <div className={`spec-src ${s ? '' : 'unchecked'}`}>
      <div>
        {s ? (
          <>
            <p>
              <b>Specs checked {when(s.d)}.</b> Sources:{' '}
              {s.l.map(([label, url], i) => (
                <span key={url}>
                  {i > 0 && ', '}
                  <a href={url} target="_blank" rel="noreferrer">
                    {label}
                  </a>
                </span>
              ))}
            </p>
            {s.n && <p className="muted">{s.n}</p>}
          </>
        ) : (
          <p>
            <b>Not checked against a source yet.</b> Compare these specs with the maker’s page before you buy.
          </p>
        )}
      </div>
      <a className="btn ghost" href={reportUrl([product])} target="_blank" rel="noreferrer">
        Report a mistake
      </a>
    </div>
  );
}

/** One line for side-by-sides: which of these products had their specs checked, and when. */
export function specDates(items: Product[]): string {
  const dates = items.map(checkedOn);
  if (dates.every((d) => !d)) return 'These specs haven’t been checked against a source yet.';
  if (dates.every((d) => d === dates[0])) return `Specs checked ${dates[0]}.`;
  return `${items.map((p, i) => `${p.model}: ${dates[i] ? `specs checked ${dates[i]}` : 'not checked against a source yet'}`).join(' · ')}.`;
}
