# Analytics e privacidade

## O que está ligado

| Ferramenta               | Identificador (`src/data/site.ts`) | Quando carrega                       |
| ------------------------ | ---------------------------------- | ------------------------------------ |
| Google Analytics 4       | `ga4Id` (`G-L0TLVZCEK0`)           | Só depois do aceite e só no domínio  |
| Cloudflare Web Analytics | `cloudflareAnalyticsToken`         | oficial (`55techsolutions.com`, www) |

- Sem aceite, nada é baixado nem enviado. Em `localhost` e previews, nada carrega mesmo com aceite.
- O Google Tag Manager foi removido: o GA4 é carregado direto pelo código (uma só implementação).
  O contêiner antigo pode ficar sem uso; **não** configurar o GA4 nele e no código ao mesmo tempo.
- Cloudflare: o script entra pelo código. A injeção automática do painel (Real user monitoring)
  continua desligada, senão o script fica duplicado e carrega sem consentimento.
- Publicidade, remarketing e Google Signals ficam negados no código.
- Os scripts são baixados depois que a página termina de carregar.

## Consentimento

- Banner com "Aceitar" e "Recusar" de mesmo peso visual; "Preferências de cookies" no rodapé reabre.
- Escolha em `localStorage`, chave `consentimento-analytics` (`aceito`/`recusado`). Não renomear.
- **Versão do aviso:** a chave `consentimento-analytics-versao` guarda o número do aviso aceito
  (hoje `2`, o que cita Google Analytics e Cloudflare). Um `aceito` sem esse número, dado pelo aviso
  antigo, **não vale**: nada é ligado, o aceite e os cookies `_ga` antigos são apagados e o banner
  volta. Uma recusa antiga continua valendo. Idioma (URL) e moeda (`currency-choice`) não são
  tocados. Para pedir um novo aceite a todos (por exemplo, ao incluir outra ferramenta), aumentar
  `CONSENT_VERSION` em `src/scripts/analytics.ts`.
- Recusar depois de aceitar apaga os cookies `_ga` e recarrega a página sem as ferramentas.
- Uma barreira instalada antes dos scripts impede qualquer envio sem aceite **no momento do envio**:
  vale para o que eles mandam ao sair da página, para outras abas abertas (que não recarregam, para
  não apagar o que a pessoa digitou) e para páginas restauradas pelo "voltar".
- Nada que aconteça antes do aceite é guardado para envio posterior. Consequência: quem chega por
  uma campanha e muda de página antes de aceitar aparece sem a campanha.

## Eventos

Cliques: `data-event="nome"` no elemento. Todo evento leva `page_path`, `site_language` e
`display_currency`; os cliques levam `cta_position` (`header`, `mobile_menu`, `hero`, `content`,
`footer`).

| Evento                   | Quando                                          | Parâmetros próprios                          |
| ------------------------ | ----------------------------------------------- | -------------------------------------------- |
| `quote_request_click`    | Botão que leva ao formulário de orçamento       | `service_id` ou `plan_id`, quando há         |
| `contact_form_submit`    | Formulário válido, ao abrir o WhatsApp          | `service_id` ou `plan_id`, `commercial_mode` |
| `whatsapp_click`         | Link direto para o WhatsApp                     | —                                            |
| `plan_interest`          | Botão de um plano                               | `plan_id`                                    |
| `service_interest`       | Card de serviço                                 | `service_id`                                 |
| `article_click`          | Card de artigo                                  | `article_id`                                 |
| `article_cta_click`      | Próximos passos no fim de um artigo             | `article_id`                                 |
| `instagram_click`        | Link para o Instagram                           | —                                            |
| `linkedin_click`         | Link para o LinkedIn                            | —                                            |
| `email_click`            | Link de e-mail (só se houver e-mail cadastrado) | —                                            |
| `real_estate_nav_click`  | "Para imobiliárias" no cabeçalho e rodapé       | —                                            |
| `real_estate_home_click` | Botão da seção de imobiliárias na home          | —                                            |

Um clique no WhatsApp ou um envio do formulário é uma **intenção de contato**, não uma venda: o
site não sabe se a mensagem foi enviada. Não há ligação com o CRM.

## Dados pessoais

Nunca enviar nome, telefone, e-mail, empresa, mensagem ou outro texto digitado. Os parâmetros saem
só de valores definidos no próprio site.

