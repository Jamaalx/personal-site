import ENT from '@/data/entities.json';
import press from '@/data/press';
import { SITE_URL } from '@/lib/utils';

import JsonLd from './JsonLd';

/** CollectionPage: press articles tied to the one Person @id from the seo-ops graph. */
export default function PressSchema() {
  return (
    <JsonLd
      data={{
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        '@id': `${SITE_URL}/press/#webpage`,
        url: `${SITE_URL}/press/`,
        name: 'Press about Alex Mantello',
        isPartOf: { '@id': ENT.ids.alex_site },
        about: ENT.refs.alex,
        hasPart: press.map((item) => ({
          '@type': 'Article',
          headline: item.title,
          url: item.url,
          datePublished: item.date,
          inLanguage: 'ro',
          publisher: { '@type': 'Organization', name: item.outlet },
          ...(item.kind === 'about' && { about: { '@id': ENT.ids.alex } }),
          ...(item.kind === 'quoted' && { mentions: { '@id': ENT.ids.alex } }),
          ...(item.kind === 'byline' && { author: { '@id': ENT.ids.alex } }),
        })),
      }}
    />
  );
}
