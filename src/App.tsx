import { useState, useMemo } from 'react';
import { 
  TrendingUp, 
  Users, 
  Eye, 
  MousePointer, 
  Globe, 
  Share2, 
  ArrowUpRight, 
  Sparkles, 
  Download, 
  CheckCircle2, 
  Info, 
  Layers, 
  Zap, 
  Play, 
  EyeOff,
  Instagram,
  Facebook,
  HelpCircle
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// Define TS Interfaces
interface ChannelData {
  id: string;
  name: string;
  platform: 'instagram' | 'facebook';
  type: string;
  reach: number;
  impressions: number;
  engagement: number;
  focus: string;
  details: string;
  clicks?: number;
  likes?: number;
  comments?: number;
  screenshot?: string;
}

export default function App() {
  // State management
  const [selectedMetric, setSelectedMetric] = useState<'reach' | 'impressions' | 'clicks' | 'sessions'>('reach');
  const [activeTab, setActiveTab] = useState<'all' | 'channels' | 'site'>('all');
  const [showAlert, setShowAlert] = useState<string | null>(null);

  // Raw Report Data
  const reportMetadata = {
    campaign: "PATROCÍNIO | Wallpaper & Calendário (VEJA E VANISH)",
    periodSocial: "14 de Maio de 2026",
    periodSite: "Consolidado de Maio de 2026",
    brand1: "Veja",
    brand2: "Vanish",
  };

  const kpis = {
    reach: {
      id: 'reach' as const,
      label: "Alcance Total",
      value: 87334,
      formatted: "87.334",
      unit: "pessoas únicas",
      description: "Número total de usuários únicos que visualizaram a campanha nas redes sociais.",
      marketingImportance: "Mede o tamanho do público conquistado e a visibilidade inicial da parceria entre as marcas.",
      growth: "+15.4%",
      color: "from-blue-500 to-cyan-400"
    },
    impressions: {
      id: 'impressions' as const,
      label: "Impressões Totais",
      value: 119741,
      formatted: "119.741",
      unit: "exibições",
      description: "Total de vezes que o conteúdo do parceiro foi exibido na tela dos usuários.",
      marketingImportance: "Avalia a frequência do impacto. Um público visualizou os criativos em média 1,37 vezes.",
      growth: "+18.2%",
      color: "from-purple-500 to-pink-500"
    },
    clicks: {
      id: 'clicks' as const,
      label: "Cliques no Link",
      value: 528,
      formatted: "528",
      unit: "cliques (Stories)",
      description: "Cliques originados exclusivamente do adesivo de link nos Stories do Instagram.",
      marketingImportance: "A principal métrica de intenção de compra e engajamento ativo direto com o criativo.",
      growth: "+8.9%",
      color: "from-pink-500 to-rose-400"
    },
    sessions: {
      id: 'sessions' as const,
      label: "Sessões no Site",
      value: 1508,
      formatted: "1.508",
      unit: "visitas qualificadas",
      description: "Visitas registradas no hotsite assai.com.br/calendario vindas do tráfego geral.",
      marketingImportance: "Representa a retenção e o interesse de fundo de funil, onde o cliente navega no calendário.",
      growth: "+22.4%",
      color: "from-emerald-500 to-teal-400"
    }
  };

  const channels: ChannelData[] = [
    {
      id: 'ig_stories',
      name: 'Instagram Stories',
      platform: 'instagram',
      type: 'Stories Interativo',
      reach: 60318,
      impressions: 71473,
      engagement: 1.05,
      focus: 'Conversão & Cliques',
      details: 'Responsável pela maior taxa de cliques diretos nas redes (528 cliques). O formato vertical imersivo com link se provou o canal mais rentável da campanha.',
      clicks: 528,
      screenshot: 'https://i.imgur.com/m0zpZQH.png'
    },
    {
      id: 'ig_feed',
      name: 'Instagram Feed',
      platform: 'instagram',
      type: 'Post Estático / Carrossel',
      reach: 20343,
      impressions: 37732,
      engagement: 0.58,
      focus: 'Branding & Social Proof',
      details: 'Gerou interações de marca valiosas com 80 curtidas e 23 comentários qualificados, mas apresentou menor taxa de engajamento.',
      likes: 80,
      comments: 23,
      screenshot: 'https://i.imgur.com/BuJTgLX.png'
    },
    {
      id: 'fb_post',
      name: 'Facebook Post',
      platform: 'facebook',
      type: 'Post de Página',
      reach: 6673,
      impressions: 10536,
      engagement: 1.08,
      focus: 'Eficiência de Custo',
      details: 'Apresentou a maior taxa de engajamento do ecossistema de redes (1,08%). Mostra que o público do Facebook respondeu de forma ultra-proporcional.',
      screenshot: 'https://i.imgur.com/BuJTgLX.png'
    }
  ];

  const sitePerformance = {
    activeUsers: { value: "1.265", label: "Usuários Ativos", desc: "Visitantes únicos com interação contínua na página" },
    engagementRate: { value: "63,38%", label: "Taxa de Engajamento", desc: "Percentual de sessões que duraram mais de 10 segundos ou tiveram conversão" },
    avgTime: { value: "33s", label: "Tempo Médio", desc: "Tempo de permanência ativa na leitura do calendário e wallpapers" }
  };

  const insights = [
    {
      id: 1,
      title: "Stories é o Motor de Conversão do Projeto",
      type: "success",
      percentage: "69%",
      badge: "Performance Máxima",
      text: "Stories concentrou 69% de todo o alcance social e foi a única fonte de cliques (528) para o site de Veja e Vanish. O dinamismo do link inserido direto no conteúdo vertical gerou uma ponte instantânea com o usuário.",
      recommendation: "Aumentar a verba e os dias de veiculação em Stories nos próximos patrocínios, testando carrosséis de Stories e enquetes interativas."
    },
    {
      id: 2,
      title: "Feed do Instagram Apresentou Baixa Resposta",
      type: "warning",
      percentage: "0.58%",
      badge: "Ponto de Atenção",
      text: "O feed gerou menor taxa de engajamento da campanha (0,58%). Embora o alcance de 20 mil pessoas seja importante para branding (gerando 80 curtidas e 23 comentários), o formato estático gerou pouca tração orgânica.",
      recommendation: "Substituir imagens estáticas por vídeos curtos (Reels) que demonstrem o uso real dos produtos Veja & Vanish integrados ao calendário de tarefas."
    },
    {
      id: 3,
      title: "Eficiência Orgânica no Facebook",
      type: "info",
      percentage: "1.08%",
      badge: "Oportunidade de Ouro",
      text: "Mesmo com alcance menor (6.673 pessoas), o Facebook obteve a maior taxa de engajamento relativa da campanha (1,08%), indicando que a base de seguidores é altamente propensa a consumir guias e calendários de limpeza.",
      recommendation: "Criar publicações específicas com dicas rápidas e direcionadas para esta rede, aplicando uma fatia extra de impulsionamento pago."
    }
  ];

  // Handle fake download
  const handleExport = (type: string) => {
    setShowAlert(`Relatório exportado com sucesso no formato ${type}! (Simulação de Download)`);
    setTimeout(() => {
      setShowAlert(null);
    }, 3500);
  };

  return (
    <div className="min-h-screen bg-[#F4F4F5] text-[#18181B] font-sans selection:bg-blue-600 selection:text-white antialiased transition-all duration-300">
      
      {/* Toast Alert Simulation */}
      <AnimatePresence>
        {showAlert && (
          <motion.div 
            initial={{ opacity: 0, y: -50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            className="fixed top-6 right-6 z-50 bg-white border border-emerald-500/30 text-emerald-700 px-5 py-4 rounded-xl shadow-2xl shadow-emerald-950/5 flex items-center gap-3 backdrop-blur-md"
            id="toast-alert"
          >
            <div className="p-1.5 bg-emerald-500/10 rounded-lg">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 animate-bounce" />
            </div>
            <div>
              <p className="font-bold text-sm text-zinc-900">Ação Executada</p>
              <p className="text-xs text-zinc-600">{showAlert}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Top Ambient Glows */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-blue-600/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-purple-600/5 rounded-full blur-[120px] pointer-events-none" />

      {/* Primary Container */}
      <div className="mx-auto transition-all duration-300 max-w-7xl px-4 md:px-6 lg:px-8 py-8">
        
        {/* HEADER SECTION */}
        <header className="flex flex-col md:flex-row justify-between items-stretch md:items-center bg-white p-6 rounded-2xl border border-zinc-200/80 shadow-sm mb-8 gap-6" id="dashboard-header">
          <div className="flex flex-col">
            <div className="flex items-center gap-3 mb-1">
              <span className="text-xs font-bold tracking-[0.2em] text-zinc-500 uppercase">Relatório de Performance</span>
              <div className="h-[1px] w-8 bg-zinc-300"></div>
              <span className="text-xs font-semibold text-blue-600">MAIO 2026</span>
            </div>
            <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight text-zinc-900 leading-tight">
              PATROCÍNIO <span className="text-zinc-400">|</span> <span className="text-blue-600">{reportMetadata.brand1.toUpperCase()}</span> & <span className="text-purple-600">{reportMetadata.brand2.toUpperCase()}</span>
            </h1>
            <p className="text-sm text-zinc-500 mt-1 italic">Wallpaper & Calendário • Ecossistema Digital Integrado</p>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            {/* Logos superior lateral */}
            <div className="flex items-center gap-3 bg-zinc-50/50 px-3 py-1.5 rounded-xl border border-zinc-200/80">
              <img 
                src="https://i.imgur.com/ihchsJt.png" 
                alt="Logo Empresa" 
                className="h-8 w-auto object-contain" 
                referrerPolicy="no-referrer"
                id="header-company-logo"
              />
              <div className="h-4 w-[1px] bg-zinc-300"></div>
              <img 
                src="https://i.imgur.com/lAyMWKF.png" 
                alt="Logo Agência" 
                className="h-8 w-auto object-contain" 
                referrerPolicy="no-referrer"
                id="header-agency-logo"
              />
            </div>

            <div className="flex gap-3 text-right">
              <div className="bg-zinc-50 px-4 py-2 rounded-xl border border-zinc-200">
                <p className="text-[10px] text-zinc-500 uppercase font-bold tracking-wider">Redes Sociais</p>
                <p className="text-xs font-semibold text-zinc-800">{reportMetadata.periodSocial}</p>
              </div>
              <div className="bg-zinc-50 px-4 py-2 rounded-xl border border-zinc-200">
                <p className="text-[10px] text-zinc-500 uppercase font-bold tracking-wider">Site Consolidado</p>
                <p className="text-xs font-semibold text-zinc-800">{reportMetadata.periodSite}</p>
              </div>
            </div>

            {/* Controls */}
            <div className="flex items-center gap-2">
              <div className="relative group">
                <button 
                  className="flex items-center gap-2 px-4 py-2 bg-zinc-100 hover:bg-zinc-200 border border-zinc-200 rounded-xl font-semibold text-xs text-zinc-700 transition-all cursor-pointer"
                  id="btn-export"
                >
                  <Download className="w-3.5 h-3.5 text-blue-500" />
                  <span>Exportar</span>
                </button>
                <div className="absolute right-0 mt-2 w-44 bg-white border border-zinc-200 rounded-xl shadow-xl hidden group-hover:block z-30 overflow-hidden">
                  <button onClick={() => handleExport('PDF Executivo')} className="w-full text-left px-4 py-2.5 text-xs hover:bg-zinc-50 text-zinc-700 transition-colors">PDF Executivo</button>
                  <button onClick={() => handleExport('Excel Completo')} className="w-full text-left px-4 py-2.5 text-xs hover:bg-zinc-50 text-zinc-700 transition-colors">Planilha Excel (Dados)</button>
                  <button onClick={() => handleExport('Apresentação PPTX')} className="w-full text-left px-4 py-2.5 text-xs hover:bg-zinc-50 text-zinc-700 transition-colors">PowerPoint (PPTX)</button>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* BIG NUMBERS SECTION */}
        <section className="mb-8" id="section-big-numbers">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xs uppercase font-bold font-mono tracking-widest text-zinc-500 flex items-center gap-2">
              <Layers className="w-3.5 h-3.5 text-blue-500" /> KPIs Principais de Performance (Clique para ver análises)
            </h2>
            <span className="text-xs text-zinc-500 font-mono">Maio 2026</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {Object.values(kpis).map((kpi) => {
              const isSelected = selectedMetric === kpi.id;
              return (
                <div 
                  key={kpi.id}
                  onClick={() => setSelectedMetric(kpi.id)}
                  className={`group relative p-5 rounded-2xl cursor-pointer transition-all duration-300 stat-card overflow-hidden ${
                    isSelected 
                      ? 'ring-2 ring-purple-500/50 shadow-xl shadow-purple-950/5' 
                      : ''
                  }`}
                  id={`kpi-card-${kpi.id}`}
                >
                  <div className="relative flex justify-between items-start">
                    <span className="text-xs font-bold text-zinc-500 uppercase tracking-widest group-hover:text-zinc-700">
                      {kpi.label}
                    </span>
                    {kpi.id === 'clicks' ? (
                      <span className="tag-green px-1.5 py-0.5 rounded text-[9px] uppercase font-bold shrink-0">Recorde</span>
                    ) : (
                      <span className={`text-xs font-bold ${kpi.id === 'impressions' ? 'text-blue-600' : 'text-emerald-600'}`}>{kpi.growth}</span>
                    )}
                  </div>

                  <div className="relative mt-4 flex items-baseline gap-2">
                    <h2 className={`text-4xl font-black tracking-tight ${
                      kpi.id === 'clicks' ? 'text-blue-600' : kpi.id === 'sessions' ? 'text-purple-600' : 'text-zinc-900'
                    }`}>
                      {kpi.formatted}
                    </h2>
                    <span className="text-[10px] font-bold text-zinc-500 truncate uppercase tracking-wider">
                      {kpi.id === 'reach' ? 'Pessoas' : kpi.id === 'impressions' ? 'Exibições' : kpi.id === 'clicks' ? 'Cliques' : 'Visitas'}
                    </span>
                  </div>

                  <p className="text-[10px] text-zinc-600 mt-2 leading-tight">
                    {kpi.description}
                  </p>

                  <div className="relative mt-3 pt-3 border-t border-zinc-100 flex items-center justify-between">
                    <span className="text-[10px] font-semibold text-zinc-500 group-hover:text-purple-600 transition-colors flex items-center gap-1">
                      <TrendingUp className="w-3 h-3 text-purple-600" /> Analisar distribuição
                    </span>
                    <div className={`w-1.5 h-1.5 rounded-full ${isSelected ? 'bg-purple-500' : 'bg-zinc-200 group-hover:bg-zinc-400'} transition-colors`} />
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* NAVIGATION TABS FOR SUB-SECTIONS */}
        <div className="mb-6 flex overflow-x-auto pb-2 scrollbar-none border-b border-zinc-200 gap-2" id="dashboard-tabs">
          <button 
            onClick={() => setActiveTab('all')}
            className={`px-4 py-2 rounded-lg text-xs font-semibold tracking-wider uppercase whitespace-nowrap transition-all cursor-pointer ${
              activeTab === 'all' 
                ? 'bg-zinc-900 text-white shadow' 
                : 'text-zinc-500 hover:text-zinc-800 hover:bg-zinc-100'
            }`}
          >
            Visão Geral Integrada
          </button>
          <button 
            onClick={() => setActiveTab('channels')}
            className={`px-4 py-2 rounded-lg text-xs font-semibold tracking-wider uppercase whitespace-nowrap transition-all cursor-pointer ${
              activeTab === 'channels' 
                ? 'bg-zinc-900 text-white shadow' 
                : 'text-zinc-500 hover:text-zinc-800 hover:bg-zinc-100'
            }`}
          >
            Análise por Canal
          </button>
          <button 
            onClick={() => setActiveTab('site')}
            className={`px-4 py-2 rounded-lg text-xs font-semibold tracking-wider uppercase whitespace-nowrap transition-all cursor-pointer ${
              activeTab === 'site' 
                ? 'bg-zinc-900 text-white shadow' 
                : 'text-zinc-500 hover:text-zinc-800 hover:bg-zinc-100'
            }`}
          >
            Sessões & Site
          </button>
        </div>

        {/* CONTENT DYNAMICS BASED ON SELECTED KPI AND TABS */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-8">
          
          {/* LEFT 8 COLS: VISUALS, CHARTS & METRICS BREAKDOWN */}
          <div className="lg:col-span-8 space-y-6">
            
            {/* DYNAMIC METRIC INTERACTION PANEL */}
            <div className="glass rounded-2xl p-6 relative overflow-hidden" id="panel-kpi-detail">
              <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/5 rounded-full blur-2xl pointer-events-none" />
              
              <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 mb-5 border-b border-zinc-200 gap-3">
                <div className="flex items-center gap-2">
                  <span className="p-2 bg-purple-500/10 rounded-xl text-purple-600">
                    <Sparkles className="w-5 h-5" />
                  </span>
                  <div>
                    <h3 className="text-sm font-bold text-zinc-900 uppercase tracking-wider">Análise de Canal</h3>
                    <p className="text-xs text-zinc-500">Exibindo distribuição para: <strong className="text-purple-600 uppercase">{kpis[selectedMetric].label}</strong></p>
                  </div>
                </div>
                
                <div className="text-xs text-zinc-600 font-mono bg-zinc-100 border border-zinc-200 px-2.5 py-1 rounded">
                  Frequência Média Total: 1.37x
                </div>
              </div>

              {/* Informative explanation text */}
              <div className="p-4 bg-zinc-50 border border-zinc-200 rounded-xl mb-6 flex gap-3">
                <Info className="w-5 h-5 text-blue-500 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold text-zinc-800 uppercase tracking-wider mb-1">Impacto Executivo: O que este número representa?</h4>
                  <p className="text-xs text-zinc-600 leading-relaxed">
                    {kpis[selectedMetric].marketingImportance}
                  </p>
                </div>
              </div>

              {/* CUSTOM HIGH-QUALITY GRAPHIC DESIGN (SVG/Tailwind) representing channels metric breakdown */}
              <div>
                <h4 className="text-xs uppercase font-bold font-mono tracking-widest text-zinc-500 mb-4 border-b border-zinc-200 pb-2">Participação Proporcional por Canal (Alcance Social)</h4>
                
                <div className="space-y-4">
                  {/* IG Stories Segment */}
                  <div className="bg-zinc-50/50 p-4 rounded-xl border border-zinc-200">
                    <div className="flex justify-between text-xs mb-1.5">
                      <span className="flex items-center gap-1.5 font-bold text-zinc-800">
                        <Instagram className="w-3.5 h-3.5 text-pink-500" /> Instagram Stories
                      </span>
                      <span className="font-mono text-zinc-600 font-medium">
                        {selectedMetric === 'reach' && '60.318 alcance (69.1%)'}
                        {selectedMetric === 'impressions' && '71.473 imp. (59.7%)'}
                        {selectedMetric === 'clicks' && '528 cliques (100.0%)'}
                        {selectedMetric === 'sessions' && 'Tráfego Indireto Estimado: ~53%'}
                      </span>
                    </div>
                    <div className="h-2 bg-zinc-200 rounded-full overflow-hidden flex">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ 
                          width: 
                            selectedMetric === 'reach' ? '69%' : 
                            selectedMetric === 'impressions' ? '60%' : 
                            selectedMetric === 'clicks' ? '100%' : '53%' 
                        }}
                        transition={{ duration: 0.6, ease: "easeOut" }}
                        className="h-full bg-pink-500"
                      />
                    </div>
                  </div>

                  {/* IG Feed Segment */}
                  <div className="bg-zinc-50/50 p-4 rounded-xl border border-zinc-200">
                    <div className="flex justify-between text-xs mb-1.5">
                      <span className="flex items-center gap-1.5 font-bold text-zinc-800">
                        <Instagram className="w-3.5 h-3.5 text-blue-500" /> Instagram Feed
                      </span>
                      <span className="font-mono text-zinc-600 font-medium">
                        {selectedMetric === 'reach' && '20.343 alcance (23.3%)'}
                        {selectedMetric === 'impressions' && '37.732 imp. (31.5%)'}
                        {selectedMetric === 'clicks' && '0 cliques (Branding)'}
                        {selectedMetric === 'sessions' && 'Tráfego Indireto Estimado: ~18%'}
                      </span>
                    </div>
                    <div className="h-2 bg-zinc-200 rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ 
                          width: 
                            selectedMetric === 'reach' ? '23.3%' : 
                            selectedMetric === 'impressions' ? '31.5%' : 
                            selectedMetric === 'clicks' ? '0%' : '18%' 
                        }}
                        transition={{ duration: 0.6, ease: "easeOut" }}
                        className="h-full bg-zinc-400"
                      />
                    </div>
                  </div>

                  {/* Facebook Post Segment */}
                  <div className="bg-zinc-50/50 p-4 rounded-xl border border-zinc-200">
                    <div className="flex justify-between text-xs mb-1.5">
                      <span className="flex items-center gap-1.5 font-bold text-zinc-800">
                        <Facebook className="w-3.5 h-3.5 text-blue-600" /> Facebook Post
                      </span>
                      <span className="font-mono text-zinc-600 font-medium">
                        {selectedMetric === 'reach' && '6.673 alcance (7.6%)'}
                        {selectedMetric === 'impressions' && '10.536 imp. (8.8%)'}
                        {selectedMetric === 'clicks' && '0 cliques (Conversão Baixa)'}
                        {selectedMetric === 'sessions' && 'Tráfego Indireto Estimado: ~6%'}
                      </span>
                    </div>
                    <div className="h-2 bg-zinc-200 rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ 
                          width: 
                            selectedMetric === 'reach' ? '7.6%' : 
                            selectedMetric === 'impressions' ? '8.8%' : 
                            selectedMetric === 'clicks' ? '0%' : '6%' 
                        }}
                        transition={{ duration: 0.6, ease: "easeOut" }}
                        className="h-full bg-blue-500"
                      />
                    </div>
                  </div>
                </div>

                {/* Footnote on traffic source */}
                <div className="mt-5 pt-4 border-t border-zinc-200 text-[11px] text-zinc-500 flex justify-between">
                  <span>*Os canais sociais representam a fenda de atração orgânica & paga.</span>
                  <span>Consolidado: Assaí Atacadista 2026</span>
                </div>
              </div>

            </div>

            {/* TAB-CONTROLLED DYNAMIC DETAIL VIEWS */}
            <AnimatePresence mode="wait">
              
              {/* TAB 1: ALL OR CHANNELS TABLE */}
              {(activeTab === 'all' || activeTab === 'channels') && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="glass rounded-2xl p-6"
                  id="tab-channels-analysis"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h3 className="text-sm font-bold uppercase tracking-widest text-zinc-900">Desempenho Detalhado por Canal</h3>
                      <p className="text-xs text-zinc-500">Análise granular das publicações e engajamento</p>
                    </div>
                    <span className="text-xs px-2.5 py-1 bg-zinc-100 border border-zinc-200 rounded-lg text-zinc-600 font-mono">3 Canais Ativos</span>
                  </div>

                  {/* Responsive Grid/List for Channels */}
                  <div className="space-y-4">
                    {channels.map((chan) => (
                      <div 
                        key={chan.id} 
                        className="p-5 bg-white hover:bg-zinc-50/50 border border-zinc-200/80 rounded-xl shadow-sm transition-all"
                      >
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                          <div className="flex items-center gap-3">
                            <div className={`p-2 rounded-lg ${
                              chan.platform === 'instagram' ? 'bg-pink-500/10 text-pink-600' : 'bg-blue-500/10 text-blue-600'
                            }`}>
                              {chan.platform === 'instagram' ? <Instagram className="w-5 h-5" /> : <Facebook className="w-5 h-5" />}
                            </div>
                            <div>
                              <div className="flex items-center gap-2">
                                <h4 className="text-sm font-bold text-zinc-900">{chan.name}</h4>
                                <span className="px-2 py-0.5 text-[10px] bg-zinc-100 border border-zinc-200 text-zinc-600 rounded font-semibold">
                                  {chan.type}
                                </span>
                              </div>
                              <p className="text-xs text-zinc-500 mt-1 font-medium">{chan.focus}</p>
                            </div>
                          </div>

                          {/* Quick engagement rate badge */}
                          <div className="flex items-center gap-4">
                            <div className="text-right">
                              <span className="text-xs text-zinc-500 uppercase font-bold font-mono block tracking-wider">Engajamento</span>
                              <span className="text-sm font-bold text-zinc-800">{chan.engagement}%</span>
                            </div>
                            <div className="w-12 h-1.5 bg-zinc-200 rounded-full overflow-hidden">
                              <div 
                                className="h-full bg-emerald-500 rounded-full"
                                style={{ width: `${(chan.engagement / 1.5) * 100}%` }}
                              />
                            </div>
                          </div>
                        </div>

                        {/* Numeric Stats mini-grid */}
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mt-4 pt-4 border-t border-zinc-200 bg-zinc-50/50 p-3 rounded-lg">
                          <div>
                            <span className="text-[10px] text-zinc-500 font-bold font-mono block uppercase tracking-wider">Alcance</span>
                            <span className="text-xs font-bold text-zinc-900">{chan.reach.toLocaleString('pt-BR')}</span>
                          </div>
                          <div>
                            <span className="text-[10px] text-zinc-500 font-bold font-mono block uppercase tracking-wider">Impressões</span>
                            <span className="text-xs font-bold text-zinc-900">{chan.impressions.toLocaleString('pt-BR')}</span>
                          </div>
                          <div>
                            <span className="text-[10px] text-zinc-500 font-bold font-mono block uppercase tracking-wider">Interação Foco</span>
                            <span className="text-xs font-bold text-purple-600">
                              {chan.clicks ? `${chan.clicks} Cliques` : chan.likes ? `${chan.likes} Curtidas + ${chan.comments} Coment.` : 'Eficiência'}
                            </span>
                          </div>
                        </div>

                        <p className="text-xs text-zinc-600 mt-3 leading-relaxed">
                          {chan.details}
                        </p>

                        {chan.screenshot && (
                          <div className="mt-4 pt-4 border-t border-zinc-100 flex flex-col gap-2">
                            <span className="text-[10px] text-zinc-400 font-bold font-mono uppercase tracking-wider">Visualização da Publicação (Print)</span>
                            <div className="relative rounded-xl overflow-hidden border border-zinc-200/85 bg-zinc-50 shadow-sm hover:shadow-md transition-shadow inline-block">
                              <img 
                                src={chan.screenshot} 
                                alt={`Visualização de ${chan.name}`}
                                className={`h-auto object-contain transition-transform duration-300 hover:scale-[1.02] ${
                                  chan.id === 'ig_stories' ? 'max-w-[180px] sm:max-w-[220px]' : 'max-w-[280px] sm:max-w-[340px]'
                                }`}
                                referrerPolicy="no-referrer"
                              />
                            </div>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* TAB 2: SITE CONSOLIDATED ANALYSIS */}
              {(activeTab === 'all' || activeTab === 'site') && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="glass rounded-2xl p-6"
                  id="tab-site-analysis"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                    <div>
                      <h3 className="text-sm font-bold uppercase tracking-widest text-zinc-900">Performance da Landing Page (Site)</h3>
                      <p className="text-xs text-zinc-500">Métricas consolidadas de tráfego em assai.com.br/calendario</p>
                    </div>
                    <span className="px-3 py-1 bg-emerald-500/10 border border-emerald-500/20 text-emerald-700 rounded-xl text-xs font-semibold">
                      Retenção Geral
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {/* Site metrics detail cards - styled as custom glass components matching design html */}
                    <div className="glass p-4 rounded-xl flex flex-col justify-center text-center">
                      <p className="text-[10px] uppercase font-bold text-zinc-500 mb-1">Usuários Ativos</p>
                      <p className="text-2xl font-black text-zinc-900">{sitePerformance.activeUsers.value}</p>
                    </div>
                    <div className="glass p-4 rounded-xl flex flex-col justify-center text-center">
                      <p className="text-[10px] uppercase font-bold text-emerald-600 mb-1">Engajamento Site</p>
                      <p className="text-2xl font-black text-emerald-600">{sitePerformance.engagementRate.value}</p>
                    </div>
                    <div className="glass p-4 rounded-xl flex flex-col justify-center text-center">
                      <p className="text-[10px] uppercase font-bold text-zinc-500 mb-1">Tempo Médio</p>
                      <p className="text-2xl font-black text-zinc-900">{sitePerformance.avgTime.value}</p>
                    </div>
                  </div>

                  {/* SVG Conversion funnel */}
                  <div className="mt-6 p-5 bg-zinc-50 border border-zinc-200 rounded-xl">
                    <h4 className="text-xs font-mono font-bold text-zinc-500 uppercase mb-4 text-center tracking-widest">Fluxo de Conversão Simplificado (Funil)</h4>
                    
                    <div className="space-y-3 max-w-md mx-auto">
                      {/* Top funnel */}
                      <div className="flex items-center gap-3">
                        <div className="w-1/4 text-right text-xs text-zinc-500 font-mono font-bold">Cliques Sociais</div>
                        <div className="w-3/4 bg-white p-2.5 rounded-lg border border-zinc-200 flex items-center justify-between">
                          <div className="h-1.5 bg-pink-500 rounded-full w-[35%]" />
                          <span className="text-xs font-bold text-zinc-800 ml-2">528 cliques</span>
                        </div>
                      </div>

                      {/* Middle Funnel */}
                      <div className="flex items-center gap-3">
                        <div className="w-1/4 text-right text-xs text-zinc-500 font-mono font-bold">Sessões Totais</div>
                        <div className="w-3/4 bg-white p-2.5 rounded-lg border border-zinc-200 flex items-center justify-between">
                          <div className="h-1.5 bg-purple-500 rounded-full w-[100%]" />
                          <span className="text-xs font-bold text-zinc-800 ml-2">1.508 visitas</span>
                        </div>
                      </div>

                      {/* Bottom Funnel */}
                      <div className="flex items-center gap-3">
                        <div className="w-1/4 text-right text-xs text-zinc-500 font-mono font-bold">Usuários Ativos</div>
                        <div className="w-3/4 bg-white p-2.5 rounded-lg border border-zinc-200 flex items-center justify-between">
                          <div className="h-1.5 bg-emerald-500 rounded-full w-[84%]" />
                          <span className="text-xs font-bold text-zinc-800 ml-2">1.265 (84%)</span>
                        </div>
                      </div>
                    </div>

                    <div className="mt-4 p-3 bg-zinc-100 border border-zinc-200 rounded-lg text-xs text-zinc-700 leading-relaxed text-center">
                      💡 <strong>Insight Técnico:</strong> A diferença entre cliques diretos nos Stories (528) e sessões (1.508) mostra uma altíssima atratividade orgânica e buscas diretas estimuladas pela campanha, ampliando o tráfego em <strong>+185%</strong> além do clique direto!
                    </div>
                  </div>
                </motion.div>
              )}

            </AnimatePresence>

          </div>

          {/* RIGHT 4 COLS: INSIGHTS & EXECUTIVE RECOMMENDATIONS */}
          <div className="lg:col-span-4 space-y-6">
            
            {/* BRANDING MATCH HIGHLIGHT CARD - styled as stat-card for premium dark uniformity */}
            <div className="stat-card p-6 rounded-2xl relative overflow-hidden" id="card-collaboration">
              {/* Glow effects */}
              <div className="absolute top-0 left-0 w-24 h-24 bg-blue-500/5 rounded-full blur-xl" />
              <div className="absolute bottom-0 right-0 w-24 h-24 bg-purple-500/5 rounded-full blur-xl" />

              <div className="relative">
                <div className="flex items-center gap-1.5 mb-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span>
                  <span className="text-[10px] font-mono tracking-widest text-blue-600 uppercase font-bold">Parceria Estratégica</span>
                </div>
                
                <h3 className="text-sm font-bold text-zinc-900 uppercase tracking-wider mb-2">Sinergia Veja & Vanish</h3>
                
                <p className="text-xs text-zinc-600 leading-relaxed mb-4">
                  O patrocínio integrado reuniu duas potências da limpeza doméstica no hotsite do calendário de tarefas Assaí, otimizando o custo de mídia e impactando um público qualificado em pleno funil de compra.
                </p>

                <div className="grid grid-cols-2 gap-3 pt-3 border-t border-zinc-100">
                  <div className="text-center bg-zinc-50 p-2.5 rounded-lg border border-zinc-200">
                    <span className="text-[10px] text-zinc-500 block font-bold uppercase tracking-wider">Alcance Médio</span>
                    <span className="text-xs font-bold text-blue-600">29.1K / Canal</span>
                  </div>
                  <div className="text-center bg-zinc-50 p-2.5 rounded-lg border border-zinc-200">
                    <span className="text-[10px] text-zinc-500 block font-bold uppercase tracking-wider">Sessão Direta</span>
                    <span className="text-xs font-bold text-purple-600">35% de Redirec.</span>
                  </div>
                </div>
              </div>
            </div>

            {/* BOXES OF INSIGHTS / RECOMENDAÇÕES */}
            <div className="glass rounded-2xl p-5 border-l-2 border-l-blue-500 space-y-4" id="section-insights">
              <h3 className="text-xs font-mono font-bold uppercase tracking-widest text-zinc-500 flex items-center gap-2">
                <Sparkles className="w-3.5 h-3.5 text-blue-500" /> Insights Estratégicos
              </h3>

              <div className="space-y-4">
                {/* Stories Insight */}
                <div className="bg-blue-500/10 p-4 rounded-xl border border-blue-500/20 text-xs leading-relaxed text-zinc-700">
                  <div className="font-bold text-blue-700 mb-1 uppercase tracking-tight">MOTOR DE CONVERSÃO</div>
                  O canal <span className="font-bold text-zinc-900">Stories</span> dominou a performance com 69% do alcance total e dos cliques em redes sociais. Focar em links interativos.
                  <div className="p-2.5 mt-2 bg-white/80 border border-zinc-200/60 rounded">
                    <span className="text-[10px] font-bold text-purple-700 uppercase block mb-0.5"></span>
                    <p className="text-[11px] text-zinc-600 leading-normal"></p>
                  </div>
                </div>

                {/* Feed Insight */}
                <div className="bg-amber-500/10 p-4 rounded-xl border border-amber-500/20 text-xs leading-relaxed text-zinc-700">
                  <div className="font-bold text-amber-700 mb-1 uppercase tracking-tight">PONTO DE ATENÇÃO</div>
                  O <span className="font-bold text-zinc-900">Feed</span> apresentou o menor engajamento (0,58%). Recomenda-se migrar de estáticos para Reels para aumentar o tempo de tela.
                  <div className="p-2.5 mt-2 bg-white/80 border border-zinc-200/60 rounded">
                    <span className="text-[10px] font-bold text-purple-700 uppercase block mb-0.5">Recomendação:</span>
                    <p className="text-[11px] text-zinc-600 leading-normal">Criar vídeos curtos de demonstração rápida.</p>
                  </div>
                </div>

                {/* Facebook Insight */}
                <div className="bg-emerald-500/10 p-4 rounded-xl border border-emerald-500/20 text-xs leading-relaxed text-zinc-700">
                  <div className="font-bold text-emerald-700 mb-1 uppercase tracking-tight">EFICIÊNCIA FB</div>
                  O <span className="font-bold text-zinc-900">Facebook</span> surpreendeu com a maior taxa de engajamento (1,08%). Indica ressonância orgânica alta com o público-alvo da marca.
                  <div className="p-2.5 mt-2 bg-white/80 border border-zinc-200/60 rounded">
                    <span className="text-[10px] font-bold text-purple-700 uppercase block mb-0.5">Recomendação:</span>
                    <p className="text-[11px] text-zinc-600 leading-normal">Manter postagens de dicas e guias rápidos.</p>
                  </div>
                </div>
              </div>

              <div className="mt-4 pt-4 border-t border-zinc-200">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-2 h-2 rounded-full bg-purple-500 animate-pulse" />
                  <span className="text-[10px] font-bold uppercase text-zinc-800 tracking-wider">Diretriz Recomendada</span>
                </div>
                <p className="text-[11px] text-zinc-600 italic font-medium leading-relaxed">
                  "Expandir investimento em Stories com influenciadores e testar carrosséis de conteúdo educativo no Feed."
                </p>
              </div>
            </div>

          </div>

        </div>

        {/* BOTTOM SUMMARY FOOTER */}
        <footer className="mt-8 border-t border-zinc-200 pt-6 text-center text-xs text-zinc-500 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p>© 2026 Campanha Integrada Veja & Vanish • Assai Atacadista</p>
          <div className="flex gap-4">
            <span className="hover:text-zinc-800 transition-colors cursor-pointer">Termos de Uso</span>
            <span className="hover:text-zinc-800 transition-colors cursor-pointer">Políticas de Privacidade</span>
            <span className="hover:text-zinc-800 transition-colors cursor-pointer">Suporte ao Anunciante</span>
          </div>
        </footer>

      </div>
    </div>
  );
}
