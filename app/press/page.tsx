import type { Metadata } from 'next';
import Link from 'next/link';

import { BreadcrumbSchema, PressSchema } from '@/components/Schema';
import PageWrapper from '@/components/Template/PageWrapper';
import press, { type PressKind } from '@/data/press';
import { createPageMetadata } from '@/lib/metadata';
import { formatDate } from '@/lib/utils';

export const metadata: Metadata = createPageMetadata({
  title: 'Press — Interviews, Quotes & Coverage',
  description:
    'Articles and interviews about Alex Mantello, founder of ZED-ZEN and HoReCaOS, and press coverage of the products and studies behind them.',
  path: '/press/',
});

const sections: { kind: PressKind; title: string }[] = [
  { kind: 'about', title: 'Interviews and profiles' },
  { kind: 'quoted', title: 'Quoted in the press' },
  { kind: 'work', title: 'Coverage of my work' },
  { kind: 'byline', title: 'Written by me' },
];

export default function PressPage() {
  return (
    <PageWrapper>
      <BreadcrumbSchema name="Press" path="/press/" />
      <PressSchema />
      <section className="press-page">
        <header className="press-header">
          <h1 className="page-title">Press</h1>
          <p className="page-subtitle">
            Alex Mantello is the founder of ZED-ZEN and HoReCaOS. Articles are
            in Romanian, with a short English summary for each.
          </p>
        </header>

        {sections.map(({ kind, title }) => {
          const items = press.filter((item) => item.kind === kind);
          if (items.length === 0) return null;
          return (
            <section key={kind} className="press-section">
              <h2 className="press-section-title">{title}</h2>
              <ul className="press-list">
                {items.map((item) => (
                  <li key={item.url} className="press-item">
                    <p className="press-meta">
                      {item.outlet} ·{' '}
                      <time dateTime={item.date}>
                        {item.date.length === 4
                          ? item.date
                          : formatDate(item.date)}
                      </time>
                    </p>
                    <h3 className="press-item-title" lang="ro">
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {item.title}
                      </a>
                    </h3>
                    <p className="press-item-summary">{item.summary}</p>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}

        <footer className="press-cta">
          <h2 className="press-cta-title">Writing about HoReCa or AI?</h2>
          <p className="press-cta-text">
            I can share data on Romanian restaurants, delivery and public-sector
            pay, or give a quote on short notice.
          </p>
          <Link href="/contact" className="button button-primary">
            Get in Touch
          </Link>
        </footer>
      </section>
    </PageWrapper>
  );
}
