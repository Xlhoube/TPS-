# MEMORY.md | TPS Technology Portal

## 📌 Contexto do Projeto
- **Nome:** Hangzhou TPS Technology Portal & Admin Center
- **Objetivo:** Website institucional e catálogo de produtos de corte digital e fresagem CNC da Hangzhou TPS Technology Co., Ltd., com painel administrativo interativo para gestão de catálogo, cabeçotes modulares, vídeos e CRM de leads.
- **Ambiente:** Servidor estático local (porta 8080) / Web
- **Público / Idiomas:** Cliente internacional e chinês (Interface administrativa com alternador EN / 中文).
- **Versão:** v0.7.2
- **Data de Início:** 2026-11-28

---

## 🛠️ Stack Tecnológica
- **Frontend:** HTML5 semântico, CSS3 com variáveis de tema escuro (`--tps-surface`, `--tps-red`).
- **Lógica e Persistência:** JavaScript Vanilla ES6+, persistência instantânea em `localStorage` para metadados e definições.
- **Motor de Vídeos Locais (IndexedDB):** Módulo `video-storage.js` com base de dados `tps_videos_db` para armazenamento binário seguro de ficheiros de vídeo grandes (.mp4, .webm, .mov) sem ultrapassar o limite de quota de 5MB do `localStorage`.
- **Processamento de Imagens:** Redimensionamento e compressão automática via HTML5 Canvas (WebP/JPEG 0.82, max 1280px) para otimizar armazenamento sem ultrapassar cotas do browser.
- **Internacionalização:** Módulo dinâmico `admin-i18n.js` com suporte integral a Inglês (EN) e Chinês Simplificado (中文).

---

## 📋 Histórico de Decisões e Alterações
- `[2026-11-28]`: Correção de contraste e legibilidade das etiquetas das cabeças modulares (`Modular Head #01..05`) no seletor interativo da página principal (`index.html`).
- `[2026-11-28]`: Implementação do sistema de alternância de idioma (EN / 中文) no painel administrativo (`admin-i18n.js`), cobrindo textos estáticos, modais, placeholders, alertas e tabelas.
- `[2026-11-28]`: Implementação do sistema de upload de fotos no catálogo de máquinas e cabeçotes:
  - Zona de arrastar e largar (Drag & Drop) e carregamento de fotos a partir do computador.
  - Pré-visualização com miniatura, botão para trocar e botão para remover foto.
  - Alternativa de colar link direto de imagem web ou caminho local.
  - Botão de upload rápido diretamente nos cartões de equipamento do catálogo.
- `[2026-11-28]`: Implementação de carregamento de vídeos demonstrativos a partir do computador:
  - Criação do motor `video-storage.js` baseado em IndexedDB (`tps_videos_db`) com gestão de URLs em memória (`URL.createObjectURL()`) e pré-carregamento automático.
  - Cartão de vinculação rápida com alternador entre Ficheiro do Computador e Link da Web (YouTube/Vimeo).
  - Suporte de upload de ficheiro de vídeo local nos slots de exibição e no modal de edição de equipamento.
  - Resolução transparente no leitor HTML5 (`<video controls autoplay>`) tanto no painel de administração como na página pública (`index.html`).
  - Atualização do dicionário bilíngue `admin-i18n.js` com todos os termos e expressões de gestão de vídeo local.
  - Correção da imagem do logótipo da TPS no painel de administração (`admin.html`), substituindo base64 por ficheiro direto de alta definição.
- `[2026-11-28]`: Implementação de gestão multi-utilizador e controlo de palavras-passe no painel de administração:
  - Criação de novos utilizadores com validação de unicidade de login e requisito mínimo de 4 caracteres na palavra-passe.
  - Tabela interativa de utilizadores nas Configurações com indicação de papel (Super Admin / Gestor), data de criação e crachá de sessão ativa.
  - Modal dedicado para alteração de palavras-passe de utilizadores específicos e campo de alteração rápida da sessão atual.
  - Salvaguardas de integridade: impossibilidade de remover o único administrador do sistema ou o utilizador com sessão iniciada.
  - Tradução integral (EN / 中文) de todos os elementos e mensagens associados em `admin-i18n.js`.
- `[2026-11-28]`: Implementação do sistema de caixa de correio para Leads & Orçamentos (CRM):
  - Remoção da coluna e seletor de "Status" da tabela de leads e da tabela de resumo da visão geral.
  - Estilização visual inspirada em clientes de e-mail (Gmail/Outlook): leads não lidos (Por Ler) com fundo mais claro, texto em negrito, destaque vermelho na borda e ponto indicador luminoso; leads lidos com fundo escuro, texto atenuado e peso normal.
  - Abertura de modal detalhado de inspeção (`#leadDetailModal`) ao clicar em qualquer ponto da linha da tabela, marcando o lead automaticamente como lido.
  - Ação de resposta direta por e-mail via `mailto:` com assunto e corpo pré-preenchidos com os dados da máquina e materiais solicitados.
  - Ação de alternar leitura ("Marcar como Não Lida" / "Marcar como Lida") e exclusão rápida.
  - Filtros atualizados na barra de controlo: "Todos", "Por Ler" e "Lidas".
  - Internacionalização integral (EN / 中文) de todos os novos estados e ações em `admin-i18n.js`.
