// Área de conversão: o topo do rodapé nas páginas sem formulário próprio (FooterCta, com o
// formulário compacto) e os itens de confiança, também usados na seção Contato da Home.
// "Sem compromisso" se refere à conversa inicial, não a serviços gratuitos.
import type { IconName } from '../components/ui/icons';

export const conversion = {
  eyebrow: 'Próximo passo',
  title: 'Vamos conversar sobre o seu projeto?',
  description: 'Conte o que sua empresa precisa e descubra como a 55 Tech pode ajudar.',
};

export const trustItems: { label: string; icon: IconName }[] = [
  { label: 'Análise da sua necessidade', icon: 'scan-search' },
  { label: 'Proposta personalizada', icon: 'file-text' },
  { label: 'Sem compromisso', icon: 'handshake' },
];
