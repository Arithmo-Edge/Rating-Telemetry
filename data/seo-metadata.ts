import type { Metadata } from 'next';
import { SITE_META } from '@/data/telemetry-registry';

export type SeoImageKey =
  | 'telemetry-hero.jpg'
  | 'core-arenas.jpg'
  | 'expectation-wave.jpg'
  | 'championship-strategy.jpg'
  | 'academy-merit.jpg';

export interface PageSeoConfig {
  title: string;
  ogTitle?: string;
  description: string;
  path: string;
  image: SeoImageKey;
  imageAlt: string;
  keywords?: string[];
  ogType?: 'website' | 'article';
}

const CORE_KEYWORDS: string[] = [
  'Arithmo-Edge',
  '20-ELO',
  'Rating Telemetry Hub',
  'Olympiad Edge',
  'Rayaan Tasnim',
  'Jalees Habib',
  'Core 15 Arena ELOs',
  'Weighted 70/30 Arena ELO',
  'Overall All-Rounder ELO',
  'Championship ELO 500-Baseline Calibration',
  'Dual-Layer Academy ELO',
  'Arithmo Forge Portal #10',
  'BdMO Special Warm-Up Championship',
  'HQ Merit Ladder',
  'Anti-Farm Shield',
];

export function resolveCanonicalUrl(path = ''): string {
  const normalized = path.replace(/^\/+/, '');
  return `${SITE_META.canonicalBase}${normalized}`;
}

export function resolveOgImageUrl(image: SeoImageKey): string {
  return `${SITE_META.canonicalBase}assets/img/${image}`;
}

export function buildPageMetadata(config: PageSeoConfig): Metadata {
  const url = resolveCanonicalUrl(config.path);
  const imageUrl = resolveOgImageUrl(config.image);
  const fullTitle = config.ogTitle ?? `${config.title} | ${SITE_META.brand}`;

  return {
    title: config.title,
    description: config.description,
    keywords: config.keywords ? [...config.keywords, ...CORE_KEYWORDS] : CORE_KEYWORDS,
    alternates: {
      canonical: url,
    },
    openGraph: {
      type: config.ogType ?? 'website',
      locale: 'en_US',
      siteName: 'Arithmo-Edge Telemetry Hub',
      title: fullTitle,
      description: config.description,
      url,
      images: [
        {
          url: imageUrl,
          width: 1376,
          height: 768,
          alt: config.imageAlt,
          type: 'image/jpeg',
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      site: '@rayaantasnim',
      creator: '@rayaantasnim',
      title: fullTitle,
      description: config.description,
      images: [
        {
          url: imageUrl,
          width: 1376,
          height: 768,
          alt: config.imageAlt,
        },
      ],
    },
  };
}

export function buildCoreSchemaNodes(options: {
  pageTitle: string;
  description: string;
  path: string;
  image: SeoImageKey;
  imageCaption: string;
  breadcrumbName?: string;
  mainEntityId?: string;
  pageType?: 'WebPage' | 'CollectionPage' | 'AboutPage';
}) {
  const baseUrl = SITE_META.canonicalBase;
  const pageUrl = resolveCanonicalUrl(options.path);
  const imageUrl = resolveOgImageUrl(options.image);
  const orgId = `${baseUrl}#organization`;
  const siteId = `${baseUrl}#website`;
  const breadcrumbId = `${pageUrl}#breadcrumb`;
  const imageId = `${pageUrl}#primaryimage`;
  const pageId = `${pageUrl}#webpage`;

  const breadcrumbItems = [
    {
      '@type': 'ListItem',
      position: 1,
      name: '01. Home — Master 20-ELO Telemetry Hub',
      item: baseUrl,
    },
  ];

  if (options.path) {
    breadcrumbItems.push({
      '@type': 'ListItem',
      position: 2,
      name: options.breadcrumbName ?? options.pageTitle,
      item: pageUrl,
    });
  }

  return {
    orgId,
    siteId,
    pageId,
    imageId,
    breadcrumbId,
    pageUrl,
    imageUrl,
    nodes: [
      {
        '@type': 'Organization',
        '@id': orgId,
        name: 'Olympiad Edge — Arithmo-Edge',
        alternateName: 'Arithmo-Edge',
        url: baseUrl,
        foundingDate: '2026',
        logo: {
          '@type': 'ImageObject',
          url: `${baseUrl}assets/img/favicon.svg`,
        },
        sameAs: [
          SITE_META.sourceRepo,
          SITE_META.sisterPortals[0].url,
          SITE_META.sisterPortals[1].url,
        ],
        founder: SITE_META.founders.map((f) => ({
          '@type': 'Person',
          name: f.name,
          alternateName: f.handle,
          jobTitle: f.role,
        })),
      },
      {
        '@type': 'WebSite',
        '@id': siteId,
        name: SITE_META.hubTitle,
        alternateName: 'Arithmo-Edge 20-ELO Rating Telemetry',
        url: baseUrl,
        description:
          'Official Arithmo-Edge 20-ELO Rating Telemetry Hub powered by Olympiad Edge across 20 non-monotonic tracks and 100 Canonical Ranks.',
        inLanguage: 'en-US',
        publisher: {
          '@id': orgId,
        },
      },
      {
        '@type': 'ImageObject',
        '@id': imageId,
        url: imageUrl,
        contentUrl: imageUrl,
        width: 1376,
        height: 768,
        caption: options.imageCaption,
      },
      {
        '@type': 'BreadcrumbList',
        '@id': breadcrumbId,
        itemListElement: breadcrumbItems,
      },
      {
        '@type': options.pageType ?? 'WebPage',
        '@id': pageId,
        url: pageUrl,
        name: options.pageTitle,
        description: options.description,
        inLanguage: 'en-US',
        datePublished: '2026-12-05',
        dateModified: '2026-12-07',
        isPartOf: {
          '@id': siteId,
        },
        about: {
          '@id': orgId,
        },
        publisher: {
          '@id': orgId,
        },
        primaryImageOfPage: {
          '@id': imageId,
        },
        breadcrumb: {
          '@id': breadcrumbId,
        },
        ...(options.mainEntityId ? { mainEntity: { '@id': options.mainEntityId } } : {}),
      },
    ],
  };
}
