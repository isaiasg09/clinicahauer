/**
 * Dados reais da Clínica Veterinária Hauer (Curitiba - PR).
 * Nota de integridade: os campos `ifood` e `anota_ai` do JSON bruto apontavam para
 * uma URL de terceiro incorreta (`subway-hauer`), por isso foram definidos como `null`
 * para não exibir links de outro estabelecimento.
 */
export const siteData = {
  nome: 'Clínica Veterinária Hauer',
  nomeCurto: 'Veterinária Hauer',
  nicho: 'Pet Shop',
  endereco: 'R. Prof. João Soares Barcelos, 2291 - Hauer, Curitiba - PR, 81670-080, Brasil',
  enderecoCurto: 'R. Prof. João Soares Barcelos, 2291 — Hauer, Curitiba - PR',
  cep: '81670-080',
  bairro: 'Hauer',
  cidade: 'Curitiba',
  estado: 'PR',
  link_google_maps:
    'https://maps.google.com/?cid=244452606199031884&g_mp=CiVnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLkdldFBsYWNlEAIYBCAA',
  telefone: '(41) 3276-7137',
  telefone_internacional: '+55 41 3276-7137',
  link_whatsapp: 'https://wa.me/554132767137',
  nota: 4.7,
  total_avaliacoes: 210,
  instagram: 'https://www.instagram.com/clinicaveterinariahauer/',
  instagramHandle: '@clinicaveterinariahauer',
  ifood: null,
  anota_ai: null,
  horario_funcionamento: [
    'segunda-feira: 08:00\u2009–\u200919:00',
    'terça-feira: 08:00\u2009–\u200919:00',
    'quarta-feira: 08:00\u2009–\u200919:00',
    'quinta-feira: 08:00\u2009–\u200919:00',
    'sexta-feira: 08:00\u2009–\u200919:00',
    'sábado: 08:00\u2009–\u200917:00',
    'domingo: Fechado',
  ],
  avaliacoes: [
    {
      autor: 'Kelly Cristine Ferrari (Kit Kat.)',
      nota: 5,
      texto:
        'Hoje levei minha gata para tomar as vacinas anuais. Esta foi a primeira clínica em Curitiba que vim. O atendimento so Dr é muito bom. Boas dicas. O atendimento da clínica em geral foi muito bom. A clínica é bem localizada no Hauer. Valores acessíveis.',
    },
    {
      autor: 'Marcos Silva',
      nota: 5,
      texto:
        'Boa tarde serviços de qualidade. Pessoas qualificados para tratar da minha cachorra kihara.parabens.pelos serviços. Super indicado essa clínica...',
    },
    {
      autor: 'Jorge Sales',
      nota: 5,
      texto:
        'Pet Shop e clínica veterinária, banho e tosa, rações, etc. preço justo, serviços e atendimento excelentes',
    },
  ],
  fotos: [
    {
      titulo: 'Foto Google Maps 1',
      url: 'https://lh3.googleusercontent.com/grass-cs/AABkmLeY4dm6NEdPJ2oc60mQNK6YKFSRTWNeZUE186EjmwS8UUZz3IQ1RZahJLgptupEy2lptJTQpwu4u7X1Z2Uz_OmzcrQ7BkI5KvUsBzJ0YtyF-e0bEUTkSS4QzBDBXbLxSmGoLVTD=s4800-w816-h612',
      alt: 'Ambiente acolhedor e fachada da Clínica Veterinária Hauer no bairro Hauer em Curitiba',
      aspect: '4/3',
    },
    {
      titulo: 'Foto Google Maps 2',
      url: 'https://lh3.googleusercontent.com/grass-cs/AABkmLdeQt4KJeRk-ZqqBc_lDe2ZAHMHojDMAY0uIT6cuVivhDZebvWlnRcWsa-6nQ6Pb5JMM81YeQ9FTRX9YRf55iytBYb7rhu8WVIXpK7qms-doQxKv_ifmfDwIEOX42VfIqirC7b3=s4800-w1080-h1080',
      alt: 'Espaço limpo e equipe preparada para o cuidado de cães e gatos na Clínica Veterinária Hauer',
      aspect: '1/1',
    },
    {
      titulo: 'Foto Google Maps 3',
      url: 'https://lh3.googleusercontent.com/grass-cs/AABkmLelCIFI_2dF4rr2a-PSHCsPxIL9RCL_7AI5Lh6oSLU4z--x05x0kPdhU3HGntFpxY2WBsP_W-7k0AgzpHqWugs4dVvl1YaHN8_keQDvlfHNxI5hVoNjnrSvxAPmVKpnmGbPhatk=s4800-w816-h612',
      alt: 'Estrutura completa de Pet Shop, clínica veterinária, banho e tosa e rações no Hauer',
      aspect: '4/3',
    },
    {
      titulo: 'Foto Google Maps 4',
      url: 'https://lh3.googleusercontent.com/grass-cs/AABkmLcsUw-zXj4-gWzZedp5yykVFcqVzdXHl5BuLibKanEFvdtiRxmJtSD960OEOufIpYaeZd6bMJdUUwnCpq_WzKmZFh3Tc37txLj_ukmkw8ZWO028xj_h8qAnZuVcKaTQmGcGDig1=s4800-w1080-h1080',
      alt: 'Atendimento veterinário humanizado e tranquilo durante consultas e vacinas na Clínica Hauer',
      aspect: '1/1',
    },
    {
      titulo: 'Foto Google Maps 5',
      url: 'https://lh3.googleusercontent.com/grass-cs/AABkmLewio72NAm2pXOWg4Cx4gSJGz_SQi2bolsw2L5yvWp01CchUKd7SMtQ_YMMIGLagXxctgD2rKl9AQ3p3aO3zFrJYPe3GH1VXhqt4D6VT8zt7_BK2WvIA3ofJEqSo42D8gL4gLobHA=s4800-w1080-h1080',
      alt: 'Localização acessível na Rua Professor João Soares Barcelos no bairro Hauer, Curitiba',
      aspect: '1/1',
    },
    {
      titulo: 'Foto Google Maps 6',
      url: 'https://lh3.googleusercontent.com/grass-cs/AABkmLfBoDnu_MLjN-iFP8crxDqgZLRhG-XPGpoyfCS3QR0FvTqaAxdKaF5FWdeZ2QzTU1iSTeN4Q-u6gX6_AGjc2UHYbcE12pwzOT94X8N75VRXSwiOdwdPlVzqyQfn5pS5vl-edcU=s4800-w1080-h1080',
      alt: 'Cuidado dedicado e confiança reconhecida com nota 4,7 estrelas pelos tutores de Curitiba',
      aspect: '1/1',
    },
  ],
  imagensEditoriais: {
    heroDog: {
      url: '/hero-dog-portrait.jpg',
      alt: 'Cachorro saudável com leve inclinação curiosa de cabeça em luz natural suave',
    },
    petCare: {
      url: '/pet-care-portrait.jpg',
      alt: 'Gato e cachorro tranquilos lado a lado em ambiente claro e acolhedor',
    },
  },
  guiaCuidados: [
    {
      id: 'vacinacao',
      tabLabel: 'Vacinação & Consultas',
      titulo: 'Vacinação em dia: protegendo seu pet contra doenças comuns.',
      resumo:
        'Acompanhamento preventivo para cães e gatos em Curitiba com orientações claras sobre a frequência ideal de consultas e reforços anuais.',
      pontos: [
        'Protocolo de vacinas anuais para gatos e cães com avaliação clínica prévia.',
        'Explicações práticas e boas dicas do veterinário durante o atendimento.',
        'Check-up de rotina para identificar mudanças sutis antes que virem problemas.',
      ],
      ctaTexto: 'Agendar consulta ou vacina',
      whatsappMsg: 'Olá! Gostaria de agendar consulta ou vacinação para o meu pet na Clínica Veterinária Hauer.',
    },
    {
      id: 'ozonio',
      tabLabel: 'Banho de Ozônio',
      titulo: '4 benefícios do banho de ozônio e cuidados no banho e tosa.',
      resumo:
        'Unimos higiene cuidadosa a benefícios reais para a pele, pelagem e tranquilidade do seu companheiro em ambiente seguro.',
      pontos: [
        'Limpeza profunda e desinfecção suave dos pelos e da pele.',
        'Alívio de problemas de pele e desconfortos dermatológicos.',
        'Estímulo do sistema imunológico, além de relaxamento e bem-estar.',
      ],
      ctaTexto: 'Consultar horários de banho',
      whatsappMsg: 'Olá! Gostaria de saber os horários disponíveis para banho e tosa ou banho de ozônio.',
    },
    {
      id: 'filhotes',
      tabLabel: 'Filhotes & Rotina',
      titulo: 'Orientações essenciais para os primeiros meses e ambiente relaxante.',
      resumo:
        'A adaptação em casa fica mais tranquila quando o tutor entende o comportamento do pet — desde o significado de cada posição na soneca até sinais de atenção.',
      pontos: [
        'Cuidados iniciais com filhotes: vacinação, nutrição e escolha da coleira ideal.',
        'Estratégias simples para criar um ambiente relaxante em casa.',
        'Leitura de sinais cotidianos: por que o cão vira a cabeça quando você fala com ele e os bocejos.',
      ],
      ctaTexto: 'Tirar dúvida sobre filhotes',
      whatsappMsg: 'Olá! Tenho dúvidas sobre cuidados com filhote e orientações iniciais.',
    },
    {
      id: 'prevencao',
      tabLabel: 'Prevenção & Raças',
      titulo: 'Prevenção contra pulgas e carrapatos e atenção às raças no calor.',
      resumo:
        'Conteúdo educativo recorrente da nossa clínica para proteger cães braquicefálicos e manter parasitas longe o ano inteiro.',
      pontos: [
        'Dicas práticas para prevenir e combater pulgas e carrapatos em casa e nos passeios.',
        'Atenção redobrada com raças que mais sofrem com o calor: Bulldog Francês, Pug, Shih Tzu, Bulldog Inglês e Cavalier.',
        'Suplementação e escolha correta da ração orientadas caso a caso.',
      ],
      ctaTexto: 'Falar com a equipe',
      whatsappMsg: 'Olá! Gostaria de orientação preventiva contra pulgas/carrapatos ou sobre ração para o meu pet.',
    },
  ],
};