Ao abrir a página, o código limpa a barra de endereços:

| Parte    | Fica                                          | Sai                                   |
| -------- | --------------------------------------------- | ------------------------------------- |
| Campanha | `utm_*`, `gclid`, `gbraid`, `wbraid`, `dclid` | valor com e-mail ou telefone          |
| Serviço  | `?servico=` com nome de serviço ou plano      | qualquer outro formato                |
| Âncora   | `#nome-simples`                               | âncora com outros caracteres          |
| Demais   | —                                             | todos (inclusive `fbclid`, `msclkid`) |

Reconhecidos como pessoais, em qualquer `utm_*`: e-mail, telefone formatado, celular brasileiro sem
formatação (DDD válido + 9 + 8 dígitos, com ou sem 55, também dentro de um texto) e número
internacional com `+`. Números comuns (IDs de campanha de anúncio) continuam passando. **Limites:**
telefone fixo ou estrangeiro sem formatação nem `+` não é detectado, e cerca de 1 em cada 14 IDs
numéricos de 11 dígitos pode parecer um celular e ser removido. **Regra de ouro: não colocar dados
de pessoas em links de campanha.** Ao adotar anúncios fora do Google, incluir o identificador deles
na lista (`src/scripts/analytics.ts`).

**Página de origem (referrer).** O que as ferramentas recebem como origem é ajustado antes do
envio: de outro site, só o endereço dele (`https://exemplo.com/`, sem caminho, consulta ou âncora,
que um site de origem poderia preencher com dados); do próprio site, o caminho com a mesma limpeza
da tabela acima. Buscadores e redes sociais continuam aparecendo como origem.

## Ajustes manuais no painel do GA4

As opções abaixo ficam na propriedade do GA4 e valem para o site, não importa como o GA4 é
instalado (os nomes no painel podem variar um pouco):

1. Fluxos de dados → fluxo web → Medição otimizada: desligar **Cliques de saída** (repete o
   `whatsapp_click` e leva a URL do WhatsApp com a mensagem pronta) e **Interações com
   formulários** (gera `form_start`).
2. Coleta de dados: desligar a **coleta de dados fornecidos pelo usuário** (detecção automática de
   e-mail, telefone e endereço).
3. Manter o Google Signals desligado.
4. Marcar como eventos principais `contact_form_submit` e `whatsapp_click` (`plan_interest` é
   opcional).

## Validar em produção (depois de publicar)

1. Aba anônima, sem aceitar: no DevTools → Rede, nada de `googletagmanager`, `google-analytics` ou
   `cloudflareinsights`.
2. Aceitar: aparecem o `gtag/js` e o beacon da Cloudflare, uma vez cada.
3. GA4 → Relatórios → Tempo real: clicar em um serviço, um plano e no WhatsApp e conferir os eventos
   (podem levar alguns minutos).
4. Conferir em `dl=` que a URL enviada não tem texto de mensagem.
5. Recusar em "Preferências de cookies": os cookies `_ga` somem e não há novas requisições.
6. Cloudflare → Web Analytics: visitas aparecendo (só de quem aceitou).

## Limites

- Os números contam só quem aceitou, e bloqueadores de anúncio reduzem ainda mais.
- Quem aceitou o aviso antigo (que citava só o Google Analytics) precisa aceitar de novo, e até lá
  não é contado: no começo, os números podem cair.
- A política de privacidade descreve o funcionamento, mas **não passou por revisão jurídica**.

### Pontos para a revisão jurídica da política

1. Bases legais do tratamento (consentimento para estatísticas; atendimento e orçamento pelo
   WhatsApp), que a política **não** declara.
2. Prazos de retenção dos dados no Google Analytics, na Cloudflare e nas conversas do WhatsApp (a
   política não informa prazos).
3. Transferência internacional de dados (a política só diz que pode haver processamento fora do
   Brasil).
4. Direitos do titular e prazo de resposta: há apenas os canais de contato (e-mail
   contato@55techsolutions.com, WhatsApp e Instagram); avaliar se é preciso nomear um responsável.
5. Identificação completa do controlador (razão social, CNPJ): não publicados, por não terem sido
   fornecidos.
6. Texto do aviso de cookies e a política para visitantes de outros países.
