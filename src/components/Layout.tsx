import React from 'react';
import { ViewType } from '../types';
import { 
  LayoutDashboard, 
  Factory, 
  Truck, 
  TrendingUp, 
  FileText, 
  Settings, 
  Database, 
  MessageSquare, 
  Menu, 
  Bell, 
  User,
  HeartCrack,
  Warehouse
} from 'lucide-react';

interface LayoutProps {
  currentView: ViewType;
  setCurrentView: (view: ViewType) => void;
  children: React.ReactNode;
  companyName: string;
  managerName: string;
}

export default function Layout({ 
  currentView, 
  setCurrentView, 
  children,
  companyName,
  managerName
}: LayoutProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  const menuItems = [
    { id: 'dashboard' as ViewType, label: 'Dashboard', icon: LayoutDashboard },
    { id: 'producao' as ViewType, label: 'Produção', icon: Factory },
    { id: 'logistica' as ViewType, label: 'Logística', icon: Truck },
    { id: 'vendas' as ViewType, label: 'Vendas & Clientes', icon: TrendingUp },
    { id: 'financeiro' as ViewType, label: 'Financeiro', icon: Warehouse },
    { id: 'relatorios' as ViewType, label: 'Relatórios', icon: FileText },
    { id: 'configuracoes' as ViewType, label: 'Configurações', icon: Settings },
    { id: 'backup' as ViewType, label: 'Central de Backup', icon: Database },
    { id: 'ia' as ViewType, label: 'Assistente IA', icon: MessageSquare }
  ];

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-[#e5e2e1] flex flex-col md:flex-row antialiased">
      {/* Navigation Drawer (Desktop Sidebar) */}
      <aside className="hidden md:flex flex-col w-72 h-screen sticky top-0 bg-[#0e0e0e] border-r border-[#222222]/30 p-6 z-50">
        <div className="flex items-center gap-3 pb-6 mb-6 border-b border-[#222222]/20">
          <div className="w-10 h-10 rounded-full bg-[#c9a84c]/20 flex items-center justify-center border border-[#c9a84c]/40 text-[#e6c364]">
            <Factory className="w-5 h-5" />
          </div>
          <div>
            <h1 className="font-bold text-lg tracking-tight text-[#e6c364]">{companyName}</h1>
            <p className="text-xs text-[#d0c5b2]/60">Industrial ERP v2.4.0</p>
          </div>
        </div>

        <nav className="flex-1 overflow-y-auto no-scrollbar space-y-1 pr-1">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentView === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setCurrentView(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm transition-all duration-200 text-left active:scale-[0.98] ${
                  isActive 
                    ? 'bg-[#c9a84c]/15 text-[#e6c364] font-bold border-l-4 border-[#e6c364]' 
                    : 'text-[#d0c5b2] hover:bg-[#201f1f]/60 hover:text-[#e5e2e1]'
                }`}
              >
                <Icon className={`w-5 h-5 ${isActive ? 'text-[#e6c364]' : 'text-[#d0c5b2]/70'}`} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="pt-4 border-t border-[#222222]/20">
          <div className="flex items-center gap-3 p-3 bg-[#141414] border border-[#222222]/50 rounded-lg">
            <div className="w-10 h-10 rounded-full bg-[#353534] border border-[#99907e]/30 overflow-hidden shrink-0">
              <img 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDpzOoRiqMPr8MKGFP9Ruqf5ppk5Ox7w73CD3fmWsbKS6kPqAxD0uHn9GLyF_WccUiyyrMR8DOHjNZHZ9FlZaW21Cfmb1jKEsjKKwXoiTskjw-plc1il7onIQtvJIU6xMnOgmJrpdTCrT5Vm-xV4dvQyteH4UQum83DUMbOmVtsG65P1u3t0rxh6SyTlVoK9T76H-ThdxKcIUNU3m_HiQF1xps-B99ONezlPJPCqIQ-QvpLqhjMcPa2M6p_a--5BA4UWISl_Pwo_A" 
                alt="Foto do Gestor" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="truncate">
              <p className="text-xs font-semibold text-[#e5e2e1] truncate">{managerName}</p>
              <p className="text-[10px] text-[#d0c5b2]/60 uppercase tracking-widest leading-none mt-0.5">Gestor Industrial</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Container Area */}
      <div className="flex-grow flex flex-col min-w-0">
        {/* Top App Bar Header */}
        <header className="sticky top-0 z-40 bg-[#0E0E0E]/90 backdrop-blur-md border-b border-[#222222]/20 h-16 flex items-center justify-between px-6">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden text-[#e6c364] p-2 rounded-full hover:bg-[#201f1f] transition-colors"
              aria-label="Toggle mobile menu"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="flex flex-col">
              <h2 className="font-bold text-base md:text-lg text-[#e6c364]">{companyName}</h2>
              <span className="text-[10px] text-[#d0c5b2]/50 tracking-wider">
                {currentView.toUpperCase()} • OUTUBRO 2023
              </span>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button className="p-2 rounded-full text-[#d0c5b2] hover:text-[#e6c364] transition-colors relative hover:bg-[#201f1f]">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-rose-500 rounded-full"></span>
            </button>
            <div className="h-9 w-px bg-[#222222]/40 hidden md:block"></div>
            <div className="flex items-center gap-2">
              <span className="text-xs text-[#d0c5b2] hidden sm:block">Roberto</span>
              <div className="w-8 h-8 rounded-full border border-[#c9a84c]/30 overflow-hidden shrink-0">
                <img 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDJpL6Q43SgrExtDpmiIf-Yrm0WXLZ8prqGWWjNduXZT5yPBUlmWbM-EsF-svyXbbJSVyo783RUqUjtZX9lnA58M0FfYMVTFAjYzDCyZ8CZu9HufY3SiTa3fF5lYxXcgmCHwdhLw0F8gkPFBTN3QmNmR7PtdyY3OjYhAmmqjjmo2-El4hkFjAn-lzjQ8QGM_HLVxYSvjQxSi1er_3i733LZ764BjS5bnuvivs6oI4oI4f0242g52i17QvU4WwB_MlkQ57H8IzZVbQ" 
                  alt="Avatar" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </div>
        </header>

        {/* Mobile Flyout Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden fixed inset-0 z-50 bg-[#0A0A0A]/95 overflow-y-auto p-6 flex flex-col animate-fade-in">
            <div className="flex justify-between items-center mb-8 pb-4 border-b border-[#222222]/20">
              <h3 className="font-bold text-lg text-[#e6c364]">{companyName}</h3>
              <button 
                onClick={() => setMobileMenuOpen(false)}
                className="text-rose-400 text-sm font-semibold border border-rose-500/20 px-3 py-1 rounded-full"
              >
                Fechar
              </button>
            </div>
            <nav className="flex-grow space-y-2">
              {menuItems.map((item) => {
                const Icon = item.icon;
                const isActive = currentView === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      setCurrentView(item.id);
                      setMobileMenuOpen(false);
                    }}
                    className={`w-full flex items-center gap-4 px-4 py-3.5 rounded-xl text-left border ${
                      isActive 
                        ? 'bg-[#c9a84c]/20 border-[#c9a84c]/50 text-[#e6c364] font-bold' 
                        : 'border-[#222222]/10 text-[#d0c5b2]'
                    }`}
                  >
                    <Icon className="w-5 h-5 text-[#e6c364]" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </nav>
            <div className="mt-auto pt-6 border-t border-[#222222]/20 text-center">
              <p className="text-xs text-[#d0c5b2]/50 font-mono">GN Gelo ERP v2.4.0 • Vercel Ready</p>
            </div>
          </div>
        )}

        {/* Dynamic Inner Content Canvas */}
        <main className="flex-1 p-4 md:p-8 pb-20 md:pb-8 overflow-y-auto">
          {children}
        </main>

        {/* Mobile Bottom Navigation Bar (Visual Sync Comfort) */}
        <nav className="md:hidden fixed bottom-0 left-0 right-0 h-16 bg-[#0E0E0E]/95 backdrop-blur-md border-t border-[#222222]/20 flex justify-around items-center px-4 z-40">
          <button 
            onClick={() => setCurrentView('dashboard')}
            className={`flex flex-col items-center justify-center py-1 transition-all ${
              currentView === 'dashboard' ? 'text-[#e6c364] font-bold' : 'text-[#d0c5b2]/70'
            }`}
          >
            <LayoutDashboard className="w-5 h-5" />
            <span className="text-[9px] mt-1">Início</span>
          </button>
          <button 
            onClick={() => setCurrentView('producao')}
            className={`flex flex-col items-center justify-center py-1 transition-all ${
              currentView === 'producao' ? 'text-[#e6c364] font-bold' : 'text-[#d0c5b2]/70'
            }`}
          >
            <Factory className="w-5 h-5" />
            <span className="text-[9px] mt-1">Produção</span>
          </button>
          <button 
            onClick={() => setCurrentView('logistica')}
            className={`flex flex-col items-center justify-center py-1 transition-all ${
              currentView === 'logistica' ? 'text-[#e6c364] font-bold' : 'text-[#d0c5b2]/70'
            }`}
          >
            <Truck className="w-5 h-5" />
            <span className="text-[9px] mt-1">Logística</span>
          </button>
          <button 
            onClick={() => setCurrentView('vendas')}
            className={`flex flex-col items-center justify-center py-1 transition-all ${
              currentView === 'vendas' ? 'text-[#e6c364] font-bold' : 'text-[#d0c5b2]/70'
            }`}
          >
            <TrendingUp className="w-5 h-5" />
            <span className="text-[9px] mt-1">Vendas</span>
          </button>
          <button 
            onClick={() => setCurrentView('ia')}
            className={`flex flex-col items-center justify-center py-1 transition-all ${
              currentView === 'ia' ? 'text-[#e6c364] font-bold' : 'text-[#d0c5b2]/70 font-medium'
            }`}
          >
            <MessageSquare className="w-5 h-5" />
            <span className="text-[9px] mt-1">IA</span>
          </button>
        </nav>
      </div>
    </div>
  );
}
