export const WA_CONFIG = {
  // Único lugar onde o número comercial é escrito (DDI + DDD + número).
  phone: '5522988353084',
  messages: {
    geral: 'Olá! Vim pelo site da Nexa e quero pedir um orçamento.',
    pagina: 'Olá! Vim pelo site da Nexa e quero um orçamento de uma página para o meu serviço.',
    google: 'Olá! Vim pelo site da Nexa e quero um orçamento para o perfil da minha empresa no Google.',
  },
};

export function getWhatsAppUrl(message: string = WA_CONFIG.messages.geral): string {
  return `https://wa.me/${WA_CONFIG.phone}?text=${encodeURIComponent(message)}`;
}

export const SITE_METADATA = {
  name: 'Nexa Digital',
  title: 'Nexa Digital: landing page e Perfil da Empresa no Google',
  description:
    'Criamos a página que apresenta seu serviço e cuidamos do perfil da sua empresa no Google e no Maps. Peça orçamento pelo WhatsApp.',
  // Único lugar onde o domínio é escrito.
  siteUrl: 'https://www.agencianexadigital.com',
  keywords: ['landing page', 'perfil da empresa no google', 'google meu negócio', 'nexa digital'],
};
