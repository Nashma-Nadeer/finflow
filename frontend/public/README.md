# 💸 finflow

A personal finance tracker with beautiful charts and real-time analytics.

Built with: React 18 + FastAPI + SQLAlchemy + Recharts

## ✨ Features
- 💰 Track income and expenses
- 📊 Beautiful pie and bar charts
- 🏦 Real-time balance calculation
- 📋 Transaction history with filtering
- 🎯 Category-based expense breakdown
- 📱 Responsive dark UI

## 🚀 Quick Start

### Backend
cd backend
python -m venv venv
venv\Scripts\activate
pip install fastapi uvicorn sqlalchemy python-dotenv
python main.py

API runs on: http://localhost:8000
API docs: http://localhost:8000/docs

### Frontend
cd frontend
npm install
npm start

App runs on: http://localhost:3000

## 🔌 API Endpoints
- POST /transactions — Add transaction
- GET /transactions — Get all transactions
- DELETE /transactions/{id} — Delete transaction
- GET /summary — Get financial summary with charts data

## 🛠️ Tech Stack
- Frontend: React 18, Recharts, Axios, CSS3
- Backend: FastAPI, SQLAlchemy, Pydantic
- Database: SQLite (dev) / PostgreSQL (prod)
- Charts: Recharts (Pie, Bar)

## 📄 License
MIT License