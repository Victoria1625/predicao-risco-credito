import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { Button, Input, Spinner } from "../components/ui";
import { api } from "../services/api";
import { defaultMockClient, formatPercent } from "../utils";
import { Activity, Users, AlertCircle, TrendingUp, TrendingDown, Minus, Zap } from "lucide-react";

export default function StressTest() {
  const { register, handleSubmit } = useForm({
    defaultValues: {
      RevolvingUtilizationOfUnsecuredLines: 0.1,
      NumberOfTimes90DaysLate: 1,
    },
  });

  const [clients, setClients] = useState([]);
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const addMockClients = () => {
    const newClients = Array.from({ length: 15 }).map(() => ({
      ...defaultMockClient,
      DebtRatio: Math.random() * 0.8 + 0.1,
      RevolvingUtilizationOfUnsecuredLines: Math.random() * 0.9 + 0.1,
      NumberOfTime30_59DaysPastDueNotWorse: Math.floor(Math.random() * 2),
      NumberOfTimes90DaysLate: 0,
      MonthlyIncome: Math.floor(Math.random() * 8000) + 2000,
    }));
    setClients(newClients);
    setResults(null);
  };

  const onSubmit = async (data) => {
    if (clients.length === 0) return;
    setLoading(true);
    setResults(null);
    setErrorMsg("");
    try {
      const scenarios = {
        RevolvingUtilizationOfUnsecuredLines: Number(data.RevolvingUtilizationOfUnsecuredLines),
        NumberOfTimes90DaysLate: Number(data.NumberOfTimes90DaysLate),
      };
      const res = await api.stressTest(clients, scenarios);
      setResults(res);
    } catch (e) {
      setErrorMsg(e.message || "Stress test failed");
    } finally {
      setLoading(false);
    }
  };

  const delta = results?.delta ?? 0;
  const isWorse = delta > 0;
  const isBetter = delta < 0;

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Header */}
      <div className="pb-6 border-b border-white/[0.06]">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-300 text-xs font-semibold w-fit mb-3">
          <Activity className="w-3 h-3" />
          Simulação Macroeconômica · Stress Testing
        </div>
        <h2 className="text-3xl font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-br from-white via-white to-slate-400">
          Teste de Estresse Macro
        </h2>
        <p className="text-slate-500 font-medium text-sm max-w-xl leading-relaxed mt-2">
          Aplique choques adversos ao portfólio base e quantifique a variação na exposição global de inadimplência.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Sidebar: Config */}
        <div className="lg:col-span-1 space-y-5">
          {/* Portfolio Base Card */}
          <div className="bg-white/[0.03] border border-white/[0.07] rounded-2xl p-5 relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-slate-500/60 to-transparent" />
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-black text-white flex items-center gap-2">
                <Users className="w-4 h-4 text-slate-500" />
                Portfólio Base
              </h3>
              <span className="bg-white/[0.05] text-slate-500 font-black text-[10px] px-2.5 py-1 rounded-full border border-white/[0.08]">
                {clients.length} clientes
              </span>
            </div>
            <p className="text-xs text-slate-600 mb-4 leading-relaxed font-medium">
              Carregue um portfólio de clientes para usar como base na simulação.
            </p>
            <button
              onClick={addMockClients}
              className="w-full flex items-center justify-center gap-2 bg-white/[0.05] hover:bg-white/[0.09] text-slate-300 font-bold text-sm py-2.5 rounded-xl border border-white/[0.08] transition-all"
            >
              <Users className="w-4 h-4" />
              Carregar Lote Fictício (15)
            </button>

            {clients.length > 0 && (
              <div className="mt-4 grid grid-cols-3 gap-2 pt-4 border-t border-white/[0.05]">
                <div className="text-center">
                  <div className="text-lg font-black text-white tabular-nums">{clients.length}</div>
                  <div className="text-[9px] text-slate-700 uppercase tracking-wider font-bold mt-0.5">Total</div>
                </div>
                <div className="text-center">
                  <div className="text-lg font-black text-amber-400 tabular-nums">
                    {clients.filter((c) => c.NumberOfTimes90DaysLate > 0).length}
                  </div>
                  <div className="text-[9px] text-slate-700 uppercase tracking-wider font-bold mt-0.5">90d+</div>
                </div>
                <div className="text-center">
                  <div className="text-lg font-black text-indigo-400 tabular-nums">
                    {Math.round(clients.reduce((s, c) => s + c.RevolvingUtilizationOfUnsecuredLines, 0) / Math.max(clients.length, 1) * 100)}%
                  </div>
                  <div className="text-[9px] text-slate-700 uppercase tracking-wider font-bold mt-0.5">Uso Méd.</div>
                </div>
              </div>
            )}
          </div>

          {/* Stress Parameters Card */}
          <form id="stress-form" onSubmit={handleSubmit(onSubmit)}>
            <div className="bg-[#0F0810] border border-rose-500/15 rounded-2xl p-5 relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-rose-500/80 to-transparent" />
              <div className="absolute top-[-30px] right-[-30px] w-[120px] h-[120px] bg-rose-600/10 blur-[50px] rounded-full pointer-events-none" />
              <div className="relative z-10">
                <div className="flex items-center gap-2 mb-1">
                  <Zap className="w-4 h-4 text-rose-500" />
                  <h3 className="text-sm font-black text-white tracking-tight">Cenários de Choque</h3>
                </div>
                <p className="text-[10px] text-slate-600 mb-5 leading-relaxed font-medium">
                  Defina a magnitude dos choques econômicos adversos a aplicar.
                </p>

                <div className="space-y-4">
                  <Input
                    label="Colapso de Crédito (Mult. Utilização)"
                    type="number"
                    step="0.01"
                    {...register("RevolvingUtilizationOfUnsecuredLines")}
                  />
                  <Input
                    label="Choque de Inadimplência (Δ Atraso 90+)"
                    type="number"
                    {...register("NumberOfTimes90DaysLate")}
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading || clients.length === 0}
                  className="w-full mt-5 flex items-center justify-center gap-2 bg-rose-600 hover:bg-rose-500 text-white font-black text-sm py-3 rounded-xl shadow-[0_0_20px_rgba(225,29,72,0.25)] transition-all disabled:opacity-40 disabled:pointer-events-none"
                >
                  {loading ? <Spinner size="sm" className="text-white" /> : <Activity className="w-4 h-4" />}
                  {loading ? "Simulando..." : "Simular Impacto"}
                </button>
              </div>
            </div>
          </form>

          {/* Error */}
          {errorMsg && (
            <div className="p-4 rounded-xl bg-red-500/10 text-red-300 flex items-start gap-3 border border-red-500/20">
              <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
              <p className="text-xs font-semibold">
                {errorMsg === "Stress test failed" ? "Falha na simulação de estresse" : errorMsg}
              </p>
            </div>
          )}
        </div>

        {/* Results Area */}
        <div className="lg:col-span-2">
          {/* Empty */}
          {!results && !loading && (
            <div className="h-full min-h-[420px] border-2 border-dashed border-white/[0.06] bg-white/[0.02] rounded-2xl flex flex-col items-center justify-center text-center p-12">
              <div className="w-16 h-16 bg-white/[0.03] border border-white/[0.07] rounded-2xl flex items-center justify-center mb-5">
                <Activity className="w-8 h-8 text-slate-700" />
              </div>
              <h3 className="text-xl font-black text-white tracking-tight">Aguardando Simulação</h3>
              <p className="text-slate-600 max-w-xs mt-3 text-sm font-medium leading-relaxed">
                Carregue um portfólio e configure os cenários de choque para visualizar o impacto na exposição global.
              </p>
            </div>
          )}

          {/* Loading */}
          {loading && (
            <div className="h-full min-h-[420px] border-2 border-dashed border-rose-500/15 bg-rose-500/[0.02] rounded-2xl flex flex-col items-center justify-center text-center p-12">
              <Spinner size="lg" className="mb-5 text-rose-400 w-10 h-10" />
              <h3 className="text-xl font-black text-white tracking-tight">Simulando Impacto...</h3>
              <p className="text-slate-600 mt-3 text-sm font-medium leading-relaxed">
                Aplicando choques ao portfólio e recalculando o modelo.
              </p>
            </div>
          )}

          {/* Results */}
          {results && !loading && (
            <div className="space-y-5 animate-in zoom-in-95 duration-300">
              {/* Base vs Stressed comparison */}
              <div className="grid grid-cols-2 gap-4 relative">
                {/* Divider icon */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 bg-[#0A0F1C] border border-white/[0.08] w-9 h-9 rounded-full flex items-center justify-center shadow-lg">
                  <TrendingUp className="w-4 h-4 text-slate-600" />
                </div>

                {/* Base Scenario */}
                <div className="bg-white/[0.04] border border-white/[0.08] rounded-2xl p-6 relative overflow-hidden">
                  <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-slate-500/60 to-transparent" />
                  <div className="flex items-center gap-2 mb-5">
                    <div className="w-2 h-2 rounded-full bg-slate-500" />
                    <div className="text-[10px] font-black text-slate-600 uppercase tracking-widest">Cenário Base</div>
                  </div>
                  <div className="space-y-4">
                    <div>
                      <div className="text-[9px] uppercase font-black tracking-wider text-slate-700 mb-1">
                        Taxa de Aprovação
                      </div>
                      <div className="text-4xl font-black text-white tracking-tighter tabular-nums">
                        {formatPercent(results.approval_rate_base)}
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-3 pt-3 border-t border-white/[0.05]">
                      <div>
                        <div className="text-[9px] uppercase font-black tracking-wider text-slate-700 mb-1">PD Média</div>
                        <div className="text-xl font-black text-slate-300 tracking-tighter tabular-nums">
                          {formatPercent(results.pd_mean_base)}
                        </div>
                      </div>
                      <div>
                        <div className="text-[9px] uppercase font-black tracking-wider text-slate-700 mb-1">Alto Risco</div>
                        <div className="text-xl font-black text-slate-300 tracking-tighter tabular-nums">
                          {formatPercent(results.high_risk_before)}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Stressed Scenario */}
                <div className="bg-[#100810]/80 border border-rose-500/20 rounded-2xl p-6 relative overflow-hidden">
                  <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-rose-500/80 to-transparent" />
                  <div className="absolute top-[-20px] right-[-20px] w-[100px] h-[100px] bg-rose-600/10 blur-[40px] rounded-full pointer-events-none" />
                  <div className="flex items-center gap-2 mb-5 relative z-10">
                    <div className="w-2 h-2 rounded-full bg-rose-500 animate-pulse" />
                    <div className="text-[10px] font-black text-rose-500/80 uppercase tracking-widest">Choque Aplicado</div>
                  </div>
                  <div className="space-y-4 relative z-10">
                    <div>
                      <div className="text-[9px] uppercase font-black tracking-wider text-rose-800 mb-1">
                        Nova Taxa de Aprovação
                      </div>
                      <div className="text-4xl font-black text-rose-300 tracking-tighter tabular-nums">
                        {formatPercent(results.approval_rate_stress)}
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-3 pt-3 border-t border-rose-500/10">
                      <div>
                        <div className="text-[9px] uppercase font-black tracking-wider text-rose-800 mb-1">PD Média</div>
                        <div className="text-xl font-black text-rose-400 tracking-tighter tabular-nums">
                          {formatPercent(results.pd_mean_stress)}
                        </div>
                      </div>
                      <div>
                        <div className="text-[9px] uppercase font-black tracking-wider text-rose-800 mb-1">Alto Risco</div>
                        <div className="text-xl font-black text-rose-400 tracking-tighter tabular-nums">
                          {formatPercent(results.high_risk_after)}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Delta Panel */}
              <div className="bg-[#080C18] border border-white/[0.07] rounded-2xl p-8 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-rose-600/5 via-transparent to-indigo-600/5 pointer-events-none" />
                <div className="absolute top-[-60px] right-[-60px] w-[200px] h-[200px] bg-rose-600/5 blur-[80px] rounded-full pointer-events-none" />

                <div className="relative z-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
                  <div>
                    <div className="text-[10px] uppercase font-black tracking-widest text-slate-700 mb-2">
                      Variação de PD Média · Impacto do Choque
                    </div>
                    <h3 className="text-2xl font-black text-white tracking-tight">
                      Impacto Global Estimado
                    </h3>
                    <p className="text-xs text-slate-600 mt-2 font-medium leading-relaxed max-w-sm">
                      Variação projetada na probabilidade de inadimplência média do portfólio após aplicação dos choques de estresse.
                    </p>
                  </div>

                  <div className={`shrink-0 text-right p-6 rounded-2xl border relative ${
                    isWorse
                      ? "bg-rose-500/10 border-rose-500/25 shadow-[0_0_40px_rgba(244,63,94,0.12)]"
                      : isBetter
                      ? "bg-emerald-500/10 border-emerald-500/25"
                      : "bg-white/[0.04] border-white/[0.08]"
                  }`}>
                    <div className="text-[9px] uppercase font-bold tracking-wider mb-1 text-slate-600">Δ PD Média</div>
                    <div className={`text-6xl font-black tracking-tighter flex items-center gap-2 ${
                      isWorse ? "text-rose-400" : isBetter ? "text-emerald-400" : "text-slate-500"
                    }`}>
                      {isWorse ? "+" : ""}{formatPercent(delta)}
                      {isWorse ? (
                        <TrendingUp className="w-8 h-8" />
                      ) : isBetter ? (
                        <TrendingDown className="w-8 h-8" />
                      ) : (
                        <Minus className="w-8 h-8" />
                      )}
                    </div>
                    <div className={`text-[10px] font-bold mt-2 uppercase tracking-wider ${
                      isWorse ? "text-rose-600" : isBetter ? "text-emerald-600" : "text-slate-600"
                    }`}>
                      {isWorse ? "Piora na Exposição" : isBetter ? "Melhora na Exposição" : "Neutro"}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
