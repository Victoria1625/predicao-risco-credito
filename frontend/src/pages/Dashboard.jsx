import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Spinner } from "../components/ui";
import { api } from "../services/api";
import { UserCheck, Users, Activity, CheckCircle, XCircle, ArrowRight } from "lucide-react";

export default function Dashboard() {
  const [health, setHealth] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function checkHealth() {
      const res = await api.health();
      setHealth(res);
      setLoading(false);
    }
    checkHealth();
  }, []);

  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Page Header */}
      <div className="space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs font-semibold w-fit">
          <span className="relative flex h-1.5 w-1.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-indigo-500"></span>
          </span>
          Ambiente de Demonstração · Portfólio
        </div>
        <h2 className="text-4xl font-black tracking-tight leading-tight text-transparent bg-clip-text bg-gradient-to-br from-white via-white to-slate-400">
          Visão Geral do Sistema
        </h2>
        <p className="text-slate-500 font-medium text-base max-w-2xl leading-relaxed">
          Plataforma de avaliação de risco de crédito suportada por modelo LightGBM. Selecione um módulo para iniciar a análise.
        </p>
      </div>

      {/* Health Status */}
      <div className="bg-white/[0.04] border border-white/[0.08] rounded-2xl p-5 flex items-center gap-4">
        {loading ? (
          <div className="flex items-center gap-4 text-slate-500">
            <Spinner size="lg" className="text-indigo-400" />
            <span className="font-bold text-sm">Verificando status do sistema...</span>
          </div>
        ) : health && health.status === "ok" ? (
          <div className="flex items-center gap-5 w-full">
            <div className="bg-emerald-500/10 p-3 rounded-xl border border-emerald-500/20 shrink-0">
              <CheckCircle className="w-6 h-6 text-emerald-400" />
            </div>
            <div className="flex-1">
              <h3 className="font-black text-base text-white tracking-tight">Sistema Operante e Saudável</h3>
              <p className="text-xs text-slate-600 font-medium mt-0.5">
                Inferências ativas · Todas as rotas respondendo
              </p>
            </div>
            <div className="hidden sm:flex flex-col items-end gap-1.5">
              <span className="text-[10px] font-bold text-slate-600 uppercase tracking-wider">Modelo Ativo</span>
              <span className="bg-indigo-500/10 text-indigo-300 font-bold text-xs px-3 py-1 rounded-full border border-indigo-500/20">
                {health.model} · v{health.version}
              </span>
            </div>
          </div>
        ) : (
          <div className="flex items-center gap-5 w-full">
            <div className="bg-red-500/10 p-3 rounded-xl border border-red-500/20 shrink-0">
              <XCircle className="w-6 h-6 text-red-400" />
            </div>
            <div>
              <h3 className="font-black text-base text-red-300 tracking-tight">Sistema Inoperante</h3>
              <p className="text-xs text-red-600/80 font-medium mt-0.5">O modelo de inferência não pôde ser contatado.</p>
            </div>
          </div>
        )}
      </div>

      {/* Modules */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-base font-bold text-slate-300">Módulos de Análise</h3>
          <div className="text-[11px] font-semibold text-slate-600 bg-white/[0.04] px-3 py-1 rounded-full border border-white/[0.06]">
            3 módulos · Demonstração
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <ModuleCard
            title="Simulador Individual"
            desc="Avalie o perfil de risco de um único cliente com base em atributos financeiros e histórico de pagamento."
            icon={UserCheck}
            path="/dashboard/predict"
            accent="indigo"
            tag="Individual"
          />
          <ModuleCard
            title="Análise de Portfólio"
            desc="Analise lotes de clientes simultaneamente para obter distribuições, KPIs e top-5 ofensores."
            icon={Users}
            path="/dashboard/portfolio"
            accent="sky"
            tag="Batch"
          />
          <ModuleCard
            title="Teste de Estresse"
            desc="Simule choques macroeconômicos adversos e quantifique o impacto na exposição global."
            icon={Activity}
            path="/dashboard/stress-test"
            accent="rose"
            tag="Macro"
          />
        </div>
      </div>
    </div>
  );
}

function ModuleCard({ title, desc, icon: Icon, path, accent, tag }) {
  const accentStyles = {
    indigo: {
      iconBg: "bg-indigo-500/10 border-indigo-500/20",
      iconText: "text-indigo-400",
      topLine: "from-indigo-500/70 to-transparent",
      tag: "bg-indigo-500/10 text-indigo-400 border-indigo-500/20",
      hoverBorder: "hover:border-indigo-500/30",
      hoverGlow: "hover:shadow-[0_0_30px_rgba(99,102,241,0.08)]",
      arrow: "group-hover:text-indigo-400",
    },
    sky: {
      iconBg: "bg-sky-500/10 border-sky-500/20",
      iconText: "text-sky-400",
      topLine: "from-sky-500/70 to-transparent",
      tag: "bg-sky-500/10 text-sky-400 border-sky-500/20",
      hoverBorder: "hover:border-sky-500/30",
      hoverGlow: "hover:shadow-[0_0_30px_rgba(14,165,233,0.08)]",
      arrow: "group-hover:text-sky-400",
    },
    rose: {
      iconBg: "bg-rose-500/10 border-rose-500/20",
      iconText: "text-rose-400",
      topLine: "from-rose-500/70 to-transparent",
      tag: "bg-rose-500/10 text-rose-400 border-rose-500/20",
      hoverBorder: "hover:border-rose-500/30",
      hoverGlow: "hover:shadow-[0_0_30px_rgba(244,63,94,0.08)]",
      arrow: "group-hover:text-rose-400",
    },
  };
  const s = accentStyles[accent];

  return (
    <Link to={path} className="block group h-full">
      <div
        className={`h-full relative bg-white/[0.04] border border-white/[0.07] rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:bg-white/[0.07] overflow-hidden ${s.hoverBorder} ${s.hoverGlow}`}
      >
        {/* Top accent gradient line */}
        <div className={`absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r ${s.topLine}`} />

        <div className="flex items-start justify-between mb-6">
          <div className={`w-11 h-11 rounded-xl flex items-center justify-center border ${s.iconBg}`}>
            <Icon className={`w-5 h-5 ${s.iconText}`} />
          </div>
          <span className={`text-[10px] font-black px-2.5 py-1 rounded-full border uppercase tracking-wider ${s.tag}`}>
            {tag}
          </span>
        </div>

        <h4 className="text-base font-black text-white tracking-tight mb-2">{title}</h4>
        <p className="text-sm text-slate-600 font-medium leading-relaxed">{desc}</p>

        <div className={`mt-6 flex items-center gap-1.5 text-xs font-bold text-slate-600 transition-colors ${s.arrow}`}>
          Acessar módulo
          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
        </div>
      </div>
    </Link>
  );
}
