import React from 'react';
import { SITE_METADATA, WA_CONFIG } from '@/lib/constants';

export default function StructuredData() {
  const { siteUrl, name, description } = SITE_METADATA;
  const organization = { '@id': `${siteUrl}/#organization` };

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        ...organization,
        name,
        url: `${siteUrl}/`,
        logo: `${siteUrl}/logo-nexa.png`,
        description,
        contactPoint: {
          '@type': 'ContactPoint',
          telephone: `+${WA_CONFIG.phone}`,
          contactType: 'sales',
          availableLanguage: 'Portuguese',
        },
      },
      {
        '@type': 'WebSite',
        '@id': `${siteUrl}/#website`,
        url: `${siteUrl}/`,
        name,
        publisher: organization,
        inLanguage: 'pt-BR',
      },
      {
        '@type': 'Service',
        '@id': `${siteUrl}/#landing-page`,
        name: 'Criação e manutenção de landing pages',
        provider: organization,
      },
      {
        '@type': 'Service',
        '@id': `${siteUrl}/#perfil-google`,
        name: 'Criação e gestão do Perfil da Empresa no Google',
        provider: organization,
      },
    ],
  };

  return (
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
  );
}
