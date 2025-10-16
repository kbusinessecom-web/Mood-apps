# app.py: FastAPI stub pour recommandations nutritionnelles (rule-based)
from fastapi import FastAPI
from pydantic import BaseModel
from typing import List, Dict, Any

app = FastAPI(title="Nutrition & Humeur ML Stub", version="0.1.0")

class RecommendInput(BaseModel):
    userProfile: Dict[str, Any]
    questionnaire: Dict[str, Any]
    moodHistory: List[Dict[str, Any]]

@app.post("/recommend")
async def recommend(body: RecommendInput):
    phq9 = int(body.questionnaire.get("phq9", 0))
    who5 = int(body.questionnaire.get("who5", 0))
    addl = body.questionnaire

    meals = [
        {"name": "Petit-déj équilibré", "items": ["yaourt grec", "flocons d'avoine", "fruits rouges"]},
        {"name": "Déjeuner méditerranéen", "items": ["saumon", "quinoa", "salade verte", "huile d'olive"]},
        {"name": "Dîner léger", "items": ["omelette", "légumes", "fromage blanc"]},
    ]

    supplements = []
    reasoning = []

    if who5 < 40:
        supplements.append({"name": "Oméga-3", "dosage": "1 g/j", "evidence_level": "moderate", "informative": True})
        reasoning.append("WHO-5 < 40 → Oméga-3 pour support bien-être")
    if addl.get("sleep") == "poor":
        supplements.append({"name": "Magnésium", "dosage": "200-400 mg le soir", "evidence_level": "moderate", "informative": True})
        reasoning.append("Sommeil pauvre → Magnésium")
    if phq9 >= 20:
        reasoning.append("PHQ-9 critique: afficher alerte, pas de conseil médical")

    return {
        "nutritionPlan": {"meals": meals, "supplements": supplements},
        "reasoning": reasoning,
    }
