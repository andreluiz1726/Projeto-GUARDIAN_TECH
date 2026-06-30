import { ScreenSuggestion, BenefitItem } from "./types";

export const MOCK_PETS = [
  {
    id: "pet-1",
    name: "Mel & Thor",
    type: "Cães (Golden Retrievers)",
    ownerName: "Patricia Lima",
    ownerStatus: "Viajando por 7 dias",
    location: "Bairro Juvevê",
    distance: "1.2 km de você",
    statusText: "Urgente",
    image: "🐕‍🦺",
    rating: "4.9",
    needs: ["Passeio diário", "Medicação leve", "Alimentação 2x/dia"],
    bgAccent: "from-amber-500/10 to-amber-600/5",
    borderAccent: "border-amber-500/20"
  },
  {
    id: "pet-2",
    name: "Oliver",
    type: "Gato Persa Ranzinza",
    ownerName: "Carlos Drumond",
    ownerStatus: "Fim de semana fora",
    location: "Bairro Batel",
    distance: "2.4 km de você",
    statusText: "Ativo",
    image: "🐈",
    rating: "5.0",
    needs: ["Troca de areia", "Escovação", "Sachê no almoço"],
    bgAccent: "from-sky-500/10 to-sky-600/5",
    borderAccent: "border-sky-500/20"
  },
  {
    id: "pet-3",
    name: "Zeus",
    type: "Pastor Alemão Enérgico",
    ownerName: "Rodrigo Alencar",
    ownerStatus: "Trabalho em tempo integral",
    location: "Bairro Cabral",
    distance: "3.8 km de você",
    statusText: "Aberto",
    image: "🐕",
    rating: "4.8",
    needs: ["Gasto de energia", "Adestramento leve", "Escovação quinzenal"],
    bgAccent: "from-emerald-500/10 to-emerald-600/5",
    borderAccent: "border-emerald-500/20"
  }
];

export const CORE_BENEFITS: BenefitItem[] = [
  {
    id: "b-1",
    title: "Proximidade Inteligente",
    description: "Filtre por proximidade geográfica exata no seu bairro, reduzindo deslocamento desnecessário.",
    iconName: "paw",
    metric: "Até 500m"
  },
  {
    id: "b-2",
    title: "Agenda Livre",
    description: "Você define quando está disponível: fins de semana, feriados ou turnos específicos.",
    iconName: "clock",
    metric: "100% Flexível"
  },
  {
    id: "b-3",
    title: "Garantias Integradas",
    description: "Seguro saúde para emergências veterinárias e suporte premium permanente em todos os agendamentos.",
    iconName: "shieldAlert",
    metric: "Segurança Total"
  }
];

export const SCREEN_SUGGESTIONS: ScreenSuggestion[] = [
  {
    id: "s-1",
    title: "1. Painel com Mapa e Filtros do Cuidador",
    badge: "Principal do Cuidador",
    description: "Uma interface espacial imersiva acoplada a um mapa interativo onde o cuidador desliza por 'pins' de pets nas proximidades, aplicando filtros por espécie, porte físico e data desejada.",
    iconName: "map",
    keyFeatures: ["Geolocalização em tempo real", "Pins de pinos coloridos por urgência", "Mini cards ao deslizar o mapa", "Busca rápida por raio de distância"]
  },
  {
    id: "s-2",
    title: "2. Registro Inteligente do Pet (Ficha Clínica)",
    badge: "Foco do Dono",
    description: "Formulário detalhado para tutores cadastrarem a rotina exata do animal, medicamentos frequentes, personalidade (medos, sociabilidade), fotos e contatos de contingência.",
    iconName: "user",
    keyFeatures: ["Upload de caderneta de vacinas", "Menu rápido de fobias do pet", "Frequência de passeios configurável", "Preferência alimentar detalhada"]
  },
  {
    id: "s-3",
    title: "3. Chat Seguro e Diário de Bordo",
    badge: "Comunicação",
    description: "Espaço de mensagens criptografadas onde o tutor recebe atualizações automáticas geradas pelo cuidador com histórico de alimentação, passeios e fotos diárias comprovando bem-estar.",
    iconName: "message",
    keyFeatures: ["Galeria de fotos do dia", "Check-in e Check-out por GPS", "Botão de emergência médica", "Relatório de humor do animal"]
  },
  {
    id: "s-4",
    title: "4. Registro & Aprovação do Cuidador",
    badge: "Segurança",
    description: "Fluxo de onboarding avançado onde o cuidador envia comprovante de residência, documentos criminais básicos e passa por uma certificação digital para se tornar ativo.",
    iconName: "shield",
    keyFeatures: ["Validador automático de documentos", "Certificado 'Pet-Friendly' Básico", "Assinatura do termo de responsabilidade", "Simulador clínico rápido"]
  }
];
