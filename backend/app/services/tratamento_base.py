import pandas as pd

df = pd.read_csv("backend/data/cs-training.csv")

# Missing handling
df["income_missing_flag"] = df["MonthlyIncome"].isna().astype(int)
df["MonthlyIncome"] = df["MonthlyIncome"].fillna(df["MonthlyIncome"].median())
df["NumberOfDependents"] = df["NumberOfDependents"].fillna(0)

# Outliers / clipping
df["DebtRatio"] = df["DebtRatio"].clip(0, df["DebtRatio"].quantile(0.99))
df["RevolvingUtilizationOfUnsecuredLines"] = df["RevolvingUtilizationOfUnsecuredLines"].clip(0, 1)

for c in [
    "NumberOfTime30-59DaysPastDueNotWorse",
    "NumberOfTime60-89DaysPastDueNotWorse",
    "NumberOfTimes90DaysLate",
]:
    df[c] = df[c].clip(0, df[c].quantile(0.99))

# Threshold after income ready
p20 = df["MonthlyIncome"].quantile(0.20)

# Features
df["income_per_dependent"] = df["MonthlyIncome"] / (df["NumberOfDependents"] + 1)
df["income_per_dependent"] = df["income_per_dependent"].clip(
    0, df["income_per_dependent"].quantile(0.99)
)

df["income_stability_flag"] = (df["MonthlyIncome"] < p20).astype(int)
df["high_debt_flag"] = (df["DebtRatio"] > 0.5).astype(int)

df["total_delinquency"] = (
    df["NumberOfTime30-59DaysPastDueNotWorse"]
    + df["NumberOfTime60-89DaysPastDueNotWorse"]
    + df["NumberOfTimes90DaysLate"]
)

df["severe_delinquency_flag"] = (df["NumberOfTimes90DaysLate"] > 0).astype(int)

df["delinquency_intensity"] = (
    1 * df["NumberOfTime30-59DaysPastDueNotWorse"]
    + 2 * df["NumberOfTime60-89DaysPastDueNotWorse"]
    + 3 * df["NumberOfTimes90DaysLate"]
)

df["total_credit_lines"] = (
    df["NumberOfOpenCreditLinesAndLoans"] + df["NumberRealEstateLoansOrLines"]
)

print(df.head())