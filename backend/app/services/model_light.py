import pandas as pd
from sklearn.model_selection import train_test_split
from app.services.features import FeatureEngineer
from lightgbm import LGBMClassifier
from sklearn.metrics import roc_auc_score
import joblib
def train_lgb(df):
    # df = pd.read_csv("backend/data/cs-training.csv")

    X = df.drop(columns=['SeriousDlqin2yrs'])
    y = df['SeriousDlqin2yrs']

    fe = FeatureEngineer()

    X_train_raw, X_val_raw, y_train, y_val = train_test_split(X, y, stratify=y, test_size=0.2, random_state=42)
    fe.fit(X_train_raw)
    X_train = fe.transform(X_train_raw)
    X_val = fe.transform(X_val_raw)
    X_train.columns = X_train.columns.str.replace(r"[^A-Za-z0-9_]+", "_", regex=True)
    X_val.columns   = X_val.columns.str.replace(r"[^A-Za-z0-9_]+", "_", regex=True)
    pos = (y_train == 1).sum()
    neg = (y_train == 0).sum()
    spw = neg / pos
    model = LGBMClassifier(
        scale_pos_weight=spw, 
        n_estimators=2000, 
        learning_rate=0.05,
        num_leaves=31,
        min_child_samples=50,
        subsample=0.8,
        colsample_bytree=0.8,
        reg_lambda=1.0,
        random_state=42)
    model.fit(X_train, y_train)

    # y_pred = model.predict(X_val)
    # print(roc_auc_score(y_val, model.predict_proba(X_val)[:,1]))
    joblib.dump(model, "app/models/model_lgb.pkl")
    joblib.dump(fe, "app/models/fe_lgb.pkl")
    print("Modelo LGB salvo com sucesso!")
    