- `[2026-11-28]`: Limpeza de botões redundantes na interface pública e administrativa:
  - Remoção do botão secundário de demonstração "Watch 4K Machine Demo" da secção Hero da página principal (`index.html`), mantendo a reprodução interativa direta no ecrã de simulação à direita.
  - Remoção do botão de teste de desenvolvimento "+ Simulate Lead" / "Simular Lead" da barra superior (`topbar`) do painel administrativo (`admin.html`).
  - Atualização dos rótulos de slots de vídeo para "Showcase de Produção" em `data.js` e `admin-i18n.js`.
- `[2026-11-28]`: Remoção completa de pontos indicadores circulares (verdes, vermelhos ou de qualquer outra cor) em todo o website e painel:
  - Remoção do ponto verde luminoso (`.badge-live`) no letreiro de parceiros globais ("TRUSTED BY GLOBAL INDUSTRY LEADERS & DISTRIBUTORS").
  - Remoção do ponto verde luminoso (`.badge-live`) na barra de anúncios superior (`top-bar`).
  - Remoção do ponto pulsante vermelho (`.badge-tech-pulse`) no crachá do Hero ("Next-Gen Industrial Cutting Automation").
  - Remoção do ponto verde luminoso no botão flutuante de acesso rápido ao painel de administração (`🔐 Acessar Painel Admin`).
  - Remoção do ponto verde luminoso (`.live-dot`) no indicador "Online & Sincronizado" da barra superior do painel administrativo.
  - Remoção de todos os carateres e marcadores circulares `●` das tabelas de leads, cartões de máquinas e cartões de ferramentas.
- `[2026-11-28]`: Eliminação de ecrãs negros nos cartões de vídeo da galeria e do mostrador Hero:
  - Descarregamento e armazenamento local de miniaturas em alta definição em `assets/thumbnails/` para funcionamento offline instantâneo.
  - Implementação da função global `getTpsVideoThumbnail(item)` em `data.js` com extração automática de IDs do YouTube e mapeamento transparente para slots e vídeos locais.
  - Atualização dos cartões estáticos e dinâmicos em `index.html` com imagens `img.thumb-bg-img`, camada gradiente `thumb-screen-overlay` e efeito de ampliação suave ao passar o rato (*hover*).
  - Atualização do ecrã de vídeo do Hero (`.video-viewport`) com a miniatura do sistema de corte TPS-2516 por trás do raio laser de simulação.
  - Adição de miniaturas visuais na listagem de gestão de vídeos do painel de administração (`admin.html`).
- `[2026-11-28]`: Resolução de bloqueio estático nos modais de edição e cartões de ferramentas (v0.5.4):
  - Correção da hierarquia flexbox nos formulários dos modais (`.modal-box > form` com `flex: 1; min-height: 0; overflow: hidden;`), permitindo que o corpo do modal (`.modal-body`) ative a barra de rolagem vertical suave (`overflow-y: auto`) em vez de cortar os campos inferiores.
  - Fixação permanente do cabeçalho (`.modal-header`) no topo e do rodapé com ações (`.modal-footer` com botões "Salvar" e "Cancelar") na base do ecrã, garantindo que nunca fiquem fora da vista.
  - Adição de fecho automático de modais ao clicar no fundo escuro (*backdrop*) ou pressionar a tecla `Escape`.
  - Implementação de upload rápido de fotos diretamente nos cartões de cabeçotes (`renderToolsCards`), espelhando a funcionalidade existente para as máquinas.
  - Adição de pré-visualização de fotos e resposta visual suave ao alternar ferramentas no catálogo interativo da página principal (`index.html`).
- `[2026-11-28]`: Implementação do Configurador Interativo de Equipamentos ("Configurar Equipamento") em `index.html` (v0.6.0):
  - Adição de modal dedicado (`#configuratorModal`) com corpo rolável (`.cfg-body`) e rodapé fixo (`.cfg-footer`).
  - Seleção dinâmica da plataforma de máquina (a partir de `getTpsData().machines`), dimensões de mesa (`1600 × 2500 mm` até `Custom Size`), cabeçotes modulares em multi-seleção e opções de automação/acessórios.
  - Resumo em tempo real e transferência direta da configuração para o formulário de pedido de orçamento (`#contact`), com pré-preenchimento de `#inqEquipment`, `#inqMaterials` e `#inqMessage`.
  - Botões de acesso na secção Hero (`hero_cta_config`) e em cada cartão de máquina (`.eq-card-actions`), com suporte multilíngue (EN / PT / ES).
