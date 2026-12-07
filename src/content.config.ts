// Schemas das coleções de conteúdo. O build falha se algum arquivo tiver campo faltando ou errado.
import { defineCollection, reference } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { icons, type IconName } from './components/ui/icons';

const iconNames = Object.keys(icons) as [IconName, ...IconName[]];

// Um arquivo Markdown por serviço em src/content/services/. O nome do arquivo vira a URL:
// sites-profissionais.md → /servicos/sites-profissionais/ (URL pública: não renomear sem redirecionamento).
const services = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/services' }),
  schema: z
    .object({
      /** 'service' = um dos serviços principais; 'audit' = a oferta de entrada (Auditoria Digital 55). */
      kind: z.enum(['service', 'audit']),
      /** Ordem de exibição entre os serviços. */
      order: z.number().int(),
      /** Número exibido no card ('01'...). Obrigatório para kind 'service'. */
      number: z
        .string()
        .regex(/^\d{2}$/)
        .optional(),
      title: z.string(),
      /** Ícone do serviço (nome de src/components/ui/icons.ts), usado nos cards e no topo da página. */
      icon: z.enum(iconNames),
      /** Resumo curto, usado no card e no topo da página do serviço. */
      summary: z.string(),
      /** Objetivo do cliente com o serviço. */
      goal: z.string(),
      /** Descrição para buscadores e compartilhamento (até 160 caracteres). */
      seoDescription: z.string().max(160),
      /** Entregas em destaque (usado pela auditoria). */
      deliverables: z.array(z.string()).default([]),
      /**
       * Serviços que costumam ser contratados junto com este (bloco "Combina com").
       * Use o nome do arquivo sem .md; o build falha se o serviço não existir.
       */
      combinesWith: z.array(reference('services')).default([]),
      /**
       * Link contextual opcional no fim do texto (ex.: Sites Profissionais → /imobiliarias/).
       * `path` é um caminho interno, sem o base path; o check:links confere se ele existe.
       */
      relatedLink: z
        .object({ lead: z.string(), label: z.string(), path: z.string().startsWith('/') })
        .optional(),
    })
    .refine((data) => data.kind === 'audit' || data.number, {
      message: 'Serviços precisam de `number`.',
      path: ['number'],
    }),
});

export const collections = { services };
