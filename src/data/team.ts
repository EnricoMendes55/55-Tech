// Equipe da 55 Tech, exibida em /quem-somos/. Só informações fornecidas e autorizadas pela empresa:
// não acrescentar formação, certificações ou experiências sem confirmação.

interface TeamMember {
  name: string;
  /** Iniciais exibidas no lugar da foto, enquanto não houver fotografia real. */
  initials: string;
  /** Foto real: nome do arquivo em src/assets/team/, sem a extensão. */
  photo?: string;
  role: string;
  description: string;
  /** false: os dados ficam guardados, mas a pessoa não aparece no site. */
  visible?: boolean;
}

/**
 * Sócio de Negócios (Dr. Michel): fora do site, com os dados guardados. Para voltar a exibir, troque
 * para true: ele reaparece na Home, em /quem-somos/ e na etapa de proposta de /contato/.
 */
export const showBusinessPartner = false;

export const teamSection = {
  /** Âncora pública da seção em /quem-somos/ (link "Conheça a equipe" da home). */
  anchor: 'equipe',
  eyebrow: 'Equipe',
  title: 'As pessoas por trás de cada projeto.',
};

/** Prévia da equipe na seção Sobre da home: nomes e cargos de `team`, sem as descrições. */
export const teamPreview = {
  title: 'Quem está por trás da 55 Tech',
  linkLabel: 'Conheça a equipe →',
};

export const members: TeamMember[] = [
  {
    name: 'Enrico Mendes Vienhage',
    initials: 'EM',
    photo: 'enrico',
    role: 'CEO · Produto e Tecnologia',
    description:
      'Responsável pela direção de produto e tecnologia, desenvolvimento, qualidade e entrega das soluções.',
  },
  {
    name: 'Dr. Michel Balvedi',
    initials: 'MB',
    role: 'Sócio · Negócios',
    visible: showBusinessPartner,
    description:
      'Responsável pelo desenvolvimento de negócios, networking, relacionamento comercial, prospecção e vendas.',
  },
  {
    name: 'Crislaine Mendes Vienhage',
    initials: 'CM',
    photo: 'crislaine',
    role: 'Atendimento e Sucesso do Cliente',
    description:
      'Responsável pelo atendimento administrativo, relacionamento com clientes, acompanhamento e suporte.',
  },
];

/** Quem aparece no site. */
export const visibleMembers = <T extends TeamMember>(list: T[]) =>
  list.filter((member) => member.visible !== false);
