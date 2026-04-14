import pandas as pd
from app.services.model_light import train_lgb
from app.services.model_logistic import train_logistic

df = pd.read_csv("data/cs-training.csv")

train_logistic(df)
train_lgb(df)
print("Modelos salvos com sucesso!")