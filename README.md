# Credit Risk Predictor

Projeto full stack de **predição de risco de crédito**, com foco em transformar um modelo de machine learning em uma solução analítica utilizável.

A ideia aqui não foi só treinar um modelo para prever inadimplência, mas construir uma aplicação que permita analisar risco em diferentes níveis:
- **individual**, para apoiar decisões de crédito cliente a cliente
- **agregado**, para entender o comportamento de uma carteira
- **simulado**, para observar o impacto de cenários de estresse

---

## Sobre o projeto

Em contextos de crédito, prever inadimplência com qualidade ajuda a equilibrar duas coisas que quase sempre entram em conflito: **aprovar mais** e **controlar melhor o risco**.

Pensando nisso, este projeto foi construído para simular uma solução analítica de apoio à decisão, conectando:
- modelo preditivo
- backend para inferência
- frontend para visualização
- regras simples de negócio para transformar score em decisão

No fim, o objetivo é mostrar uma solução de Ciência de Dados aplicada de ponta a ponta.

---

## O problema de negócio

Uma instituição que concede crédito precisa decidir, o tempo todo, quem aprovar, quem revisar manualmente e quem negar.

Se a política for permissiva demais, o risco de inadimplência aumenta.  
Se for conservadora demais, a operação perde volume e oportunidade de receita.

Esse projeto tenta reproduzir esse cenário a partir de três frentes:
1. **avaliar um cliente individualmente**
2. **analisar uma carteira inteira**
3. **simular o efeito de um cenário adverso sobre essa carteira**

---

## O que a aplicação faz

### 1. Simulação individual
Permite informar os dados de um cliente e receber:
- probabilidade de inadimplência (**PD**)
- faixa de risco
- decisão sugerida
- indicadores de risco destacados na interface

### 2. Análise de portfólio
Permite analisar um conjunto de clientes e visualizar:
- PD média da carteira
- taxa de aprovação
- participação de clientes em alto risco
- distribuição das probabilidades
- top 5 clientes com maior risco

### 3. Stress test
Permite aplicar um cenário de deterioração e comparar:
- risco médio antes e depois
- taxa de aprovação antes e depois
- exposição da carteira a clientes de alto risco

---

## Stack utilizada

### Machine Learning
- LightGBM
- Scikit-learn
- Pandas
- Joblib

### Backend
- FastAPI
- Pydantic

### Frontend
- React
- Vite
- Tailwind CSS
- Recharts

---

## Arquitetura da solução

```text
Frontend (React)
   ↓
API (FastAPI)
   ↓
Pipeline de preparação de dados + modelo treinado
   ↓
Respostas para:
- Predict
- Portfolio
- Stress Test

---


## Estrutura do projeto

project-root/
├── backend/
│   ├── app/
│   │   ├── api/
│   │   ├── schemas/
│   │   ├── models/
│   │   └── main.py
│   └── requirements.txt
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── layouts/
│   │   └── services/
│   └── package.json
│
└── README.md
