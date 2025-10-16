"""
ML Service - Nutrition & Humeur
Rule-based recommendation engine for personalized nutrition plans
Future: Replace with ML models (collaborative filtering, deep learning)
"""

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Dict, Optional, Any
from datetime import datetime

app = FastAPI(
    title="Nutrition & Humeur ML Service",
    description="Rule-based recommendation engine for personalized nutrition and supplement recommendations",
    version="1.0.0"
)

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Request/Response Models
class UserProfile(BaseModel):
    age: Optional[int] = None
    gender: Optional[str] = None
    goals: List[str] = []
    dietaryPreferences: List[str] = []
    allergies: List[str] = []

class Questionnaire(BaseModel):
    phq9Score: int
    who5Score: int
    energy: Optional[int] = None
    stress: Optional[int] = None
    sleepHours: Optional[int] = None
    exerciseFrequency: Optional[str] = None

class MoodHistoryEntry(BaseModel):
    date: str
    phq9Score: Optional[int] = None
    who5Score: Optional[int] = None
    energy: Optional[int] = None
    stress: Optional[int] = None

class RecommendationRequest(BaseModel):
    userProfile: UserProfile
    questionnaire: Questionnaire
    moodHistory: List[MoodHistoryEntry] = []

class Meal(BaseModel):
    name: str
    type: str
    ingredients: List[str]
    nutrition: Dict[str, float]
    instructions: Optional[str] = None

class SupplementRecommendation(BaseModel):
    supplementId: str
    name: str
    dosage: str
    timing: str
    reason: str
    evidenceLevel: str

class RecommendationResponse(BaseModel):
    meals: List[Meal]
    supplements: List[SupplementRecommendation]
    reasoning: List[str]

