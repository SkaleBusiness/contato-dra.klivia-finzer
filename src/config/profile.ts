export interface BioActionItem {
  id: 'whatsapp' | 'location' | 'reviews';
  title: string;
  subtitle: string;
  href: string;
  variant: 'champagne' | 'glass';
  analyticsEvent: string;
}

const WHATSAPP_NUMBER = '556492174847';
const WHATSAPP_MESSAGE =
  'Olá, vim pelo instagram e quero agendar uma consulta com a Dra. Klivia Finzer.';

export const PROFILE_DATA = {
  fullName: 'DRA. KLÍVIA FINZER',
  specialty: 'DERMATOLOGISTA',
  location: 'Rio Verde – GO',
  // Preencher quando os números oficiais forem fornecidos (nunca exibir valores fictícios)
  crm: '',
  rqe: '',
  positioningQuote:
    'Ciência, tecnologia e naturalidade em cada cuidado com a sua pele.',
  heroImage: '/assets/aistudio/image_01a292bb.png',
  heroAlt: 'Dra. Klívia Finzer – Médica Dermatologista em Rio Verde – GO',
  footerTitle: 'Dra. Klívia Finzer | Dermatologista',
  footerRights: 'Todos os direitos reservados.',
} as const;

export const BIO_ACTIONS: BioActionItem[] = [
  {
    id: 'whatsapp',
    title: 'Agende sua consulta',
    subtitle: 'Atendimento pelo WhatsApp',
    href: `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`,
    variant: 'champagne',
    analyticsEvent: 'click_agendamento_whatsapp',
  },
  {
    id: 'location',
    title: 'Localização da clínica',
    subtitle: 'Veja como chegar',
    href: 'https://maps.app.goo.gl/HgJ9HrvgELvCuWtZA',
    variant: 'glass',
    analyticsEvent: 'click_localizacao_clinica',
  },
  {
    id: 'reviews',
    title: 'Avalie meu atendimento',
    subtitle: 'Compartilhe sua experiência no Google',
    href: 'https://search.google.com/local/writereview?placeid=ChIJWxrC8BDbYZMRWa10B1vvsgc',
    variant: 'glass',
    analyticsEvent: 'click_avaliacao_google',
  },
];

export const SKALE_MARKETING = {
  logoPath: '/assets/aistudio/logomarca_skale_ef9afbc7.png',
  message: 'Gestão de Tráfego pago e elaboração por Skale Marketing',
  instagramHandle: '@skale.business',
  instagramUrl: 'https://www.instagram.com/skale.business/',
} as const;
