/*
 * TPS Admin Panel - i18n layer (EN / 中文)
 * Translates the Portuguese UI at runtime (static HTML, dynamic renders,
 * placeholders, titles, alert/confirm/prompt). User data is left untouched
 * because only exact dictionary matches or known patterns are translated.
 */
(function () {
  'use strict';

  const STORAGE_KEY = 'tps_admin_lang';
  const SUPPORTED = ['en', 'zh'];
  let LANG = localStorage.getItem(STORAGE_KEY);
  if (!SUPPORTED.includes(LANG)) LANG = 'en';

  // key (Portuguese core text) -> [English, Chinese]
  const DICT = {
    // Login
    'PORTAL ADMINISTRATIVO': ['ADMIN PORTAL', '管理门户'],
    'Acesso Restrito': ['Restricted Access', '受限访问'],
    'Gerencie máquinas, ferramentas, leads e configurações da sua página': ['Manage machines, tools, leads and your website settings', '管理机器、刀具、询盘及网站设置'],
    'Usuário': ['Username', '用户名'],
    'Senha de Acesso': ['Password', '登录密码'],
    'Digite sua senha': ['Enter your password', '请输入密码'],
    'Entrar no Painel': ['Sign In', '登录后台'],
    'Credenciais Padrão': ['Default Credentials', '默认账号'],
    'Senha': ['Password', '密码'],

    // Sidebar
    'Painel Geral': ['General', '总览'],
    'Visão Geral': ['Overview', '概览'],
    'Leads & Orçamentos': ['Leads & Quotes', '询盘与报价'],
    'Catálogo & Conteúdo': ['Catalog & Content', '产品目录与内容'],
    'Máquinas & Equipamentos': ['Machines & Equipment', '机器与设备'],
    'Cabeçotes & Ferramentas': ['Heads & Tools', '刀头与刀具'],
    'Vídeos Demonstrativos': ['Demo Videos', '演示视频'],
    'Administração': ['Administration', '系统管理'],
    'Configurações do Site': ['Site Settings', '网站设置'],
    'Backup & Dados': ['Backup & Data', '备份与数据'],
    'Abrir Site ao Vivo': ['Open Live Site', '打开网站'],

    // Topbar
    'Painel de Controle': ['Control Panel', '控制面板'],
    'Online & Sincronizado': ['Online & Synced', '在线 · 已同步'],
    'Simular Lead': ['Simulate Lead', '模拟询盘'],
    'Administrador': ['Administrator', '管理员'],
    'Super Admin': ['Super Admin', '超级管理员'],
    'Sair do Painel': ['Log Out', '退出登录'],

    // Page titles
    'Visão Geral do Painel': ['Dashboard Overview', '仪表盘概览'],
    'Catálogo de Máquinas & Equipamentos': ['Machine & Equipment Catalog', '机器与设备目录'],
    'Cabeçotes Modulares & Ferramentas': ['Modular Heads & Tools', '模块化刀头与刀具'],
    'Vídeos & Demonstrações de Corte': ['Videos & Cutting Demos', '视频与切割演示'],
    'Gestão de Leads & Orçamentos': ['Leads & Quotes Management', '询盘与报价管理'],
    'Configurações Gerais do Site': ['General Site Settings', '网站常规设置'],
    'Backup & Gerenciamento de Dados': ['Backup & Data Management', '备份与数据管理'],

    // Dashboard
    'Máquinas Ativas': ['Active Machines', '在售机器'],
    'Em catálogo': ['In catalog', '已上架'],
    'disponíveis na vitrine': ['shown on the website', '网站展示中'],
    'Cabeçotes Modulares': ['Modular Heads', '模块化刀头'],
    'Vídeos Cadastrados': ['Registered Videos', '已登记视频'],
    'Demos em 4K e testes de corte': ['4K demos and cutting tests', '4K 演示与切割测试'],
    'Total de Leads / Cotações': ['Total Leads / Quotes', '询盘 / 报价总数'],
    'aguardando contato': ['awaiting contact', '待联系'],
    'Últimos Leads & Pedidos de Orçamento': ['Latest Leads & Quote Requests', '最新询盘与报价请求'],
    'Ver Todos os Leads & CRM': ['View All Leads & CRM', '查看全部询盘与 CRM'],
    'Data': ['Date', '日期'],
    'Cliente / Empresa': ['Client / Company', '客户 / 公司'],
    'E-mail': ['Email', '邮箱'],
    'WhatsApp / Tel': ['WhatsApp / Phone', 'WhatsApp / 电话'],
    'Equipamento de Interesse': ['Equipment of Interest', '意向设备'],
    'Status': ['Status', '状态'],
    'Ação': ['Action', '操作'],
    'Resumo da Configuração do Site': ['Site Configuration Summary', '网站配置摘要'],
    'Editar Informações da Empresa': ['Edit Company Information', '编辑公司信息'],
    'Nome da Empresa': ['Company Name', '公司名称'],
    'E-mail Comercial': ['Sales Email', '销售邮箱'],
    'WhatsApp Hotline': ['WhatsApp Hotline', 'WhatsApp 热线'],

    // Machines
    'Nova Categoria': ['New Category', '新建分类'],
    'Gerir Categorias': ['Manage Categories', '管理分类'],
    'Configurador de Modelos': ['Model Configurator', '型号配置器'],
    'Configurar Opções de Modelos': ['Configure Model Options', '配置型号选项'],
    'Título do Configurador': ['Configurator Title', '配置器标题'],
    'Subtítulo do Configurador': ['Configurator Subtitle', '配置器副标题'],
    'Tamanhos de Mesa (Área de Trabalho)': ['Table Sizes (Working Area)', '台面尺寸（工作区域）'],
    'Automação e Acessórios Opcionais': ['Optional Automation & Add-ons', '可选自动化与配件'],
    'Guardar Configuração': ['Save Configuration', '保存配置'],
    'Opções do configurador guardadas com sucesso': ['Configurator options saved successfully', '配置器选项已保存'],
    'Gerir Categorias de Equipamentos': ['Manage Equipment Categories', '管理设备分类'],
    'Nome da Categoria': ['Category Name', '分类名称'],
    'Nome no Site (EN)': ['Website Name (EN)', '网站显示名称 (EN)'],
    'Adicionar': ['Add', '添加'],
    'Guardar': ['Save', '保存'],
    'Categoria atualizada com sucesso': ['Category updated successfully', '分类更新成功'],
    'Categoria removida com sucesso': ['Category removed successfully', '分类已删除'],
    'Não é possível remover a última categoria': ['Cannot remove the last remaining category', '无法删除最后一个分类'],
    'Permitir configuração personalizada (Configurador de Modelos)': ['Allow custom configuration (Model Configurator)', '允许自定义配置（型号配置器）'],
    'Se ativo, este equipamento terá o botão "Configurar" e aparecerá no Configurador de Modelos do site': ['When enabled, this equipment shows the "Configure" button and appears in the website Model Configurator', '启用后，该设备将在网站显示“配置”按钮并出现在型号配置器中'],
    'Configurável': ['Configurable', '可配置'],
    'Configuração Fixa': ['Fixed Configuration', '固定配置'],
    'Configurações Possíveis para este Modelo': ['Available Configurations for this Model', '此型号可选配置'],
    'Marque quais opções o cliente poderá escolher para esta máquina': ['Check which options the client can choose for this machine', '勾选客户可为此机器选择的配置项'],
    'Tamanhos de Mesa Permitidos': ['Allowed Table Sizes', '可选台面尺寸'],
    'Cabeçotes Modulares Compatíveis': ['Compatible Modular Heads', '兼容模块化刀头'],
    'Automação e Acessórios Compatíveis': ['Compatible Automation & Add-ons', '兼容自动化与配件'],
    'Concluir': ['Done', '完成'],
    'Novo tamanho de mesa (ex: 3500 × 2500 mm)': ['New table size (e.g. 3500 × 2500 mm)', '新台面尺寸（例如：3500 × 2500 mm）'],
    'Novo cabeçote modular (ex: Kiss-Cut Tool)': ['New modular head (e.g. Kiss-Cut Tool)', '新模块化刀头（例如：半切刀头）'],
    'Novo acessório / automação (ex: Dual Beam)': ['New add-on / automation (e.g. Dual Beam)', '新配件 / 自动化（例如：双横梁）'],
    'Opção adicionada com sucesso': ['Option added successfully', '选项添加成功'],
    'Opção atualizada com sucesso': ['Option updated successfully', '选项更新成功'],
    'Opção removida com sucesso': ['Option removed successfully', '选项已删除'],
    'Tem certeza que deseja remover esta opção': ['Are you sure you want to remove this option', '确定要移除此选项吗'],
    'Nova Máquina': ['New Machine', '新增机器'],
    'Nenhuma máquina encontrada nesta categoria': ['No machines found in this category', '该分类下暂无机器'],
    'Visível na Página': ['Visible on Site', '网站可见'],
    'Oculto': ['Hidden', '已隐藏'],
    'Todas as Máquinas': ['All Machines', '全部机器'],
    'Criar Nova Categoria': ['Create New Category', '新建分类'],
    'Mesa de Corte Digital (Cutter)': ['Digital Cutters', '数码切割机'],
    'Dobradora de Letras-Caixa (Bender)': ['Channel Letter Benders', '发光字弯字机'],
    'Esteira Contínua (Conveyor)': ['Conveyor & Feeding', '连续输送系统'],
    'Outros Sistemas CNC': ['Other CNC Systems', '其他数控系统'],

    // Tools
    'Gerencie as ferramentas de corte e cabeçotes modulares intercambiáveis exibidos no seletor interativo da página': ['Manage the cutting tools and interchangeable modular heads shown in the website\'s interactive selector', '管理网站互动选择器中展示的切割刀具与可互换模块化刀头'],
    'Novo Cabeçote': ['New Head', '新增刀头'],
    'Materiais Típicos': ['Typical Materials', '适用材料'],
    'Ativo': ['Active', '启用'],

    // Videos
    'Vincular Link de Vídeo ao Site': ['Link a Video to the Website', '为网站绑定视频链接'],
    'Basta colar o link do vídeo e selecionar onde quer que ele seja apresentado. Sem títulos nem descrições obrigatórias': ['Just paste the video link and choose where it should appear. No title or description required', '只需粘贴视频链接并选择展示位置，无需填写标题或描述'],
    'Ver no Site Público': ['View on Public Site', '在网站上查看'],
    'Link do Vídeo (YouTube, Vimeo ou MP4)': ['Video Link (YouTube, Vimeo or MP4)', '视频链接（YouTube、Vimeo 或 MP4）'],
    'Onde vai ser apresentado': ['Where should it appear', '展示位置'],
    'Ativar Vídeo': ['Activate Video', '启用视频'],
    'Nova Posição na Galeria de Vídeos': ['New Position in Video Gallery', '视频库新位置'],
    'Locais de Apresentação de Vídeos no Site': ['Video Placements on the Website', '网站视频展示位置'],
    'Veja todos os botões e áreas do site e altere o link diretamente abaixo': ['See every button and area of the website and change its link directly below', '查看网站所有按钮与区域，并在下方直接修改链接'],
    'Adicionar Mais Um Vídeo na Galeria': ['Add Another Video to the Gallery', '向视频库添加视频'],
    'Geral': ['GENERAL', '通用'],
    'TOPO / HERO': ['TOP / HERO', '顶部 / 首屏'],
    'MÁQUINA': ['MACHINE', '机器'],
    'FERRAMENTAS': ['TOOLS', '刀具'],
    'GALERIA': ['GALLERY', '视频库'],
    'Vídeo Ativo': ['Video Active', '视频已启用'],
    'Padrão do Sistema': ['System Default', '系统默认'],
    'Remover este card da galeria': ['Remove this card from the gallery', '从视频库移除此卡片'],
    'Cole aqui o link do YouTube, Vimeo ou .mp4': ['Paste the YouTube, Vimeo or .mp4 link here', '在此粘贴 YouTube、Vimeo 或 .mp4 链接'],
    'Salvar': ['Save', '保存'],
    'Testar': ['Test', '测试'],
    'Testar player de vídeo': ['Test video player', '测试视频播放'],
    'Limpar link deste local': ['Clear link for this placement', '清除此位置链接'],
    'Topo / Hero (Showcase de Produção)': ['Top / Hero (Production Showcase)', '顶部首屏（生产演示）'],
    "Topo / Hero (Botão 'Watch 4K Speed Run')": ["Top / Hero ('Watch 4K Speed Run' button)", '顶部首屏（“Watch 4K Speed Run”按钮）'],
    'Cabeçotes Modulares (Tools Showcase)': ['Modular Heads (Tools Showcase)', '模块化刀头（刀具展示）'],
    'Galeria de Vídeos — Card 1 (Acrílico / Router)': ['Video Gallery — Card 1 (Acrylic / Router)', '视频库 — 卡片 1（亚克力 / 雕刻）'],
    'Galeria de Vídeos — Card 2 (Embalagens / Cartão)': ['Video Gallery — Card 2 (Packaging / Cardboard)', '视频库 — 卡片 2（包装 / 纸板）'],
    'Galeria de Vídeos — Card 3 (Letras Corpóreas 3D)': ['Video Gallery — Card 3 (3D Channel Letters)', '视频库 — 卡片 3（立体发光字）'],
    'Pré-visualização do Vídeo': ['Video Preview', '视频预览'],
    'Fechar': ['Close', '关闭'],
    'Vídeo TPS': ['TPS Video', 'TPS 视频'],

    // Leads
    'Todos': ['All', '全部'],
    'Novos': ['New', '新询盘'],
    'Em Atendimento': ['In Progress', '跟进中'],
    'Fechados': ['Closed', '已成交'],
    'Por Ler': ['Unread', '未读'],
    'Lidas': ['Read', '已读'],
    'Não Lidas': ['Unread', '未读'],
    'Detalhes do Lead / Cotação': ['Lead / Quote Details', '询盘 / 报价详情'],
    'Detalhes do Pedido de Orçamento': ['Quote Request Details', '报价请求详情'],
    'Responder por E-mail': ['Reply via Email', '通过邮件回复'],
    'Marcar como Não Lida': ['Mark as Unread', '标记为未读'],
    'Marcar como Lida': ['Mark as Read', '标记为已读'],
    'Copiar E-mail': ['Copy Email', '复制邮箱'],
    'E-mail do Cliente': ['Client Email', '客户邮箱'],
    'Equipamento Solicitado': ['Requested Equipment', '意向设备'],
    'Materiais a Cortar': ['Materials to Cut', '切割材料'],
    'Empresa não informada': ['Company not specified', '未提供公司名称'],
    'Não informado': ['Not specified', '未提供'],
    'Nenhum material especificado': ['No material specified', '未指定材料'],
    'Sem mensagem ou observações adicionais.': ['No additional message or notes.', '无补充留言或备注。'],
    'Lead marcado como lido.': ['Lead marked as read.', '询盘已标记为已读。'],
    'Lead marcado como por ler.': ['Lead marked as unread.', '询盘已标记为未读。'],
    'E-mail copiado para a área de transferência!': ['Email copied to clipboard!', '邮箱已复制到剪贴板！'],
    'Não foi possível copiar o e-mail.': ['Could not copy email.', '无法复制邮箱。'],
    'E-mail do cliente não disponível.': ['Client email not available.', '客户邮箱不可用。'],
    'Buscar por cliente, empresa ou material': ['Search by client, company or material', '按客户、公司或材料搜索'],
    'Exportar para Excel / Planilhas': ['Export to Excel / Spreadsheets', '导出到 Excel / 表格'],
    'Exportar CSV': ['Export CSV', '导出 CSV'],
    'Novo Lead': ['New Lead', '新增询盘'],
    'Nome do Cliente': ['Client Name', '客户姓名'],
    'Empresa': ['Company', '公司'],
    'Contatos': ['Contacts', '联系方式'],
    'Equipamento & Materiais': ['Equipment & Materials', '设备与材料'],
    'Mensagem do Cliente': ['Client Message', '客户留言'],
    'Ações': ['Actions', '操作'],
    'Nenhum lead registrado ainda': ['No leads registered yet', '暂无询盘记录'],
    'Nenhum lead encontrado com estes filtros': ['No leads match these filters', '没有符合筛选条件的询盘'],
    'Sem mensagem adicional': ['No additional message', '无附加留言'],
    'Novo': ['New', '新'],
    'Fechado': ['Closed', '已成交'],
    'Fechado / Venda': ['Closed / Sale', '已成交 / 售出'],
    'Excluir': ['Delete', '删除'],
    'Excluir Lead': ['Delete Lead', '删除询盘'],
    'Editar': ['Edit', '编辑'],

    // Settings
    'Identidade e Informações de Contato': ['Identity & Contact Information', '企业标识与联系方式'],
    'Razão Social da Empresa': ['Company Legal Name', '公司全称'],
    'Título Curto da Marca': ['Short Brand Title', '品牌简称'],
    'Subtítulo / Sufixo da Marca': ['Brand Subtitle / Suffix', '品牌副标题 / 后缀'],
    'E-mail Comercial Oficial': ['Official Sales Email', '官方销售邮箱'],
    'Telefone / Hotline de Fábrica': ['Factory Phone / Hotline', '工厂电话 / 热线'],
    'WhatsApp Internacional': ['International WhatsApp', '国际 WhatsApp'],
    'WeChat ID / Contacto WeChat': ['WeChat ID', '微信号 (WeChat ID)'],
    'Ex: tps_technology ou +86 13906740412': ['e.g. tps_technology or +86 13906740412', '例如：tps_technology 或 +86 13906740412'],
    'Endereço Físico da Fábrica / Matriz': ['Factory / Headquarters Address', '工厂 / 总部地址'],
    'Barra de Anúncio e Banner Hero': ['Announcement Bar & Hero Banner', '公告栏与首屏横幅'],
    'Mensagem da Faixa Superior (Top Announcement Bar)': ['Top Announcement Bar Message', '顶部公告栏内容'],
    'Badge Tecnológico (Pill do topo)': ['Technology Badge (top pill)', '技术标签（顶部徽章）'],
    'Título Hero - Linha 1': ['Hero Title - Line 1', '首屏标题 - 第 1 行'],
    'Título Hero - Linha 2 (Destaque em Vermelho)': ['Hero Title - Line 2 (Red Highlight)', '首屏标题 - 第 2 行（红色高亮）'],
    'Velocidade Máx (Destaque)': ['Max Speed (Highlight)', '最高速度（亮点）'],
    'Descrição Principal do Banner': ['Main Banner Description', '横幅主描述'],
    'Estatísticas de Confiança (Faixa de Números)': ['Trust Statistics (Numbers Ribbon)', '信任数据（数字栏）'],
    'Precisão Industrial': ['Industrial Precision', '工业精度'],
    'Países Atendidos': ['Countries Served', '服务国家'],
    'Segurança e Senha do Painel': ['Security & Panel Password', '安全与后台密码'],
    'Nova Senha de Acesso': ['New Password', '新密码'],
    'Deixe em branco para não alterar': ['Leave blank to keep current', '留空则不修改'],
    'Confirmar Nova Senha': ['Confirm New Password', '确认新密码'],
    'Repita a nova senha': ['Repeat the new password', '再次输入新密码'],
    'Salvar Todas as Configurações': ['Save All Settings', '保存全部设置'],

    // Backup
    'Exportar & Importar Banco de Dados': ['Export & Import Database', '导出与导入数据库'],
    'Todos os dados deste site são salvos de forma instantânea e persistente no armazenamento do seu navegador (`localStorage`). Você pode gerar cópias de segurança em JSON para restaurar a qualquer momento': ['All site data is saved instantly and persistently in your browser storage (`localStorage`). You can create JSON backups to restore at any time', '网站所有数据都会即时、持久地保存在浏览器存储（`localStorage`）中。您可以随时生成 JSON 备份用于恢复'],
    'Fazer Backup Completo (JSON)': ['Full Backup (JSON)', '完整备份（JSON）'],
    'Baixe um arquivo contendo todas as máquinas, cabeçotes, vídeos, mensagens recebidas e configurações gerais': ['Download a file containing all machines, heads, videos, received messages and general settings', '下载包含所有机器、刀头、视频、收到的留言及常规设置的文件'],
    'Baixar Arquivo JSON de Backup': ['Download JSON Backup File', '下载 JSON 备份文件'],
    'Restaurar Backup a partir de JSON': ['Restore Backup from JSON', '从 JSON 恢复备份'],
    'Selecione um arquivo de backup baixado anteriormente para carregar todas as configurações': ['Select a previously downloaded backup file to load all settings', '选择之前下载的备份文件以加载全部设置'],
    'Escolher Arquivo JSON': ['Choose JSON File', '选择 JSON 文件'],
    'Zona de Restauração de Fábrica': ['Factory Reset Zone', '恢复出厂设置'],
    'Deseja apagar as modificações personalizadas e restaurar o catálogo e configurações padrão originais de fábrica': ['Do you want to erase custom changes and restore the original factory catalog and settings', '是否清除自定义修改，并恢复原始出厂目录与设置'],
    'Restaurar Padrões de Fábrica': ['Restore Factory Defaults', '恢复出厂默认'],

    // Machine modal
    'Cadastrar Novo Equipamento': ['Add New Equipment', '新增设备'],
    'Código / Modelo da Máquina': ['Machine Code / Model', '机器型号'],
    'Categoria': ['Category', '分类'],
    'Nome da Nova Categoria': ['New Category Name', '新分类名称'],
    'Adicionar': ['Add', '添加'],
    'Cancelar': ['Cancel', '取消'],
    'Título Comercial': ['Commercial Title', '商品名称'],
    'Dimensões da Mesa / Subtítulo': ['Table Size / Subtitle', '台面尺寸 / 副标题'],
    'Destaque / Ribbon Tag': ['Highlight / Ribbon Tag', '角标 / 标签'],
    'Título do Vídeo Demonstrativo': ['Demo Video Title', '演示视频标题'],
    'Link do Vídeo Demonstrativo (YouTube, Vimeo ou MP4)': ['Demo Video Link (YouTube, Vimeo or MP4)', '演示视频链接（YouTube、Vimeo 或 MP4）'],
    'Foto / Imagem do Equipamento (URL ou caminho local)': ['Equipment Photo / Image (URL or local path)', '设备图片（URL 或本地路径）'],
    'Foto do Equipamento': ['Equipment Photo', '设备图片'],
    'Foto do Cabeçote / Ferramenta': ['Head / Tool Photo', '刀头 / 刀具图片'],
    'Carregar Foto do Computador': ['Upload Photo from Computer', '从电脑上传图片'],
    'Clique para escolher ou arraste a imagem aqui': ['Click to choose or drag image here', '点击选择或将图片拖放到此处'],
    'Clique para carregar do computador': ['Click to upload from computer', '点击从电脑上传'],
    'Foto Carregada': ['Photo Uploaded', '图片已上传'],
    'Pronta para o catálogo': ['Ready for catalog', '已就绪，可发布至目录'],
    'Trocar Foto': ['Change Photo', '更换图片'],
    'Remover Foto': ['Remove Photo', '移除图片'],
    'Adicionar Foto': ['Add Photo', '添加图片'],
    'Ou colar link direto da internet / caminho local': ['Or paste direct web link / local path', '或粘贴网络直链 / 本地路径'],
    'Foto carregada com sucesso': ['Photo uploaded successfully', '图片上传成功'],
    'Foto do cabeçote carregada com sucesso': ['Head photo uploaded successfully', '刀头图片上传成功'],
    'Foto removida com sucesso': ['Photo removed successfully', '图片已移除'],
    'Erro ao processar imagem': ['Error processing image', '处理图片时出错'],
    'Erro ao processar imagem para o catálogo': ['Error processing catalog image', '处理目录图片时出错'],
    'Erro ao processar imagem arrastada': ['Error processing dropped image', '处理拖放图片时出错'],
    'Formato de arquivo inválido': ['Invalid file format', '文件格式无效'],
    'Prévia': ['Preview', '预览'],
    'Descrição do Equipamento': ['Equipment Description', '设备描述'],
    'Descreva os materiais suportados, capacidade produtiva e vantagens': ['Describe supported materials, production capacity and advantages', '描述支持的材料、产能及优势'],
    'Especificações Técnicas Principais': ['Main Technical Specifications', '主要技术参数'],
    'Adicionar Campo': ['Add Field', '添加字段'],
    'Nome do Campo (ex: Voltagem)': ['Field Name (e.g. Voltage)', '字段名称（例如：电压）'],
    'Valor (ex: 380V / 50Hz)': ['Value (e.g. 380V / 50Hz)', '参数值（例如：380V / 50Hz）'],
    'Spec 1: Velocidade de Corte': ['Spec 1: Cutting Speed', '参数 1：切割速度'],
    'Spec 2: Espessura de Corte': ['Spec 2: Cutting Thickness', '参数 2：切割厚度'],
    'Spec 3: Precisão / Repetibilidade': ['Spec 3: Precision / Repeatability', '参数 3：精度 / 重复定位精度'],
    'Spec 4: Sistema de Registro / Controle': ['Spec 4: Registration / Control System', '参数 4：定位 / 控制系统'],
    'Salvar Equipamento': ['Save Equipment', '保存设备'],

    // Tool modal
    'Configurar Cabeçote Modular': ['Configure Modular Head', '配置模块化刀头'],
    'Novo Cabeçote Modular': ['New Modular Head', '新增模块化刀头'],
    'Sigla / Badge': ['Code / Badge', '代号 / 标识'],
    'Identificador do Cabeçote': ['Head Identifier', '刀头编号'],
    'Nome Completo da Ferramenta': ['Full Tool Name', '刀具全称'],
    'Subtítulo Curto': ['Short Subtitle', '简短副标题'],
    'Descrição Funcional': ['Functional Description', '功能描述'],
    'Descreva o princípio de corte e aplicações recomendadas': ['Describe the cutting principle and recommended applications', '描述切割原理及推荐应用'],
    'Materiais Recomendados (separados por vírgula)': ['Recommended Materials (comma-separated)', '推荐材料（用逗号分隔）'],
    'Especificações da Ferramenta': ['Tool Specifications', '刀具参数'],
    'Spec 1 (Ex: Curso / Amplitude)': ['Spec 1 (e.g. Stroke / Amplitude)', '参数 1（例如：行程 / 振幅）'],
    'Spec 2 (Ex: Rotação / Oscilação)': ['Spec 2 (e.g. Rotation / Oscillation)', '参数 2（例如：转速 / 振动频率）'],
    'Spec 3 (Ex: Espessura Máxima)': ['Spec 3 (e.g. Max Thickness)', '参数 3（例如：最大厚度）'],
    'Spec 4 (Ex: Encaixe / Collet)': ['Spec 4 (e.g. Mount / Collet)', '参数 4（例如：接口 / 夹头）'],
    'Salvar Cabeçote': ['Save Head', '保存刀头'],

    // Lead modal
    'Registrar / Simular Pedido de Orçamento': ['Register / Simulate Quote Request', '登记 / 模拟报价请求'],
    'Nome do Contato': ['Contact Name', '联系人'],
    'E-mail Corporativo': ['Business Email', '企业邮箱'],
    'WhatsApp / Telefone': ['WhatsApp / Phone', 'WhatsApp / 电话'],
    'Materiais que o cliente deseja cortar': ['Materials the client wants to cut', '客户需切割的材料'],
    'Mensagem / Requisitos do Cliente': ['Client Message / Requirements', '客户留言 / 需求'],
    'Volume estimado, espessuras ou dúvidas específicas': ['Estimated volume, thicknesses or specific questions', '预计用量、厚度或具体问题'],
    'Salvar no CRM': ['Save to CRM', '保存到 CRM'],

    // Placeholders with Portuguese content
    'Ex: Centros de Fresagem CNC ou Corte a Laser': ['e.g. CNC Milling Centers or Laser Cutting', '例如：数控铣削中心或激光切割'],
    'Ex: FLAGSHIP MODEL ou NOVO': ['e.g. FLAGSHIP MODEL or NEW', '例如：FLAGSHIP MODEL 或 NEW'],
    'Ex: Demonstração de Alta Velocidade TPS-2516': ['e.g. TPS-2516 High-Speed Demonstration', '例如：TPS-2516 高速演示'],
    'Ex: Câmera CCD de Alta Resolução': ['e.g. High-Resolution CCD Camera', '例如：高清 CCD 相机'],
    'Ex: Acrílico, Papelão Ondulado, Espuma EVA, Borracha': ['e.g. Acrylic, Corrugated Board, EVA Foam, Rubber', '例如：亚克力、瓦楞纸板、EVA 泡棉、橡胶'],
    'Ex: Até 30 mm': ['e.g. Up to 30 mm', '例如：最大 30 mm'],
    'Ex: Gráfica Alfa Ltda': ['e.g. Alpha Printing Ltd.', '例如：Alpha 印刷有限公司'],
    'Ex: Acrílico 10mm, MDF 6mm, Alucobond': ['e.g. Acrylic 10mm, MDF 6mm, Alucobond', '例如：亚克力 10mm、MDF 6mm、铝塑板'],
    'Ex: Corte a Laser CNC': ['e.g. CNC Laser Cutting', '例如：数控激光切割'],
    'Ex: Carlos Silva ou Operador CNC': ['e.g. Carlos Silva or CNC Operator', '例如：Carlos Silva 或 CNC 操作员'],
    'Ex: carlossilva (min. 3 caracteres)': ['e.g. carlossilva (min. 3 chars)', '例如：carlossilva（至少 3 个字符）'],
    'Ex: assets/tools/eot.png ou https://...': ['e.g. assets/tools/eot.png or https://...', '例如：assets/tools/eot.png 或 https://...'],
    'Ex: assets/tps-2516.png ou https://...': ['e.g. assets/tps-2516.png or https://...', '例如：assets/tps-2516.png 或 https://...'],
    'Ex: https://www.youtube.com/watch?v=... ou https://youtu.be/...': ['e.g. https://www.youtube.com/watch?v=... or https://youtu.be/...', '例如：https://www.youtube.com/watch?v=... 或 https://youtu.be/...'],
    'Mínimo 4 caracteres': ['Minimum 4 characters', '至少 4 个字符'],
    'Repita a palavra-passe': ['Repeat password', '再次输入密码'],
    'Clique para editar': ['Click to edit', '点击编辑'],

    // Toasts & dialogs
    'Login efetuado com sucesso': ['Signed in successfully', '登录成功'],
    'Usuário ou senha inválidos': ['Invalid username or password', '用户名或密码错误'],
    'Sessão finalizada com sucesso': ['Signed out successfully', '已安全退出'],
    'Por favor, digite o nome da nova categoria': ['Please enter the new category name', '请输入新分类名称'],
    'Digite o nome da nova categoria de equipamentos (ex: Centros de Fresagem CNC, Corte a Laser, etc.)': ['Enter the new equipment category name (e.g. CNC Milling Centers, Laser Cutting, etc.)', '请输入新的设备分类名称（例如：数控铣削中心、激光切割等）'],
    'Tem certeza que deseja excluir este lead': ['Are you sure you want to delete this lead', '确定要删除此询盘吗'],
    'Lead removido com sucesso': ['Lead removed successfully', '询盘已删除'],
    'Não há leads para exportar': ['There are no leads to export', '没有可导出的询盘'],
    'Planilha CSV baixada com sucesso': ['CSV spreadsheet downloaded successfully', 'CSV 表格下载成功'],
    'Deseja realmente remover esta máquina do catálogo': ['Do you really want to remove this machine from the catalog', '确定要从目录中移除此机器吗'],
    'Máquina excluída': ['Machine deleted', '机器已删除'],
    'Deseja realmente remover este cabeçote de corte': ['Do you really want to remove this cutting head', '确定要移除此切割刀头吗'],
    'Cabeçote excluído': ['Head deleted', '刀头已删除'],
    'Por favor, informe a URL do vídeo': ['Please enter the video URL', '请输入视频链接'],
    'Novo vídeo adicionado à galeria com sucesso': ['New video added to the gallery successfully', '新视频已添加到视频库'],
    'Vídeo vinculado ao local escolhido com sucesso': ['Video linked to the selected placement successfully', '视频已绑定到所选位置'],
    'Link atualizado com sucesso': ['Link updated successfully', '链接已更新'],
    'Vídeo desvinculado deste local': ['Video unlinked from this placement', '已解除该位置的视频绑定'],
    'Cole o link do vídeo (YouTube, Vimeo ou MP4) para adicionar à galeria': ['Paste the video link (YouTube, Vimeo or MP4) to add it to the gallery', '粘贴视频链接（YouTube、Vimeo 或 MP4）以添加到视频库'],
    'Vídeo adicionado à galeria': ['Video added to the gallery', '视频已添加到视频库'],
    'Deseja remover este card de vídeo da galeria': ['Remove this video card from the gallery', '确定从视频库移除此视频卡片吗'],
    'Vídeo removido da galeria': ['Video removed from the gallery', '视频已从视频库移除'],
    'Novo pedido de orçamento registrado com sucesso': ['New quote request registered successfully', '新报价请求已登记'],
    'A confirmação de senha não confere': ['Password confirmation does not match', '两次输入的密码不一致'],
    'Senha de administrador alterada com sucesso': ['Administrator password changed successfully', '管理员密码修改成功'],
    'Configurações do site atualizadas com sucesso': ['Site settings updated successfully', '网站设置已更新'],
    'ATENÇÃO: Isso restaurará todos os dados de catálogo e configurações para os valores de fábrica. Deseja continuar': ['WARNING: This will restore all catalog data and settings to factory defaults. Continue', '警告：此操作将把所有目录数据和设置恢复为出厂默认值。是否继续'],
    'Dados de fábrica restaurados com sucesso': ['Factory data restored successfully', '出厂数据已恢复'],
    'Backup JSON importado e aplicado com sucesso': ['JSON backup imported and applied successfully', 'JSON 备份已导入并应用'],

    // Video upload & management
    'Vincular Vídeo ao Site': ['Link Video to Website', '为网站关联视频'],
    'Carregue um vídeo do seu computador (.mp4, .webm) ou cole um link do YouTube/Vimeo': ['Upload a video from your computer (.mp4, .webm) or paste a YouTube/Vimeo link', '从电脑上传视频（.mp4、.webm）或粘贴 YouTube/Vimeo 链接'],
    'Carregar do Computador': ['Upload from Computer', '从电脑上传'],
    'Link da Web (YouTube/Vimeo)': ['Web Link (YouTube/Vimeo)', '网络链接（YouTube/Vimeo）'],
    'Selecionar Ficheiro de Vídeo (.mp4, .webm, .mov)': ['Select Video File (.mp4, .webm, .mov)', '选择视频文件（.mp4、.webm、.mov）'],
    'Clique para escolher o vídeo do computador': ['Click to choose video from computer', '点击从电脑选择视频'],
    'Procurar': ['Browse', '浏览'],
    'Carregar Vídeo': ['Upload Video', '上传视频'],
    'Vídeo Demonstrativo do Equipamento': ['Equipment Demo Video', '设备演示视频'],
    'Ou cole o link do YouTube, Vimeo ou MP4': ['Or paste YouTube, Vimeo or MP4 link', '或粘贴 YouTube、Vimeo、MP4 链接'],
    'Ficheiro local selecionado': ['Local file selected', '已选择本地文件'],
    'Por favor, selecione um arquivo de vídeo do computador': ['Please select a video file from your computer', '请选择电脑中的视频文件'],
    'Por favor, selecione um ficheiro de vídeo do computador': ['Please select a video file from your computer', '请选择电脑中的视频文件'],
    'Erro ao guardar vídeo no armazenamento local': ['Error saving video in local storage', '在本地存储保存视频时出错'],
    'Erro ao processar ficheiro de vídeo': ['Error processing video file', '处理视频文件时出错'],
    'Erro ao guardar vídeo local da máquina': ['Error saving local machine video', '保存机器本地视频时出错'],
    'Nenhum vídeo configurado para pré-visualização': ['No video configured for preview', '未配置可供预览的视频'],
    'Vídeo Local': ['Local Video', '本地视频'],
    'Substituir Vídeo': ['Replace Video', '替换视频'],
    'Remover Vídeo': ['Remove Video', '移除视频'],
    'Testar Vídeo': ['Test Video', '测试视频'],
    'Vídeo demonstrativo': ['Demo video', '演示视频'],

    // User Management & Security
    'Utilizador': ['User', '用户'],
    'Utilizadores': ['Users', '用户'],
    'Utilizadores e Segurança do Painel': ['Users & Panel Security', '用户与后台安全'],
    'Gerencie os utilizadores com permissão de acesso ao painel administrativo e defina as respetivas palavras-passe': ['Manage users authorized to access the admin panel and configure their passwords', '管理有权访问管理后台的用户并配置其密码'],
    'Criar Novo Utilizador': ['Create New User', '创建新用户'],
    'Novo Utilizador': ['New User', '新用户'],
    'Nome Completo / Exibição': ['Full Name / Display', '姓名 / 显示名称'],
    'Nome de Utilizador / Login': ['Username / Login', '用户名 / 登录名'],
    'Palavra-passe': ['Password', '密码'],
    'Confirmar Palavra-passe': ['Confirm Password', '确认密码'],
    'Papel / Permissão': ['Role / Permission', '角色 / 权限'],
    'Super Admin': ['Super Admin', '超级管理员'],
    'Gestor / Editor': ['Manager / Editor', '管理员 / 编辑'],
    'Gestor': ['Manager', '管理员'],
    'Salvar Utilizador': ['Save User', '保存用户'],
    'Alterar Palavra-passe': ['Change Password', '修改密码'],
    'Mudar Senha': ['Change Password', '修改密码'],
    'Atualizar Senha': ['Update Password', '更新密码'],
    'Utilizador selecionado': ['Selected user', '已选用户'],
    'Alteração Rápida da Minha Senha': ['Quick Change Current Password', '快速修改当前密码'],
    'Geral & Segurança': ['General & Security', '常规与安全'],
    'Parceiros Globais': ['Global Partners', '全球合作伙伴'],
    'Gerencie os distribuidores e parceiros globais exibidos no site': ['Manage global distributors and partners displayed on the website', '管理网站上展示的全球经销商与合作伙伴'],
    'Novo Parceiro': ['New Partner', '新增合作伙伴'],
    'Editar Parceiro': ['Edit Partner', '编辑合作伙伴'],
    'Nome do Parceiro': ['Partner Name', '合作伙伴名称'],
    'Região': ['Region', '地区'],
    'Europa': ['Europe', '欧洲'],
    'Américas': ['Americas', '美洲'],
    'Ásia & Global': ['Asia & Global', '亚洲及全球'],
    'País': ['Country', '国家'],
    'Bandeira (Emoji)': ['Flag (Emoji)', '国旗（表情符号）'],
    'Website / URL Oficial': ['Official Website URL', '官方网站链接'],
    'Descrição do Parceiro': ['Partner Description', '合作伙伴简介'],
    'Logótipo do Parceiro': ['Partner Logo', '合作伙伴标志'],
    'Carregar Logótipo do Computador': ['Upload Logo from Computer', '从电脑上传标志'],
    'Salvar Parceiro': ['Save Partner', '保存合作伙伴'],
    'Nenhum parceiro registado ainda': ['No partners registered yet', '暂无合作伙伴记录'],
    'Deseja realmente remover este parceiro': ['Do you really want to remove this partner', '确定要移除此合作伙伴吗'],
    'Parceiro excluído': ['Partner deleted', '合作伙伴已删除'],
    'Logótipo carregado com sucesso': ['Logo uploaded successfully', '标志上传成功'],
    'Sessão Atual': ['Current Session', '当前会话'],
    'Criado em': ['Created At', '创建时间'],
    'Função': ['Role', '角色'],
    'Ações': ['Actions', '操作'],
    'Excluir Utilizador': ['Delete User', '删除用户'],
    'Nenhum utilizador encontrado': ['No users found', '未找到用户'],
    'Senha alterada com sucesso': ['Password changed successfully', '密码修改成功'],

    // Document title
    'TPS Technology | Painel Administrativo': ['TPS Technology | Admin Panel', 'TPS Technology | 管理后台']
  };

  const STATUS = { novo: ['New', '新询盘'], contatado: ['In Progress', '跟进中'], fechado: ['Closed', '已成交'] };

  // [regex, enReplacement, zhReplacement] — replacement may be a string or function(match, ...groups)
  const PATTERNS = [
    [/^(\d+) novos$/, '$1 new', '$1 条新询盘'],
    [/^(\d+) por ler$/, '$1 unread', '$1 条未读'],
    [/^Categoria "(.+)" criada com sucesso$/, 'Category "$1" created successfully', '分类“$1”创建成功'],
    [/^Máquina: (.+)$/, 'Machine: $1', '机器：$1'],
    [/^Máquina (.+) salva com sucesso$/, 'Machine $1 saved successfully', '机器 $1 保存成功'],
    [/^Parceiro (.+) salvo com sucesso$/, 'Partner $1 saved successfully', '合作伙伴 $1 保存成功'],
    [/^Foto do equipamento (.+) atualizada com sucesso$/, 'Photo for equipment $1 updated successfully', '设备 $1 的图片更新成功'],
    [/^Cabeçote (.+) salvo com sucesso$/, 'Head $1 saved successfully', '刀头 $1 保存成功'],
    [/^Editar (.+)$/, 'Edit $1', '编辑 $1'],
    [/^Status atualizado para: (.+)$/,
      (m, s) => 'Status updated to: ' + (STATUS[s] ? STATUS[s][0] : s),
      (m, s) => '状态已更新为：' + (STATUS[s] ? STATUS[s][1] : s)],
    [/^Erro ao importar: (.+)$/, 'Import error: $1', '导入失败：$1'],
    [/^Link ativo: (.+)$/, 'Active link: $1', '当前链接：$1'],
    [/^Link padrão TPS em reprodução \((.+)\)$/, 'Default TPS link playing ($1)', '正在播放 TPS 默认链接（$1）'],
    [/^Galeria de Vídeos — Card (#?\d+)$/, 'Video Gallery — Card $1', '视频库 — 卡片 $1'],
    [/^Spec (\d)$/, 'Spec $1', '参数 $1'],
    [/^Mat: (.+)$/, 'Mat: $1', '材料：$1'],
    [/^Ex: (.+)$/,
      (m, s) => 'e.g. ' + s.replace(/ ou /g, ' or '),
      (m, s) => '例如：' + s.replace(/ ou /g, ' 或 ')],
    [/^Vídeo "(.+)" adicionado à galeria!$/, 'Video "$1" added to the gallery!', '视频“$1”已添加到视频库！'],
    [/^Vídeo "(.+)" vinculado com sucesso!$/, 'Video "$1" linked successfully!', '视频“$1”绑定成功！'],
    [/^Vídeo "(.+)" carregado com sucesso para este local!$/, 'Video "$1" uploaded successfully for this placement!', '视频“$1”已成功上传至该位置！'],
    [/^Vídeo local "(.+)" carregado com sucesso!$/, 'Local video "$1" uploaded successfully!', '本地视频“$1”上传成功！'],
    [/^Demonstração: (.+)$/, 'Demo: $1', '演示：$1'],
    [/^📁 Ficheiro local do computador: (.+)$/, '📁 Local computer file: $1', '📁 电脑本地文件：$1'],
    [/^Utilizador "(.+)" criado com sucesso!$/, 'User "$1" created successfully!', '用户“$1”创建成功！'],
    [/^Utilizador "(.+)" removido com sucesso\.$/, 'User "$1" removed successfully.', '用户“$1”已删除。'],
    [/^Tem a certeza que deseja remover o utilizador "(.+)"\?$/, 'Are you sure you want to remove user "$1"?', '确定要删除用户“$1”吗？']
  ];

  const norm = (s) => s.replace(/\s+/g, ' ').trim();
  const LOOKUP = {};
  Object.keys(DICT).forEach((k) => { LOOKUP[norm(k)] = DICT[k]; });

  const LEAD_RE = /^[^\p{L}]*/u;
  const TRAIL_RE = /[\s→:*.…!?]*$/u;
  const ZH_PUNCT = { ':': '：', '?': '？', '!': '！' };

  function applyPatterns(text) {
    const idx = LANG === 'zh' ? 2 : 1;
    for (const p of PATTERNS) {
      if (p[0].test(text)) return text.replace(p[0], p[idx]);
    }
    return null;
  }

  function translate(src) {
    if (!src || typeof src !== 'string') return src;
    const idx = LANG === 'zh' ? 1 : 0;
    const m = src.match(/^(\s*)([\s\S]*?)(\s*)$/);
    const wsL = m[1], body = norm(m[2]), wsR = m[3];
    if (!body) return src;

    let trail = (body.match(TRAIL_RE) || [''])[0];
    let noTrail = body.slice(0, body.length - trail.length);
    const lead = (noTrail.match(LEAD_RE) || [''])[0];
    const core = noTrail.slice(lead.length);
    if (!core) return src;

    const exactHit = LOOKUP[noTrail];
    if (exactHit) return wsL + exactHit[idx] + fixTrail(trail) + wsR;

    const hit = LOOKUP[core];
    if (hit) return wsL + lead + hit[idx] + fixTrail(trail) + wsR;

    let out = applyPatterns(noTrail);
    if (out !== null) return wsL + out + fixTrail(trail) + wsR;

    out = applyPatterns(core);
    if (out !== null) return wsL + lead + out + fixTrail(trail) + wsR;

    return src;
  }

  function fixTrail(trail) {
    if (LANG !== 'zh') return trail;
    return trail.replace(/[:?!]/g, (c) => ZH_PUNCT[c]);
  }

  // ---- DOM translation -------------------------------------------------
  const SKIP_TAGS = new Set(['SCRIPT', 'STYLE', 'TEXTAREA', 'CODE', 'NOSCRIPT']);
  const SKIP_ATTR_TAGS = new Set(['SCRIPT', 'STYLE', 'CODE', 'NOSCRIPT']);
  const ATTRS = ['placeholder', 'title', 'alt'];
  const textState = new WeakMap();
  const attrState = new WeakMap();

  function isSkipped(el, tagSet = SKIP_TAGS) {
    for (let n = el; n && n.nodeType === 1; n = n.parentElement) {
      if (tagSet.has(n.tagName) || n.hasAttribute('data-no-i18n')) return true;
    }
    return false;
  }

  function processText(node) {
    const parent = node.parentElement;
    if (!parent || isSkipped(parent, SKIP_TAGS)) return;
    const cur = node.nodeValue;
    if (!cur || !cur.trim()) return;
    const rec = textState.get(node);
    if (rec && cur === rec.out && rec.lang === LANG) return;
    const src = rec && cur === rec.out ? rec.src : cur;
    const out = translate(src);
    textState.set(node, { src, out, lang: LANG });
    if (out !== cur) node.nodeValue = out;
  }

  function processAttrs(el) {
    if (isSkipped(el, SKIP_ATTR_TAGS)) return;
    let state = attrState.get(el);
    if (!state) { state = {}; attrState.set(el, state); }
    ATTRS.forEach((a) => {
      if (!el.hasAttribute(a)) return;
      const cur = el.getAttribute(a);
      const rec = state[a];
      if (rec && cur === rec.out && rec.lang === LANG) return;
      const src = rec && cur === rec.out ? rec.src : cur;
      const out = translate(src);
      state[a] = { src, out, lang: LANG };
      if (out !== cur) el.setAttribute(a, out);
    });
  }

  function walk(root) {
    if (!root) return;
    if (root.nodeType === 3) { processText(root); return; }
    if (root.nodeType !== 1) return;
    if (isSkipped(root, SKIP_ATTR_TAGS)) return;
    processAttrs(root);
    const tw = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT);
    let n;
    while ((n = tw.nextNode())) {
      if (n.nodeType === 3) processText(n);
      else processAttrs(n);
    }
  }

  let docTitleSrc = document.title;
  function translateAll() {
    document.documentElement.lang = LANG === 'zh' ? 'zh-CN' : 'en';
    document.title = translate(docTitleSrc);
    walk(document.body);
    updateSwitches();
  }

  const observer = new MutationObserver((mutations) => {
    for (const m of mutations) {
      if (m.type === 'characterData') processText(m.target);
      else if (m.type === 'attributes') processAttrs(m.target);
      else m.addedNodes.forEach(walk);
    }
  });

  // ---- Native dialogs ---------------------------------------------------
  const nativeAlert = window.alert.bind(window);
  const nativeConfirm = window.confirm.bind(window);
  const nativePrompt = window.prompt.bind(window);
  window.alert = (msg) => nativeAlert(translate(String(msg ?? '')));
  window.confirm = (msg) => nativeConfirm(translate(String(msg ?? '')));
  window.prompt = (msg, def) => nativePrompt(translate(String(msg ?? '')), def);

  // ---- Language switch UI -----------------------------------------------
  function injectStyles() {
    const css = `
      .lang-switch { display: inline-flex; border: 1px solid var(--tps-border, #2A2F36); border-radius: 8px; overflow: hidden; background: rgba(255,255,255,0.03); }
      .lang-switch button { background: transparent; border: none; color: #9CA3AF; font-size: 12px; font-weight: 700; padding: 6px 10px; cursor: pointer; transition: all 0.2s; }
      .lang-switch button:hover { color: #fff; }
      .lang-switch button.active { background: var(--tps-red, #E11938); color: #fff; }
      .login-card { position: relative; }
      .login-card > .lang-switch { position: absolute; top: 14px; right: 14px; }
    `;
    const style = document.createElement('style');
    style.setAttribute('data-no-i18n', '');
    style.textContent = css;
    document.head.appendChild(style);
  }

  function createSwitch() {
    const wrap = document.createElement('div');
    wrap.className = 'lang-switch';
    wrap.setAttribute('data-no-i18n', '');
    wrap.innerHTML = '<button type="button" data-lang="en">EN</button><button type="button" data-lang="zh">中文</button>';
    wrap.addEventListener('click', (e) => {
      const btn = e.target.closest('button[data-lang]');
      if (btn) setLang(btn.dataset.lang);
    });
    return wrap;
  }

  function updateSwitches() {
    document.querySelectorAll('.lang-switch button[data-lang]').forEach((b) => {
      b.classList.toggle('active', b.dataset.lang === LANG);
    });
  }

  function setLang(lang) {
    if (!SUPPORTED.includes(lang) || lang === LANG) return;
    LANG = lang;
    localStorage.setItem(STORAGE_KEY, lang);
    translateAll();
  }

  function init() {
    injectStyles();
    const topRight = document.querySelector('.topbar-right');
    if (topRight) topRight.insertBefore(createSwitch(), topRight.firstChild);
    const loginCard = document.querySelector('.login-card');
    if (loginCard) loginCard.insertBefore(createSwitch(), loginCard.firstChild);
    translateAll();
    observer.observe(document.body, {
      childList: true, subtree: true, characterData: true,
      attributes: true, attributeFilter: ATTRS
    });
  }

  window.tpsAdminI18n = { translate, setLang, getLang: () => LANG };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