# Rule-Based Recommendation Engine
class NutritionRecommender:
    """
    Rule-based recommendation engine
    TODO: Replace with ML models (TensorFlow/PyTorch) trained on user data
    """
    
    @staticmethod
    def generate_recommendations(
        user_profile: UserProfile,
        questionnaire: Questionnaire,
        mood_history: List[MoodHistoryEntry]
    ) -> RecommendationResponse:
        
        meals = []
        supplements = []
        reasoning = []
        
        # Analyze mental health scores
        phq9 = questionnaire.phq9Score
        who5 = questionnaire.who5Score
        energy = questionnaire.energy or 5
        stress = questionnaire.stress or 5
        
        # Rule 1: Depression indicators (PHQ-9)
        if phq9 >= 15:
            reasoning.append("Score PHQ-9 élevé - Focus sur aliments anti-inflammatoires et oméga-3")
            meals.append(Meal(
                name="Saumon grillé aux légumes verts",
                type="lunch",
                ingredients=["Saumon sauvage", "Épinards", "Brocoli", "Huile d'olive", "Citron"],
                nutrition={"calories": 450, "protein": 35, "carbs": 20, "fat": 25},
                instructions="Griller le saumon 6-8 min, servir avec légumes vapeur"
            ))
            
            supplements.append(SupplementRecommendation(
                supplementId="omega3-1000",
                name="Oméga-3 EPA/DHA",
                dosage="1000mg par jour",
                timing="Pendant le repas principal",
                reason="Études montrent réduction symptômes dépressifs avec supplémentation oméga-3",
                evidenceLevel="high"
            ))
        
        elif phq9 >= 10:
            reasoning.append("Score PHQ-9 modéré - Alimentation équilibrée avec focus sur tryptophane")
            meals.append(Meal(
                name="Bowl Buddha protéiné",
                type="lunch",
                ingredients=["Quinoa", "Pois chiches", "Avocat", "Graines de courge", "Légumes colorés"],
                nutrition={"calories": 420, "protein": 18, "carbs": 48, "fat": 18},
                instructions="Assembler les ingrédients, assaisonner avec tahini et citron"
            ))
        
        # Rule 2: Low well-being (WHO-5)
        if who5 < 50:
            reasoning.append("Score WHO-5 faible - Recommandation vitamines B et magnésium")
            
            supplements.append(SupplementRecommendation(
                supplementId="vitb-complex",
                name="Complexe Vitamine B",
                dosage="1 comprimé/jour",
                timing="Le matin au petit-déjeuner",
                reason="Vitamines B essentielles pour fonction neurologique et production énergie",
                evidenceLevel="moderate"
            ))
            
            supplements.append(SupplementRecommendation(
                supplementId="magnesium-400",
                name="Magnésium",
                dosage="400mg par jour",
                timing="Le soir",
                reason="Magnésium aide à la relaxation et amélioration qualité sommeil",
                evidenceLevel="moderate"
            ))
        
        # Rule 3: Low energy
        if energy < 5:
            reasoning.append("Niveau d'énergie bas - Focus sur fer, vitamine D et aliments énergisants")
            
            meals.append(Meal(
                name="Petit-déjeuner énergisant",
                type="breakfast",
                ingredients=["Flocons d'avoine", "Banane", "Amandes", "Miel", "Cannelle", "Baies"],
                nutrition={"calories": 380, "protein": 12, "carbs": 52, "fat": 16},
                instructions="Cuire l'avoine, ajouter fruits et noix"
            ))
            
            supplements.append(SupplementRecommendation(
                supplementId="vitamin-d3",
                name="Vitamine D3",
                dosage="2000 UI par jour",
                timing="Le matin avec repas gras",
                reason="Carence en vitamine D associée à fatigue et baisse d'humeur",
                evidenceLevel="high"
            ))
        
        # Rule 4: High stress
        if stress >= 7:
            reasoning.append("Niveau de stress élevé - Recommandation adaptogènes et aliments calmants")
            
            meals.append(Meal(
                name="Infusion relaxante + collation",
                type="snack",
                ingredients=["Camomille", "Noix", "Chocolat noir 85%", "Banane"],
                nutrition={"calories": 220, "protein": 6, "carbs": 28, "fat": 12},
                instructions="Infuser camomille 5min, accompagner de noix et chocolat"
            ))
            
            supplements.append(SupplementRecommendation(
                supplementId="ashwagandha-300",
                name="Ashwagandha",
                dosage="300mg 2x/jour",
                timing="Matin et soir",
                reason="Adaptogène reconnu pour réduction du stress et cortisol (INFORMATIONNEL)",
                evidenceLevel="moderate"
            ))
        
        # Rule 5: Vegetarian preference
        if "vegetarian" in user_profile.dietaryPreferences or "vegan" in user_profile.dietaryPreferences:
            reasoning.append("Profil végétarien - Attention protéines, B12, fer végétal")
            
            meals.append(Meal(
                name="Curry de lentilles aux épinards",
                type="dinner",
                ingredients=["Lentilles corail", "Épinards", "Tomates", "Lait de coco", "Épices curry", "Riz basmati"],
                nutrition={"calories": 480, "protein": 22, "carbs": 68, "fat": 14},
                instructions="Cuire lentilles avec épices, ajouter épinards et lait de coco"
            ))
            
            supplements.append(SupplementRecommendation(
                supplementId="vitamin-b12",
                name="Vitamine B12 (Méthylcobalamine)",
                dosage="1000mcg par jour",
                timing="Le matin",
                reason="Essentiel pour végétariens - prévention carence B12",
                evidenceLevel="high"
            ))
        
        # Rule 6: Sleep issues
        if questionnaire.sleepHours and questionnaire.sleepHours < 6:
            reasoning.append("Sommeil insuffisant - Recommandation mélatonine et glycine")
            
            supplements.append(SupplementRecommendation(
                supplementId="melatonin-3mg",
                name="Mélatonine",
                dosage="3mg",
                timing="30min avant coucher",
                reason="Amélioration de l'endormissement (usage court terme recommandé)",
                evidenceLevel="moderate"
            ))
        
        # Default balanced meals if none added
        if not meals:
            reasoning.append("Plan équilibré de base - Alimentation anti-inflammatoire méditerranéenne")
            
            meals.extend([
                Meal(
                    name="Petit-déjeuner équilibré",
                    type="breakfast",
                    ingredients=["Yaourt grec", "Granola maison", "Fruits rouges", "Graines de chia"],
                    nutrition={"calories": 350, "protein": 18, "carbs": 45, "fat": 12}
                ),
                Meal(
                    name="Salade méditerranéenne",
                    type="lunch",
                    ingredients=["Poulet grillé", "Légumes variés", "Feta", "Olives", "Huile d'olive"],
                    nutrition={"calories": 420, "protein": 32, "carbs": 22, "fat": 24}
                ),
                Meal(
                    name="Dîner léger",
                    type="dinner",
                    ingredients=["Poisson blanc", "Légumes rôtis", "Quinoa"],
                    nutrition={"calories": 380, "protein": 28, "carbs": 38, "fat": 14}
                )
            ])
        
        # Add disclaimer to reasoning
        reasoning.insert(0, "⚠️ INFORMATIONS À TITRE INDICATIF UNIQUEMENT - Ne remplace pas un avis médical professionnel")
        
        return RecommendationResponse(
            meals=meals,
            supplements=supplements,
            reasoning=reasoning
        )

@app.get("/")
async def root():
    return {
        "service": "Nutrition & Humeur ML Service",
        "status": "operational",
        "version": "1.0.0",
        "engine": "rule-based (TODO: ML models)"
    }

@app.post("/recommend", response_model=RecommendationResponse)
async def generate_recommendations(request: RecommendationRequest):
    """
    Generate personalized nutrition and supplement recommendations
    Based on rule-based engine (future: ML models)
    """
    try:
        recommendations = NutritionRecommender.generate_recommendations(
            request.userProfile,
            request.questionnaire,
            request.moodHistory
        )
        return recommendations
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Recommendation error: {str(e)}")

@app.get("/health")
async def health_check():
    return {
        "status": "healthy",
        "timestamp": datetime.now().isoformat()
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
