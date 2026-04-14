from typing import Dict, List, Optional
from pydantic import BaseModel

class CreditRiskRecord(BaseModel):
    RevolvingUtilizationOfUnsecuredLines: float
    age: int
    NumberOfTime30_59DaysPastDueNotWorse: int
    DebtRatio: float
    MonthlyIncome: Optional[float]
    NumberOfOpenCreditLinesAndLoans: int
    NumberOfTimes90DaysLate: int
    NumberRealEstateLoansOrLines: int
    NumberOfTime60_89DaysPastDueNotWorse: int
    NumberOfDependents: Optional[int]

class CreditRiskResponse(BaseModel):
    pd: float
    risk_band: str
    decision: str
    key_factors: List[str] = []

class CreditRiskResponseList(BaseModel):
    cliente_id: int
    pd: float
    risk_band: str
    decision: str

class PDDistributionBucket(BaseModel):
    name: str
    count: int

class CreditRiskMetricsResponse(BaseModel):
    pd_mean: float
    share_high_risk: float
    approval_rate: float
    pd_distribution: List[PDDistributionBucket]
    bands: Dict[str, float]
    top_5: List[dict]

class StressScenario(BaseModel):
    RevolvingUtilizationOfUnsecuredLines: Optional[float] = None
    age: Optional[int] = None
    NumberOfTime30_59DaysPastDueNotWorse: Optional[int] = None
    DebtRatio: Optional[float] = None
    MonthlyIncome: Optional[float] = None
    NumberOfOpenCreditLinesAndLoans: Optional[int] = None
    NumberOfTimes90DaysLate: Optional[int] = None
    NumberRealEstateLoansOrLines: Optional[int] = None
    NumberOfTime60_89DaysPastDueNotWorse: Optional[int] = None
    NumberOfDependents: Optional[int] = None

class CreditRiskWorsens(BaseModel):
    clientes: List[CreditRiskRecord]
    cenarios: StressScenario

class CreditRiskWorsensResponse(BaseModel):
    pd_mean_base: float
    pd_mean_stress: float
    delta: float
    high_risk_before: float
    high_risk_after: float
    approval_rate_base: float
    approval_rate_stress: float