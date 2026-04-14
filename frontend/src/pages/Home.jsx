import React from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight, ShieldCheck, BarChart3, TrendingUp } from "lucide-react";
import { Card } from "../components/ui";

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#0A0F1C] text-white overflow-hidden relative font-sans">
      {/* Background Effects */}
      <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-indigo-600/30 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-blue-500/20 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10 mix-blend-soft-light pointer-events-none" />

      {/* Header */}
      <header className="relative z-10 max-w-7xl mx-auto px-6 py-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-blue-600 flex items-center justify-center font-bold text-lg shadow-[0_0_30px_rgba(79,70,229,0.5)]">
            VI
          </div>
          <span className="font-bold tracking-wide text-xl">Plataforma de Risco</span>
        </div>
        <button 
          onClick={() => navigate("/dashboard")}
          className="text-sm font-semibold bg-white/10 hover:bg-white/20 transition backdrop-blur-md px-5 py-2.5 rounded-full border border-white/10"
        >
          Acessar Painel
        </button>
      </header>

      {/* Hero Section */}
      <main className="relative z-10 max-w-7xl mx-auto px-6 pt-20 pb-32 grid lg:grid-cols-2 gap-16 items-center">
        <div className="space-y-8">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-sm font-semibold mb-4">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
            </span>
            Suportado por Machine Learning
          </div>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-[1.1] text-transparent bg-clip-text bg-gradient-to-br from-white via-white to-slate-400">
            Inferência inteligente de risco de <span className="italic font-light">crédito</span>
          </h1>
          <p className="text-lg text-slate-400 max-w-xl leading-relaxed">
            Dashboard analítico construído para avaliar perfis financeiros, realizar testes de estresse em cenários macroeconômicos e apresentar distribuições de portfólio baseadas em um modelo LightGBM treinado.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <button 
              onClick={() => navigate("/dashboard")}
              className="bg-indigo-600 hover:bg-indigo-500 text-white px-8 py-4 rounded-xl font-bold text-lg transition-all shadow-[0_0_40px_rgba(79,70,229,0.4)] flex items-center gap-2 group"
            >
              Iniciar Plataforma
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          <div className="pt-8 border-t border-white/10 flex items-center gap-10">
            <div>
              <div className="text-3xl font-bold text-white mb-1">FastAPI</div>
              <div className="text-sm text-slate-500 font-medium">Backend REST</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-white mb-1">LGBM</div>
              <div className="text-sm text-slate-500 font-medium">Algoritmo Base</div>
            </div>
          </div>
        </div>

        {/* Hero Visual / Mock Dashboard Card */}
        <div className="relative relative-perspective">
          <div className="absolute inset-x-0 -bottom-10 h-10 w-full bg-indigo-500/30 blur-2xl" />
          <div className="border border-white/10 bg-[#0F172A]/80 backdrop-blur-xl rounded-3xl p-6 shadow-2xl relative z-10 rotate-y-[-5deg] rotate-x-[5deg] hover:rotate-y-[0deg] hover:rotate-x-[0deg] transition-transform duration-700">
             
             <div className="flex items-center justify-between mb-8 pb-4 border-b border-white/10">
                <div className="flex items-center gap-2">
                   <ShieldCheck className="w-6 h-6 text-emerald-400" />
                   <span className="font-bold text-slate-200">Análise de Portfólio</span>
                </div>
                <div className="text-xs bg-emerald-400/20 text-emerald-300 px-2.5 py-1 rounded-full font-bold">Estável</div>
             </div>

             <div className="grid grid-cols-2 gap-4 mb-8">
               <div className="bg-white/5 rounded-2xl p-4 border border-white/5">
                 <div className="text-sm text-slate-400 mb-2 font-medium">Média PD</div>
                 <div className="text-3xl font-bold text-white">4.2%</div>
               </div>
               <div className="bg-white/5 rounded-2xl p-4 border border-white/5">
                 <div className="text-sm text-slate-400 mb-2 font-medium">Vol. Alto Risco</div>
                 <div className="text-3xl font-bold text-rose-400">12.5%</div>
               </div>
             </div>

             <div className="space-y-3">
               {[
                 { client: 1042, pd: "2.1%", risk: "BAIXO", color: "text-emerald-400" },
                 { client: 3391, pd: "45.0%", risk: "ALTO", color: "text-rose-400" },
                 { client: 8812, pd: "18.3%", risk: "MÉDIO", color: "text-amber-400" },
               ].map((c, i) => (
                 <div key={i} className="flex flex-col sm:flex-row sm:items-center justify-between bg-white/5 p-3 rounded-xl border border-white/5 hover:bg-white/10 transition-colors">
                   <div className="text-sm font-medium text-slate-300">Cliente #{c.client}</div>
                   <div className={`font-bold flex items-center gap-2 ${c.color}`}>
                     {c.pd} <span className="text-xs px-2 py-0.5 rounded-full bg-white/10">{c.risk}</span>
                   </div>
                 </div>
               ))}
             </div>

             <div className="absolute -right-12 top-1/3 bg-indigo-600 p-4 rounded-2xl border border-indigo-400 shadow-2xl animate-bounce" style={{ animationDuration: '4s' }}>
                <TrendingUp className="w-8 h-8 text-white" />
             </div>

          </div>
        </div>
      </main>
    </div>
  );
}