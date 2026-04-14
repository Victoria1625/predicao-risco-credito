import pandas as pd

class FeatureEngineer:
    def __init__(self):
        self.p20 = None
        self.income_median = None
        self.deb_p99 = None
        self.delinquency_p99 = {}
        self.income_per_dependent_p99 = None
    def fit(self, df: pd.DataFrame):
        d = df.copy()
        self.income_median = d["MonthlyIncome"].median()
        d["MonthlyIncome"] = d["MonthlyIncome"].fillna( self.income_median )
        self.p20 = d["MonthlyIncome"].quantile(0.20)
        self.deb_p99 = d["DebtRatio"].quantile(0.99)
        for c in [
            "NumberOfTime30-59DaysPastDueNotWorse",
            "NumberOfTime60-89DaysPastDueNotWorse",
            "NumberOfTimes90DaysLate",
        ]:
            self.delinquency_p99[c] = d[c].quantile(0.99)
        d["NumberOfDependents"] = d["NumberOfDependents"].fillna(0)
        d["income_per_dependent"] = d["MonthlyIncome"] / (d["NumberOfDependents"] + 1)
        self.income_per_dependent_p99 = d["income_per_dependent"].quantile(0.99)
        return self
     
    def transform(self, df: pd.DataFrame):
        if (self.income_median is None 
            or self.p20 is None
            or self.deb_p99 is None
            or self.income_per_dependent_p99 is None
            or not self.delinquency_p99
            ):
            raise ValueError("Você precisa rodar fit() antes de transform().")
        out = df.copy()
        out["income_missing_flag"] = out["MonthlyIncome"].isna().astype(int)
        out["MonthlyIncome"] = out["MonthlyIncome"].fillna(self.income_median)
        out["NumberOfDependents"] = out["NumberOfDependents"].fillna(0)

        # Outliers / clipping
        out["DebtRatio"] = out["DebtRatio"].clip(0, self.deb_p99)
        out["RevolvingUtilizationOfUnsecuredLines"] = out["RevolvingUtilizationOfUnsecuredLines"].clip(0, 1)

        for c in [
            "NumberOfTime30-59DaysPastDueNotWorse",
            "NumberOfTime60-89DaysPastDueNotWorse",
            "NumberOfTimes90DaysLate",
        ]:
            out[c] = out[c].clip(0, self.delinquency_p99[c])

        # Features
        out["income_per_dependent"] = out["MonthlyIncome"] / (out["NumberOfDependents"] + 1)
        out["income_per_dependent"] = out["income_per_dependent"].clip(
            0, self.income_per_dependent_p99
        )

        out["income_stability_flag"] = (out["MonthlyIncome"] < self.p20).astype(int)
        out["high_debt_flag"] = (out["DebtRatio"] > 0.5).astype(int)

        out["total_delinquency"] = (
            out["NumberOfTime30-59DaysPastDueNotWorse"]
            + out["NumberOfTime60-89DaysPastDueNotWorse"]
            + out["NumberOfTimes90DaysLate"]
        )

        out["severe_delinquency_flag"] = (out["NumberOfTimes90DaysLate"] > 0).astype(int)

        out["delinquency_intensity"] = (
            1 * out["NumberOfTime30-59DaysPastDueNotWorse"]
            + 2 * out["NumberOfTime60-89DaysPastDueNotWorse"]
            + 3 * out["NumberOfTimes90DaysLate"]
        )

        out["total_credit_lines"] = (
            out["NumberOfOpenCreditLinesAndLoans"] + out["NumberRealEstateLoansOrLines"]
        )
        return out
    def fit_transform(self, df: pd.DataFrame) -> pd.DataFrame:
        return self.fit(df).transform(df)
