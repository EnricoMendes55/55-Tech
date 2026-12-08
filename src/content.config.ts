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
      /** Título para buscadores (sem " | 55 Tech"). */
      seoTitle: z.string().max(70),
      /** Descrição para buscadores e compartilhamento. */
      seoDescription: z.string().max(180),
      /** Perguntas sobre a contratação deste serviço, mostradas na própria página. */
      faq: z.array(z.object({ question: z.string(), answer: z.string() })).default([]),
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

// Insights 55: um arquivo por idioma, com o mesmo nome (o endereço em cada idioma fica em
// src/i18n/routes.ts, `articleSlugs`).
const insights = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/insights' }),
  schema: z.object({
    order: z.number().int(),
    title: z.string(),
    seoTitle: z.string().max(70),
    seoDescription: z.string().max(180),
    summary: z.string(),
    category: z.string(),
    icon: z.enum(iconNames),
    /** Data REAL de publicação (AAAA-MM-DD). Preencher no dia em que o artigo for ao ar. */
    publishedAt: z.coerce.date().optional(),
    /** Data da última revisão relevante do texto. */
    updatedAt: z.coerce.date().optional(),
    /** Serviços cujos preços iniciais aparecem ao fim do texto (de pricing.ts). */
    prices: z.array(z.string()).default([]),
    /** Mostra também as mensalidades dos três planos. */
    showPlans: z.boolean().default(false),
    faq: z.array(z.object({ question: z.string(), answer: z.string() })).default([]),
    /** Próximos passos no fim do artigo (caminhos em português). */
    next: z.array(z.object({ label: z.string(), path: z.string().startsWith('/') })),
  }),
});

export const collections = { services, insights };
