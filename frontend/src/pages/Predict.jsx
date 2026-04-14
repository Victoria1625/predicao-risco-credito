import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { Card, Button, Input, Spinner, Badge } from "../components/ui";
import { api } from "../services/api";
import { defaultMockClient, getDecisionColor, getRiskColor, formatPercent, cn } from "../utils";
import { AlertCircle, FileText, CheckCircle, User, CreditCard, ClockAlert } from "lucide-react";

export default function Predict() {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    setValue,
  } = useForm();
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [errorMsg, setErrorMsg] = useState("");

  const onSubmit = async (data) => {
    setLoading(true);
    setResult(null);
    setErrorMsg("");
    try {
      const payload = {
        RevolvingUtilizationOfUnsecuredLines: Number(data.RevolvingUtilizationOfUnsecuredLines),
        age: Number(data.age),
        NumberOfTime30_59DaysPastDueNotWorse: Number(data.NumberOfTime30_59DaysPastDueNotWorse),
        DebtRatio: Number(data.DebtRatio),
        MonthlyIncome: data.MonthlyIncome ? Number(data.MonthlyIncome) : null,
        NumberOfOpenCreditLinesAndLoans: Number(data.NumberOfOpenCreditLinesAndLoans),
        NumberOfTimes90DaysLate: Number(data.NumberOfTimes90DaysLate),
        NumberRealEstateLoansOrLines: Number(data.NumberRealEstateLoansOrLines),
        NumberOfTime60_89DaysPastDueNotWorse: Number(data.NumberOfTime60_89DaysPastDueNotWorse),
        NumberOfDependents: data.NumberOfDependents ? Number(data.NumberOfDependents) : null,
      };
      const res = await api.predict(payload);
      setResult(res);
    } catch (e) {
      setErrorMsg(e.message || "Failed to get prediction");
    } finally {
      setLoading(false);
    }
  };

  const fillMockData = () => {
    Object.entries(defaultMockClient).forEach(([key, val]) => {
      setValue(key, val);
    });
  };

  // Result glow and color based on decision
  const decisionTheme = result
    ? result.decision === "APROVAR"
      ? { border: "border-emerald-500/40", glow: "shadow-[0_0_40px_rgba(16,185,129,0.12)]", bg: "bg-emerald-500/10", text: "text-emerald-400", barColor: "bg-emerald-500" }
      : result.decision === "NEGAR"
      ? { border: "border-rose-500/40", glow: "shadow-[0_0_40px_rgba(244,63,94,0.12)]", bg: "bg-rose-500/10", text: "text-rose-400", barColor: "bg-rose-500" }
      : { border: "border-amber-500/40", glow: "shadow-[0_0_40px_rgba(245,158,11,0.12)]", bg: "bg-amber-500/10", text: "text-amber-400", barColor: "bg-amber-500" }
    : null;

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-white/[0.06]">
        <div className="flex flex-col gap-3">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs font-semibold w-fit">
            <User className="w-3 h-3" />
            Avaliação Individual de Crédito
          </div>
          <h2 className="text-3xl font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-br from-white via-white to-slate-400">
            Simulador Individual
          </h2>
          <p className="text-slate-500 font-medium text-sm max-w-xl leading-relaxed">
            Preencha os atributos financeiros do cliente para obter a probabilidade de inadimplência e a recomendação de crédito do modelo.
          </p>
        </div>
        <Button variant="outline" onClick={fillMockData} type="button" className="shrink-0">
          <FileText className="w-4 h-4 mr-2 text-indigo-400" />
          Dados de Exemplo
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        {/* Form */}
        <div className="lg:col-span-2">
          <form id="predict-form" onSubmit={handleSubmit(onSubmit)} className="space-y-5">

            {/* Section 1: Perfil */}
            <FormSection
              icon={User}
              iconColor="text-indigo-400"
              iconBg="bg-indigo-500/10 border-indigo-500/20"
              accentLine="from-indigo-500/60 to-transparent"
              title="Perfil do Cliente"
            >
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                <Input
                  label="Idade"
                  type="number"
                  placeholder="45"
                  {...register("age", { required: "Obrigatório", min: 18 })}
                  error={errors.age?.message}
                />
                <Input
                  label="Renda Mensal (R$)"
                  type="number"
                  placeholder="5000"
                  {...register("MonthlyIncome")}
                />
                <Input
                  label="Nº de Dependentes"
                  type="number"
                  placeholder="2"
                  {...register("NumberOfDependents")}
                />
              </div>
            </FormSection>

            {/* Section 2: Crédito */}
            <FormSection
              icon={CreditCard}
              iconColor="text-sky-400"
              iconBg="bg-sky-500/10 border-sky-500/20"
              accentLine="from-sky-500/60 to-transparent"
              title="Linhas de Crédito e Endividamento"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <Input
                  label="Utilização de Crédito (0–1)"
                  type="number"
                  step="0.01"
                  placeholder="0.80"
                  {...register("RevolvingUtilizationOfUnsecuredLines", { required: "Obrigatório" })}
                  error={errors.RevolvingUtilizationOfUnsecuredLines?.message}
                />
                <Input
                  label="Índice de Endividamento"
                  type="number"
                  step="0.01"
                  placeholder="0.35"
                  {...register("DebtRatio", { required: "Obrigatório" })}
                  error={errors.DebtRatio?.message}
                />
                <Input
                  label="Linhas de Crédito Abertas"
                  type="number"
                  placeholder="5"
                  {...register("NumberOfOpenCreditLinesAndLoans", { required: "Obrigatório" })}
                  error={errors.NumberOfOpenCreditLinesAndLoans?.message}
                />
                <Input
                  label="Financiamentos Imobiliários"
                  type="number"
                  placeholder="1"
                  {...register("NumberRealEstateLoansOrLines", { required: "Obrigatório" })}
                  error={errors.NumberRealEstateLoansOrLines?.message}
                />
              </div>
            </FormSection>

            {/* Section 3: Atrasos */}
            <FormSection
              icon={ClockAlert}
              iconColor="text-rose-400"
              iconBg="bg-rose-500/10 border-rose-500/20"
              accentLine="from-rose-500/60 to-transparent"
              title="Histórico de Atrasos"
            >
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                <Input
                  label="Atraso 30–59 Dias"
                  type="number"
                  placeholder="1"
                  {...register("NumberOfTime30_59DaysPastDueNotWorse", { required: "Obrigatório" })}
                  error={errors.NumberOfTime30_59DaysPastDueNotWorse?.message}
                />
                <Input
                  label="Atraso 60–89 Dias"
                  type="number"
                  placeholder="0"
                  {...register("NumberOfTime60_89DaysPastDueNotWorse", { required: "Obrigatório" })}
                  error={errors.NumberOfTime60_89DaysPastDueNotWorse?.message}
                />
                <Input
                  label="Atraso 90+ Dias"
                  type="number"
                  placeholder="0"
                  {...register("NumberOfTimes90DaysLate", { required: "Obrigatório" })}
                  error={errors.NumberOfTimes90DaysLate?.message}
                />
              </div>
            </FormSection>
          </form>
        </div>

        {/* Right Panel: Action + Result */}
        <div className="lg:col-span-1 space-y-4 lg:sticky lg:top-20">
          {/* Action Card */}
          <div className="bg-[#080D1A] border border-white/[0.08] rounded-2xl p-6 relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-indigo-500/70 via-blue-500/30 to-transparent" />
            <div className="absolute top-[-40px] right-[-40px] w-[150px] h-[150px] bg-indigo-600/10 blur-[60px] rounded-full pointer-events-none" />
            <div className="relative z-10">
              <h3 className="text-base font-black text-white mb-1 tracking-tight">Executar Análise</h3>
              <p className="text-xs text-slate-600 mb-5 leading-relaxed">
                Preencha os dados e submeta ao modelo de ML para gerar a avaliação.
              </p>
              <div className="flex flex-col gap-2.5">
                <button
                  type="submit"
                  form="predict-form"
                  className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-3 rounded-xl shadow-[0_0_20px_rgba(99,102,241,0.3)] transition-all flex items-center justify-center gap-2 disabled:opacity-40 disabled:pointer-events-none"
                  disabled={loading}
                >
                  {loading ? <Spinner size="sm" className="text-white" /> : null}
                  {loading ? "Processando..." : "Executar Análise"}
                </button>
                <button
                  type="button"
                  className="w-full bg-white/[0.04] hover:bg-white/[0.08] text-slate-500 hover:text-slate-300 font-bold py-2.5 rounded-xl border border-white/[0.06] transition-all text-sm"
                  onClick={() => reset()}
                >
                  Limpar Formulário
                </button>
              </div>
            </div>
          </div>

          {/* Error */}
          {errorMsg && (
            <div className="p-4 rounded-xl bg-red-500/10 text-red-300 flex items-start gap-3 border border-red-500/20">
              <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
              <p className="text-xs font-semibold">
                {errorMsg === "Failed to get prediction" ? "Falha ao obter previsão" : errorMsg}
              </p>
            </div>
          )}

          {/* Result Panel */}
          {result && !loading && (
            <div
              className={cn(
                "relative bg-[#080D1A] border-2 rounded-2xl overflow-hidden animate-in zoom-in-95 duration-300",
                decisionTheme.border,
                decisionTheme.glow
              )}
            >
              {/* Top line */}
              <div className={`h-[3px] w-full ${decisionTheme.bg.replace('/10', '/60')} opacity-80`} />

              {/* Header */}
              <div className={`flex items-center gap-2 px-5 py-3.5 border-b border-white/[0.06] ${decisionTheme.bg}`}>
                <CheckCircle className={`w-4 h-4 ${decisionTheme.text}`} />
                <span className="text-sm font-black text-white tracking-tight">Análise Concluída</span>
              </div>

              <div className="p-5 space-y-4">
                {/* Decision Block */}
                <div className={cn("p-5 rounded-xl border text-center", decisionTheme.bg, decisionTheme.border)}>
                  <div className="text-[10px] uppercase tracking-widest font-black text-slate-500 mb-2">
                    Recomendação do Sistema
                  </div>
                  <div className={cn("text-5xl font-black tracking-tighter uppercase", decisionTheme.text)}>
                    {result.decision}
                  </div>
                </div>

                {/* Metrics Row */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-white/[0.04] p-4 rounded-xl border border-white/[0.06]">
                    <div className="text-[9px] uppercase tracking-wider text-slate-600 font-bold mb-2">PD Estimada</div>
                    <div className={cn("text-3xl font-black tracking-tighter", decisionTheme.text)}>
                      {formatPercent(result.pd)}
                    </div>
                  </div>
                  <div className="bg-white/[0.04] p-4 rounded-xl border border-white/[0.06] flex flex-col justify-center">
                    <div className="text-[9px] uppercase tracking-wider text-slate-600 font-bold mb-2">Faixa de Risco</div>
                    <Badge className={getRiskColor(result.risk_band)}>{result.risk_band}</Badge>
                  </div>
                </div>

                {/* Gauge */}
                <div className="bg-white/[0.04] p-4 rounded-xl border border-white/[0.06]">
                  <div className="flex justify-between items-center mb-2.5">
                    <span className="text-[9px] uppercase tracking-wider text-slate-600 font-bold">
                      Régua de Risco
                    </span>
                  </div>
                  <div className="h-2 w-full bg-white/[0.06] rounded-full overflow-hidden relative">
                    <div className="absolute top-0 left-0 h-full w-[35%] bg-emerald-500/20 border-r border-white/10" />
                    <div className="absolute top-0 left-[35%] h-full w-[40%] bg-amber-500/15 border-r border-white/10" />
                    <div className="absolute top-0 left-[75%] h-full w-[25%] bg-rose-500/15" />
                    <div
                      className={cn("h-full transition-all duration-1000 ease-out relative z-10 rounded-full", decisionTheme.barColor)}
                      style={{ width: `${Math.min(result.pd * 100, 100)}%` }}
                    />
                  </div>
                  <div className="flex justify-between mt-1.5 text-[9px] text-slate-700 font-bold uppercase tracking-wide">
                    <span>Aprovar</span>
                    <span>Revisar</span>
                    <span>Negar</span>
                  </div>
                </div>

                {/* Risk Factors */}
                {result.key_factors && result.key_factors.length > 0 && (
                  <div className="bg-white/[0.03] p-4 rounded-xl border border-white/[0.06]">
                    <div className="text-[9px] uppercase tracking-wider text-slate-600 font-bold mb-3 flex items-center gap-1.5">
                      <AlertCircle className="w-3 h-3" />
                      Indicadores de Alerta
                    </div>
                    <ul className="space-y-2">
                      {result.key_factors.map((factor, idx) => (
                        <li
                          key={idx}
                          className="text-xs font-medium text-slate-400 flex items-start gap-2.5 bg-white/[0.03] p-2.5 rounded-lg border border-white/[0.05]"
                        >
                          <span className="text-rose-500 font-black mt-0.5 shrink-0">▸</span>
                          {factor}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function FormSection({ icon: Icon, iconColor, iconBg, accentLine, title, children }) {
  return (
    <div className="bg-white/[0.03] border border-white/[0.07] rounded-2xl p-6 relative overflow-hidden">
      <div className={`absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r ${accentLine}`} />
      <div className="flex items-center gap-3 mb-6">
        <div className={`w-9 h-9 rounded-xl flex items-center justify-center border ${iconBg}`}>
          <Icon className={`w-4 h-4 ${iconColor}`} />
        </div>
        <h3 className="text-sm font-black text-white tracking-tight">{title}</h3>
      </div>
      {children}
    </div>
  );
}
