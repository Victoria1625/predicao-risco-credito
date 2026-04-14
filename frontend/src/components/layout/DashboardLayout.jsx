import React from "react";
import { Link, useLocation } from "react-router-dom";
import { LayoutDashboard, UserCheck, Users, Activity, LogOut } from "lucide-react";
import { cn } from "../../utils";

const NAV_LINKS = [
  { name: "Visão Geral", icon: LayoutDashboard, path: "/dashboard", desc: "Status e módulos" },
  { name: "Simulador Individual", icon: UserCheck, path: "/dashboard/predict", desc: "Análise de um cliente" },
  { name: "Análise de Portfólio", icon: Users, path: "/dashboard/portfolio", desc: "Lote de clientes" },
  { name: "Teste de Estresse", icon: Activity, path: "/dashboard/stress-test", desc: "Choques macro" },
];

export const DashboardLayout = ({ children }) => {
  const location = useLocation();
  const currentLink = NAV_LINKS.find(
    (l) => l.path === location.pathname || (l.path !== "/dashboard" && location.pathname.startsWith(l.path))
  );

  return (
    <div className="min-h-screen bg-[#0A0F1C] flex flex-col md:flex-row font-sans text-white">
      {/* Sidebar */}
      <aside className="w-full md:w-64 bg-[#070B14] border-r border-white/[0.06] text-slate-200 flex flex-col z-20 shrink-0">
        <div className="p-6 flex items-center gap-3 border-b border-white/[0.06]">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-blue-600 flex items-center justify-center text-white font-bold text-sm shadow-[0_0_20px_rgba(99,102,241,0.4)]">
            VI
          </div>
          <div>
            <div className="text-sm font-bold text-white tracking-wide">Plataforma de Risco</div>
            <div className="text-[10px] text-slate-600 font-medium">LightGBM · FastAPI · React</div>
          </div>
        </div>

        <nav className="flex-1 p-3 space-y-0.5 mt-2">
          {NAV_LINKS.map((link) => {
            const isActive =
              location.pathname === link.path ||
              (link.path !== "/dashboard" && location.pathname.startsWith(link.path));
            return (
              <Link
                key={link.path}
                to={link.path}
                className={cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 group text-sm font-medium",
                  isActive
                    ? "bg-indigo-600/90 text-white shadow-[0_0_12px_rgba(99,102,241,0.25)]"
                    : "hover:bg-white/[0.06] hover:text-white text-slate-500"
                )}
              >
                <link.icon
                  className={cn(
                    "w-4 h-4 shrink-0",
                    isActive ? "text-indigo-200" : "text-slate-600 group-hover:text-slate-400"
                  )}
                />
                <div className="flex flex-col min-w-0">
                  <span className="truncate leading-tight">{link.name}</span>
                  {!isActive && (
                    <span className="text-[10px] text-slate-700 group-hover:text-slate-600 leading-tight truncate">{link.desc}</span>
                  )}
                </div>
              </Link>
            );
          })}
        </nav>

        <div className="p-3 border-t border-white/[0.06]">
          <Link
            to="/"
            className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-slate-600 hover:text-slate-300 hover:bg-white/5 transition-colors group"
          >
            <LogOut className="w-4 h-4 shrink-0" />
            Voltar à Home
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 max-h-screen overflow-y-auto relative">
        {/* Ambient background blobs — same technique as Home page */}
        <div className="fixed top-[-15%] right-[-5%] w-[45%] h-[55%] bg-indigo-600/10 blur-[140px] rounded-full pointer-events-none z-0" />
        <div className="fixed bottom-[-20%] left-[5%] w-[40%] h-[45%] bg-blue-500/8 blur-[120px] rounded-full pointer-events-none z-0" />

        {/* Top header */}
        <header className="h-14 border-b border-white/[0.06] bg-[#070B14]/80 backdrop-blur-md sticky top-0 z-20 flex items-center px-8 gap-4">
          <div className="flex-1 flex items-center gap-3">
            {currentLink && (
              <>
                <currentLink.icon className="w-4 h-4 text-indigo-400 shrink-0" />
                <div>
                  <div className="text-sm font-bold text-white leading-tight">{currentLink.name}</div>
                  <div className="text-[10px] text-slate-600 font-medium leading-tight">{currentLink.desc}</div>
                </div>
              </>
            )}
          </div>
          <div className="flex items-center gap-2 bg-white/[0.04] border border-white/[0.06] rounded-full px-3 py-1.5">
            <span className="relative flex h-1.5 w-1.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500"></span>
            </span>
            <span className="text-[11px] font-semibold text-slate-500">API Online</span>
          </div>
        </header>

        <div className="flex-1 p-6 md:p-8 relative z-10">
          <div className="max-w-6xl mx-auto">
            {children}
          </div>
        </div>
      </main>
    </div>
  );
};