- `[2026-11-28]`: Implementação do editor e gestor de categorias de equipamentos (v0.6.1):
  - Adição de `updateCategory(catId, name, enName)` e reforço de `deleteCategory(catId)` em `data.js` (garante pelo menos 1 categoria ativa e reatribui automaticamente máquinas órfãs à primeira categoria restante).
  - Novo botão **Gerir Categorias** no separador de Máquinas e modal `#categoriesModal` em `admin.html` para criar, editar nomes (`name` e `en` no site público) e remover categorias com contagem de máquinas associadas.
  - Adição das traduções bilíngues (EN / 中文) em `admin-i18n.js`.
- `[2026-11-28]`: Correção de mistura de idiomas (PT/EN/ZH) nos campos do painel administrativo em `admin-i18n.js` (v0.6.2):
  - Alteração da prioridade em `translate()` para verificar correspondências exatas em `LOOKUP` (`LOOKUP[noTrail]` e `LOOKUP[core]`) antes de aplicar regex genéricos (`applyPatterns`), eliminando casos em que `Ex: ...` mantinha texto em português após converter apenas `Ex:` para `e.g.`.
  - Separação de `SKIP_ATTR_TAGS` e `SKIP_TAGS` em `walk()`/`processAttrs()` para traduzir atributos `placeholder` em elementos `<textarea>` mantendo o texto inserido intocado.
  - Adição de 9 entradas em falta em `DICT` para placeholders e títulos de formulários/utilizadores/categorias.
- `[2026-11-28]`: Redesenho corporativo do cartão de apresentação no Hero (`index.html`) para estética profissional B2B (v0.6.3):
  - Remoção da camada de simulação *sci-fi* (`.cutting-simulation`, `.simulation-crosshair`, `.simulation-beam`) e respetivas animações CSS.
  - Substituição do cabeçalho com ícone de raio e crachá `SYSTEM READY` por `Featured Equipment` e etiqueta neutra `HD Demo`.
  - Atualização da sobreposição de vídeo (`Digital Flatbed Cutting`, `Watch Demo`) e simplificação de `7.5 kW Matrix` para `7.5 kW`.
- `[2026-11-28]`: Implementação da gestão administrativa do Configurador de Modelos (v0.7.0):
  - Adição do objeto `configurator` em `DEFAULT_TPS_DATA` (`title`, `subtitle`, `bedSizes`, `addons`), preenchimento automático em `getTpsData()` e função `saveConfiguratorSettings(cfg)` em `data.js`.
  - Novo botão **Configurador de Modelos** no separador de Máquinas e modal `#configuratorSettingsModal` em `admin.html` para editar título, subtítulo, tamanhos de mesa e opções de automação/acessórios.
  - Ligação dinâmica do modal `#configuratorModal` em `index.html` a `getTpsData().configurator` via `getConfiguratorSettings()`.
  - Adição das traduções bilíngues (EN / 中文) em `admin-i18n.js`.
- `[2026-11-28]`: Adição da opção por modelo para ativar ou desativar a configuração personalizada (v0.7.1):
  - Adição da caixa de seleção `#machConfigurable` na criação/edição de equipamentos em `admin.html` (`openMachineModal`, `editMachine`, `handleSaveMachine`) e etiqueta de estado (`Configurável` / `Configuração Fixa`) nos cartões de máquina.
  - Filtragem automática em `index.html` (`renderDynamicCatalog` e `getConfiguratorMachines`) para ocultar o botão `Configure` e remover do Configurador de Modelos os equipamentos marcados como não configuráveis (`m.configurable === false`).
  - Adição das traduções bilíngues (EN / 中文) em `admin-i18n.js`.
- `[2026-11-29]`: Seleção granular das configurações possíveis por modelo de equipamento (v0.7.2):
  - Adição do painel `#machConfigOptionsPanel` no modal `#machineModal` (`admin.html`) com seleção individual de **Tamanhos de Mesa Permitidos**, **Cabeçotes Modulares Compatíveis** e **Automação e Acessórios Compatíveis**, gravados como `allowedBedSizes`, `allowedTools` e `allowedAddons`.
  - Aplicação automática das restrições por modelo em `index.html` (`getSelectedMachineConfigOptions()` e `syncCfgStateToActiveMachine()`), exibindo ao cliente apenas as opções válidas para a máquina selecionada.
  - Adição das traduções bilíngues (EN / 中文) em `admin-i18n.js`.

---

## 🔧 Estado Atual e Próximos Passos
- **O que já funciona:**
  - Servidor de testes local ativo em `http://localhost:8080`.
  - Catálogo de máquinas e cabeçotes modulares com suporte a fotos (upload local ou link web).
  - Carregamento de vídeos demonstrativos locais do computador (.mp4, .webm, .mov) via IndexedDB e links web.
  - Gestão de utilizadores administrativos (criação, listagem, remoção e alteração de palavras-passe).
  - Painel de administração com suporte bilíngue EN / 中文.
  - Gestão de vídeos com vínculo direto aos pontos da página.
  - CRM de leads e cotações com exportação CSV.
- **Itens em aberto:**
  - Ajustes pontuais solicitados pelo cliente para novas fotos ou campos de especificações.
