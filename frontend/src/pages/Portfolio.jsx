import React, { useState } from "react";
import { Button, Spinner, Badge } from "../components/ui";
import { api } from "../services/api";
import { defaultMockClient, formatPercent, getDecisionColor, getRiskColor } from "../utils";
import { AlertCircle, BarChart3, Users, ShieldAlert, CheckCircle2 } from "lucide-react";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip,
  ResponsiveContainer,
} from "recharts";

export default function Portfolio() {
  const [clients, setClients] = useState([]);
  const [metrics, setMetrics] = useState(null);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const addMockClients = () => {
    const newClients = Array.from({ length: 5 }).map(() => ({
      ...defaultMockClient,
      DebtRatio: Math.random() * 0.8 + 0.1,
      RevolvingUtilizationOfUnsecuredLines: Math.random() * 0.9 + 0.1,
      NumberOfTime30_59DaysPastDueNotWorse: Math.floor(Math.random() * 3),
      NumberOfTimes90DaysLate: Math.floor(Math.random() * 2),
      MonthlyIncome: Math.floor(Math.random() * 8000) + 2000,
    }));
    setClients((prev) => [...prev, ...newClients]);
  };

  const clearClients = () => {
    setClients([]);
    setMetrics(null);
    setErrorMsg("");
  };

  const handleAnalyze = async () => {
    if (clients.length === 0) return;
    setLoading(true);
    setErrorMsg("");
    try {
      const res = await api.portfolioMetrics(clients);
      setMetrics(res);
    } catch (e) {
      setErrorMsg(e.message || "Failed to analyze portfolio");
    } finally {
      setLoading(false);
    }
  };

  // Bar chart custom tooltip
  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-[#0D1629] border border-white/10 rounded-xl p-3 text-xs shadow-xl">
          <div className="text-slate-400 font-bold mb-1">Faixa: {label}</div>
          <div className="text-indigo-300 font-black text-base">{payload[0].value} clientes</div>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-white/[0.06]">
        <div className="flex flex-col gap-3">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-sky-500/10 border border-sky-500/20 text-sky-300 text-xs font-semibold w-fit">
            <Users className="w-3 h-3" />
            Processamento em Lote · Batch Operations
          </div>
          <h2 className="text-3xl font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-br from-white via-white to-slate-400">
            Análise de Portfólio
          </h2>
          <p className="text-slate-500 font-medium text-sm max-w-xl leading-relaxed">
            Processe lotes de clientes simultâneos e extraia métricas de risco, distribuições e os top ofensores do portfólio.
          </p>
        </div>
        <div className="flex items-center gap-2.5 shrink-0">
          <Button variant="ghost" onClick={clearClients} disabled={clients.length === 0 || loading} className="text-slate-600 hover:text-slate-300 text-sm">
            Limpar
          </Button>
          <Button variant="secondary" onClick={addMockClients} disabled={loading} className="text-sm">
            <Users className="w-3.5 h-3.5 mr-2" />
            Adicionar +5
          </Button>
          <button
            onClick={handleAnalyze}
            disabled={clients.length === 0 || loading}
            className="inline-flex items-center gap-2 bg-sky-600 hover:bg-sky-500 text-white font-bold px-4 py-2.5 rounded-xl text-sm shadow-[0_0_20px_rgba(14,165,233,0.25)] transition-all disabled:opacity-40 disabled:pointer-events-none"
          >
            {loading ? <Spinner size="sm" className="text-white" /> : <BarChart3 className="w-4 h-4" />}
            Analisar Portfólio
          </button>
        </div>
      </div>

      {/* Error */}
      {errorMsg && (
        <div className="p-4 rounded-xl bg-red-500/10 text-red-300 flex items-start gap-3 border border-red-500/20">
          <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
          <p className="text-xs font-semibold">
            {errorMsg === "Failed to analyze portfolio" ? "Falha ao analisar portfólio" : errorMsg}
          </p>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        {/* Main Results Area */}
        <div className="lg:col-span-2 space-y-6">
          {/* Empty state */}
          {!metrics && !loading && (
            <div className="min-h-[420px] border-2 border-dashed border-white/[0.07] bg-white/[0.02] rounded-2xl flex flex-col items-center justify-center text-center p-12">
              <div className="w-16 h-16 bg-white/[0.04] border border-white/[0.08] rounded-2xl flex items-center justify-center mb-5">
                <BarChart3 className="w-8 h-8 text-slate-700" />
              </div>
              <h3 className="text-xl font-black text-white tracking-tight">Portfólio Vazio</h3>
              <p className="text-slate-600 max-w-xs mt-3 text-sm font-medium leading-relaxed">
                Adicione clientes no painel ao lado e clique em "Analisar Portfólio" para iniciar o processamento em lote.
              </p>
            </div>
          )}

          {/* Loading state */}
          {loading && (
            <div className="min-h-[420px] border-2 border-dashed border-sky-500/20 bg-sky-500/[0.03] rounded-2xl flex flex-col items-center justify-center text-center p-12">
              <Spinner size="lg" className="mb-5 text-sky-400 w-10 h-10" />
              <h3 className="text-xl font-black text-white tracking-tight">Processando Lote...</h3>
              <p className="text-slate-600 mt-3 text-sm font-medium leading-relaxed">
                Avaliando clientes através do modelo LightGBM.
              </p>
            </div>
          )}

          {/* Results */}
          {metrics && !loading && (
            <div className="space-y-6 animate-in zoom-in-95 duration-300">
              {/* KPI Row */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <KpiCard
                  label="Taxa de Aprovação"
                  value={formatPercent(metrics.approval_rate)}
                  sub="% da base aceita"
                  accent="emerald"
                  icon={CheckCircle2}
                />
                <KpiCard
                  label="PD Média Global"
                  value={formatPercent(metrics.pd_mean)}
                  sub="Probabilidade média de default"
                  accent="indigo"
                  icon={BarChart3}
                />
                <KpiCard
                  label="Volume Alto Risco"
                  value={formatPercent(metrics.share_high_risk)}
                  sub="Fração em faixa crítica"
                  accent="rose"
                  icon={ShieldAlert}
                />
              </div>

              {/* Charts Row */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                {/* PD Distribution Chart */}
                <div className="bg-white/[0.03] border border-white/[0.07] rounded-2xl p-5 relative overflow-hidden">
                  <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-indigo-500/60 to-transparent" />
                  <div className="mb-5">
                    <h3 className="text-sm font-black text-white tracking-tight">Distribuição de PD</h3>
                    <p className="text-[10px] text-slate-600 mt-0.5 font-medium">
                      Histograma de probabilidade de inadimplência no lote
                    </p>
                  </div>
                  <div className="h-[200px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart
                        data={metrics.pd_distribution || []}
                        margin={{ top: 5, right: 5, left: -25, bottom: 0 }}
                      >
                        <defs>
                          <linearGradient id="pdBarGradient" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#6366f1" stopOpacity={1} />
                            <stop offset="100%" stopColor="#818cf8" stopOpacity={0.5} />
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.04)" />
                        <XAxis
                          dataKey="name"
                          axisLine={false}
                          tickLine={false}
                          tick={{ fontSize: 10, fill: "#475569" }}
                        />
                        <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: "#475569" }} />
                        <RechartsTooltip content={<CustomTooltip />} cursor={{ fill: "rgba(255,255,255,0.03)" }} />
                        <Bar
                          dataKey="count"
                          name="Clientes"
                          fill="url(#pdBarGradient)"
                          radius={[4, 4, 0, 0]}
                        />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                {/* Operational Summary */}
                <div className="bg-white/[0.03] border border-white/[0.07] rounded-2xl p-5 relative overflow-hidden flex flex-col">
                  <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-sky-500/60 to-transparent" />
                  <div className="mb-5">
                    <h3 className="text-sm font-black text-white tracking-tight">Sumário Operacional</h3>
                    <p className="text-[10px] text-slate-600 mt-0.5 font-medium">
                      Decisões projetadas para o lote analisado
                    </p>
                  </div>
                  <div className="flex-1 flex flex-col justify-center space-y-3">
                    <OperationalRow
                      label="Aprovações Diretas"
                      value={`${Math.round(clients.length * metrics.approval_rate)} unid.`}
                      accent="emerald"
                    />
                    <OperationalRow
                      label="Em Revisão"
                      value={`${Math.round(clients.length * Math.max(0, 1 - metrics.approval_rate - metrics.share_high_risk))} unid.`}
                      accent="amber"
                    />
                    <OperationalRow
                      label="Bloqueios de Crédito"
                      value={`${Math.round(clients.length * metrics.share_high_risk)} unid.`}
                      accent="rose"
                    />
                  </div>
                </div>
              </div>

              {/* Top 5 Table */}
              <div className="bg-white/[0.03] border border-white/[0.07] rounded-2xl overflow-hidden">
                <div className="p-5 border-b border-white/[0.06] flex items-center justify-between">
                  <div>
                    <h3 className="text-sm font-black text-white tracking-tight">Maiores Riscos do Lote</h3>
                    <p className="text-[10px] text-slate-600 mt-0.5 font-medium">
                      Top 5 clientes por probabilidade de inadimplência
                    </p>
                  </div>
                  <ShieldAlert className="w-4 h-4 text-rose-500/60" />
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left">
                    <thead>
                      <tr className="border-b border-white/[0.05]">
                        <th className="py-3 px-5 text-[10px] font-black uppercase tracking-wider text-slate-700">Rank</th>
                        <th className="py-3 px-5 text-[10px] font-black uppercase tracking-wider text-slate-700">Cliente</th>
                        <th className="py-3 px-5 text-[10px] font-black uppercase tracking-wider text-slate-700">PD</th>
                        <th className="py-3 px-5 text-[10px] font-black uppercase tracking-wider text-slate-700">Faixa</th>
                        <th className="py-3 px-5 text-[10px] font-black uppercase tracking-wider text-slate-700">Ação</th>
                      </tr>
                    </thead>
                    <tbody>
                      {metrics.top_5.map((c, i) => (
                        <tr
                          key={i}
                          className="border-b border-white/[0.04] last:border-0 hover:bg-white/[0.03] transition-colors"
                        >
                          <td className="py-3.5 px-5">
                            <span
                              className={`inline-flex items-center justify-center w-6 h-6 rounded-full text-[10px] font-black ${
                                i === 0
                                  ? "bg-rose-500/20 text-rose-400 border border-rose-500/30"
                                  : i === 1
                                  ? "bg-orange-500/20 text-orange-400 border border-orange-500/30"
                                  : "bg-white/[0.05] text-slate-600 border border-white/[0.08]"
                              }`}
                            >
                              {i + 1}
                            </span>
                          </td>
                          <td className="py-3.5 px-5 font-black text-xs text-slate-400">#{c.cliente_id}</td>
                          <td className="py-3.5 px-5">
                            <span className="text-base font-black text-white tabular-nums">
                              {formatPercent(c.pd)}
                            </span>
                          </td>
                          <td className="py-3.5 px-5">
                            <Badge className={getRiskColor(c.risk_band)}>{c.risk_band}</Badge>
                          </td>
                          <td className="py-3.5 px-5">
                            <Badge className={getDecisionColor(c.decision)}>{c.decision}</Badge>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Clients Panel */}
        <div className="lg:col-span-1">
          <div className="bg-white/[0.03] border border-white/[0.07] rounded-2xl overflow-hidden flex flex-col h-[580px]">
            <div className="p-4 border-b border-white/[0.06] flex items-center justify-between bg-white/[0.02]">
              <h3 className="text-sm font-black text-white flex items-center gap-2">
                <Users className="w-4 h-4 text-sky-400" />
                Clientes Carregados
              </h3>
              <span className="bg-sky-500/10 text-sky-300 font-black text-[10px] px-2.5 py-1 rounded-full border border-sky-500/20">
                {clients.length} uni.
              </span>
            </div>
            <div className="overflow-y-auto p-4 flex-1 space-y-3">
              {clients.length === 0 ? (
                <div className="text-center text-xs text-slate-700 mt-10 border-2 border-dashed border-white/[0.06] rounded-xl py-10 font-bold">
                  Sem dados carregados.
                </div>
              ) : (
                clients.map((c, i) => (
                  <div
                    key={i}
                    className="p-3.5 bg-white/[0.03] border border-white/[0.06] rounded-xl group hover:border-sky-500/20 transition-colors relative overflow-hidden"
                  >
                    <div className="absolute top-0 left-0 w-[2px] h-full bg-gradient-to-b from-sky-500/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                    <div className="font-black text-xs text-slate-400 mb-2.5">Cliente #{i + 1}</div>
                    <div className="grid grid-cols-3 gap-1.5 text-[10px]">
                      <div className="bg-white/[0.04] px-2 py-1.5 rounded-lg text-slate-600 text-center font-bold">
                        <div className="text-[8px] uppercase text-slate-700 mb-0.5">Uso</div>
                        {Math.round(c.RevolvingUtilizationOfUnsecuredLines * 100)}%
                      </div>
                      <div className="bg-white/[0.04] px-2 py-1.5 rounded-lg text-slate-600 text-center font-bold">
                        <div className="text-[8px] uppercase text-slate-700 mb-0.5">Dívida</div>
                        {Math.round(c.DebtRatio * 100)}%
                      </div>
                      <div className="bg-rose-500/[0.07] px-2 py-1.5 rounded-lg text-rose-600 text-center font-bold border border-rose-500/10">
                        <div className="text-[8px] uppercase text-rose-800 mb-0.5">90d+</div>
                        {c.NumberOfTimes90DaysLate}
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function KpiCard({ label, value, sub, accent, icon: Icon }) {
  const styles = {
    emerald: {
      line: "from-emerald-500/70 to-transparent",
      value: "text-emerald-400",
      glow: "shadow-[0_0_30px_rgba(16,185,129,0.07)]",
      icon: "text-emerald-600",
    },
    indigo: {
      line: "from-indigo-500/70 to-transparent",
      value: "text-indigo-300",
      glow: "shadow-[0_0_30px_rgba(99,102,241,0.07)]",
      icon: "text-indigo-600",
    },
    rose: {
      line: "from-rose-500/70 to-transparent",
      value: "text-rose-400",
      glow: "shadow-[0_0_30px_rgba(244,63,94,0.07)]",
      icon: "text-rose-600",
    },
  };
  const s = styles[accent];
  return (
    <div className={`bg-white/[0.03] border border-white/[0.07] rounded-2xl p-5 relative overflow-hidden ${s.glow}`}>
      <div className={`absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r ${s.line}`} />
      <div className="flex items-center justify-between mb-3">
        <div className="text-[9px] font-black text-slate-600 uppercase tracking-wider">{label}</div>
        <Icon className={`w-3.5 h-3.5 ${s.icon}`} />
      </div>
      <div className={`text-4xl font-black tracking-tighter tabular-nums ${s.value}`}>{value}</div>
      <div className="text-[10px] text-slate-700 mt-1.5 font-medium">{sub}</div>
    </div>
  );
}

function OperationalRow({ label, value, accent }) {
  const styles = {
    emerald: "border-l-2 border-emerald-500/50 bg-emerald-500/[0.05]",
    amber: "border-l-2 border-amber-500/50 bg-amber-500/[0.05]",
    rose: "border-l-2 border-rose-500/50 bg-rose-500/[0.05]",
  };
  const valueColors = {
    emerald: "text-emerald-400",
    amber: "text-amber-400",
    rose: "text-rose-400",
  };
  return (
    <div className={`flex items-center justify-between p-3.5 rounded-xl ${styles[accent]}`}>
      <div className="text-xs font-bold text-slate-500">{label}</div>
      <div className={`text-lg font-black tabular-nums ${valueColors[accent]}`}>{value}</div>
    </div>
  );
}

function CustomTooltip({ active, payload, label }) {
  if (active && payload && payload.length) {
    return (
      <div className="bg-[#0D1629] border border-white/10 rounded-xl p-3 text-xs shadow-xl">
        <div className="text-slate-500 font-bold mb-1">Faixa: {label}</div>
        <div className="text-indigo-300 font-black text-sm">{payload[0].value} clientes</div>
      </div>
    );
  }
  return null;
}
