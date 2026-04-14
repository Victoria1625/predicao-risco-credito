from typing import List
from fastapi import HTTPException
from fastapi import APIRouter
import joblib
import pandas as pd
from app.schemas.predict import CreditRiskRecord, StressScenario, CreditRiskResponse, CreditRiskResponseList, CreditRiskMetricsResponse, CreditRiskWorsens, CreditRiskWorsensResponse
from collections import Counter
router = APIRouter()

def band_shares(clientes, key="risk_band"):
    total = len(clientes)
    if total == 0:
        return {}
    counts = Counter(c.get(key) for c in clientes if c.get(key) is not None)
    return {band: counts[band] / total for band in sorted(counts)}

MULT = {"MonthlyIncome", "DebtRatio", "RevolvingUtilizationOfUnsecuredLines"}
ADD = {
  "NumberOfTime30_59DaysPastDueNotWorse",
  "NumberOfTime60_89DaysPastDueNotWorse",
  "NumberOfTimes90DaysLate",
  "NumberOfDependents",
}
def apply_scenario(cliente: CreditRiskRecord, cenario: StressScenario) -> CreditRiskRecord:
    c = cliente.model_dump()
    s = cenario.model_dump()
    out = {}

    for k, v in c.items():
        sv = s.get(k)

        if v is None or sv is None:
            out[k] = v
            continue

        if k in MULT:
            out[k] = max(0, v * (1 + sv))   # sv tipo -0.2, +0.1
        elif k in ADD:
            out[k] = int(max(0, round(v + sv)))       # sv tipo +1, +2
        else:
            out[k] = v  

    return CreditRiskRecord(**out)

rename_map = {
    "NumberOfTime30_59DaysPastDueNotWorse": "NumberOfTime30-59DaysPastDueNotWorse",
    "NumberOfTime60_89DaysPastDueNotWorse": "NumberOfTime60-89DaysPastDueNotWorse",
    }
def prepare_X(records: List[CreditRiskRecord]) -> pd.DataFrame:
    df = pd.DataFrame([r.model_dump() for r in records])
    df = df.rename(columns=rename_map)
    X = fe.transform(df)
    return X.reindex(columns=model.feature_name_, fill_value=0)

try:
    model = joblib.load("app/models/model_lgb.pkl")
    fe = joblib.load("app/models/fe_lgb.pkl")
except Exception:
    model = None
    fe = None


@router.get("/health")
def health():
    if model is None or fe is None:
        raise HTTPException(status_code=500, detail="Model not loaded")
    return {"status":"ok","model":"lgb_v1","version":"0.1.0"}

@router.post("/predict", response_model=CreditRiskResponse)
def predict(data: CreditRiskRecord):
    if model is None or fe is None:
        raise HTTPException(status_code=500, detail="Model not loaded")
    X = prepare_X([data])
    result_proba = float(model.predict_proba(X)[:, 1][0])
    if result_proba < 0.35:
        risk_band, decision = "BAIXO", "APROVAR"
    elif result_proba < 0.75:
        risk_band, decision = "MÉDIO", "REVISAR"
    else:
        risk_band, decision = "ALTO", "NEGAR"
    key_factors = []
    if data.DebtRatio > 0.4: key_factors.append("Alto endividamento")
    if data.NumberOfTimes90DaysLate > 0: key_factors.append("Histórico de atrasos severos (90+ dias)")
    if data.RevolvingUtilizationOfUnsecuredLines > 0.7: key_factors.append("Alta utilização de aval/limite")
    if data.NumberOfTime30_59DaysPastDueNotWorse > 1: key_factors.append("Atrasos recentes frequentes (30-59 dias)")

    return {
        "pd": result_proba,
        "risk_band": risk_band,
        "decision": decision,
        "key_factors": key_factors
        }

@router.post("/batch/predict", response_model=List[CreditRiskResponseList])
def batch_predict(data: List[CreditRiskRecord]):
    if model is None or fe is None:
        raise HTTPException(status_code=500, detail="Model not loaded")
    X = prepare_X(data)
    clientes = []
    probas = model.predict_proba(X)[:, 1]
    for i, proba in enumerate(probas): 
        if proba < 0.35:
            risk_band, decision = "BAIXO", "APROVAR"
        elif proba < 0.75:
            risk_band, decision = "MÉDIO", "REVISAR"
        else:
            risk_band, decision = "ALTO", "NEGAR"
        clientes.append({
        "cliente_id": i,
        "pd": proba,
        "risk_band": risk_band,
        "decision": decision
        })
    return clientes
    
            
@router.post("/portfolio/metrics", response_model=CreditRiskMetricsResponse)
def portfolio_metrics(data: List[CreditRiskRecord]):
    if model is None or fe is None:
        raise HTTPException(status_code=500, detail="Model not loaded")
    X = prepare_X(data)
    clientes = []
    probas = model.predict_proba(X)[:, 1]
    for i, proba in enumerate(probas): 
        if proba < 0.35:
            risk_band, decision = "BAIXO", "APROVAR"
        elif proba < 0.75:
            risk_band, decision = "MÉDIO", "REVISAR"
        else:
            risk_band, decision = "ALTO", "NEGAR"
        clientes.append({
        "cliente_id": i,
        "pd": proba,
        "risk_band": risk_band,
        "decision": decision
        })
    pd_mean = sum(c["pd"] for c in clientes) / len(clientes) if clientes else 0.0
    share_high_risk = sum(c.get("risk_band") == "ALTO" for c in clientes) / len(clientes) if clientes else 0.0
    approval_rate = sum(c.get("decision") == "APROVAR" for c in clientes) / len(clientes) if clientes else 0.0
    
    pd_distribution = [
        {"name": "0-10%", "count": 0},
        {"name": "10-20%", "count": 0},
        {"name": "20-30%", "count": 0},
        {"name": "30-50%", "count": 0},
        {"name": "50-75%", "count": 0},
        {"name": "75-100%", "count": 0},
    ]

    for c in clientes:
        p = c["pd"]
        if p <= 0.10: pd_distribution[0]["count"] += 1
        elif p <= 0.20: pd_distribution[1]["count"] += 1
        elif p <= 0.30: pd_distribution[2]["count"] += 1
        elif p <= 0.50: pd_distribution[3]["count"] += 1
        elif p <= 0.75: pd_distribution[4]["count"] += 1
        else: pd_distribution[5]["count"] += 1

    bands = band_shares(clientes) 
    top_5 = sorted(
        clientes,
        key=lambda c: c["pd"],
        reverse=True
    )[:5]
    return {
        "pd_mean": pd_mean,
        "share_high_risk" : share_high_risk,
        "approval_rate": approval_rate,
        "pd_distribution": pd_distribution,
        "bands": bands,
        "top_5": top_5
    }
    
@router.post("/stress-test", response_model=CreditRiskWorsensResponse)  
def stress_test(data: CreditRiskWorsens):   
    results = portfolio_metrics(data.clientes) 
    new_clientes = [apply_scenario(c, data.cenarios) for c in data.clientes]
    new_results = portfolio_metrics(new_clientes)
    return {
         "pd_mean_base": results["pd_mean"], 
         "pd_mean_stress": new_results["pd_mean"], 
         "delta": new_results["pd_mean"] - results["pd_mean"], 
         "high_risk_before": results["share_high_risk"],
         "high_risk_after": new_results["share_high_risk"],
         "approval_rate_base": results["approval_rate"],
         "approval_rate_stress": new_results["approval_rate"]
        }