/**
 * Monta URL oficial de WhatsApp com mensagem pré-preenchida em PT-BR.
 */
export function buildWhatsAppUrl(
  message = 'Olá! Gostaria de agendar um atendimento para o meu pet na Clínica Veterinária Hauer.'
) {
  return `${siteData.link_whatsapp}?text=${encodeURIComponent(message)}`;
}

const WEEKDAY_MAP = {
  Mon: 0,
  Tue: 1,
  Wed: 2,
  Thu: 3,
  Fri: 4,
  Sat: 5,
  Sun: 6,
};

/**
 * Calcula o status em tempo real de abertura no fuso horário de Curitiba (America/Sao_Paulo)
 * e retorna o índice correspondente em `siteData.horario_funcionamento`.
 */
export function getClinicOpenStatus(now = new Date()) {
  try {
    const parts = new Intl.DateTimeFormat('en-US', {
      timeZone: 'America/Sao_Paulo',
      weekday: 'short',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).formatToParts(now);

    const weekday = parts.find((p) => p.type === 'weekday')?.value ?? 'Mon';
    const hour = Number(parts.find((p) => p.type === 'hour')?.value ?? '10');
    const minute = Number(parts.find((p) => p.type === 'minute')?.value ?? '0');

    const dayIndex = WEEKDAY_MAP[weekday] ?? 0;
    const totalMinutes = hour * 60 + minute;

    if (dayIndex <= 4) {
      const isOpen = totalMinutes >= 8 * 60 && totalMinutes < 19 * 60;
      return {
        isOpen,
        dayIndex,
        label: isOpen ? 'Aberta agora · até 19:00' : 'Atendimento Seg–Sex · 08:00–19:00',
      };
    }

    if (dayIndex === 5) {
      const isOpen = totalMinutes >= 8 * 60 && totalMinutes < 17 * 60;
      return {
        isOpen,
        dayIndex,
        label: isOpen ? 'Aberta agora · sábado até 17:00' : 'Sábado · 08:00–17:00',
      };
    }

    return {
      isOpen: false,
      dayIndex,
      label: 'Fechado aos domingos · Abre seg 08:00',
    };
  } catch {
    return {
      isOpen: true,
      dayIndex: 0,
      label: 'Seg–Sex 08:00–19:00 · Sáb 08:00–17:00',
    };
  }
}
