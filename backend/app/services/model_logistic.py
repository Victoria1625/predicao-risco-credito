import joblib
import pandas as pd
from sklearn.model_selection import train_test_split
from app.services.features import FeatureEngineer
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import roc_auc_score
from sklearn.preprocessing import StandardScaler

def train_logistic(df):

    X = df.drop(columns=['SeriousDlqin2yrs'])
    y = df['SeriousDlqin2yrs']

    fe = FeatureEngineer()
    scaler = StandardScaler()
    X_train_raw, X_val_raw, y_train, y_val = train_test_split(X, y, stratify=y, test_size=0.2, random_state=42)
    fe.fit(X_train_raw)
    X_train = fe.transform(X_train_raw)
    X_val = fe.transform(X_val_raw)
    scaler.fit(X_train)
    X_train = scaler.transform(X_train)
    X_val = scaler.transform(X_val)

    model = LogisticRegression(class_weight="balanced", max_iter=1000, random_state=42)
    model.fit(X_train, y_train)

    # y_pred = model.predict(X_val)
    # print(roc_auc_score(y_val, model.predict_proba(X_val)[:,1]))
    joblib.dump(model, "app/models/model_logistic.pkl")
    joblib.dump(fe, "app/models/fe_logistic.pkl")
    joblib.dump(scaler, "app/models/scaler_logistic.pkl")
    print("Modelo Logistic salvo com sucesso!")