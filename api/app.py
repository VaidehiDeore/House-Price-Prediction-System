import joblib
import pandas as pd
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

model = joblib.load("models/house_price_model.pkl")

app = FastAPI(
    title="House Price Prediction API",
    description="Regression-based API for predicting house sale prices",
    version="1.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class HouseInput(BaseModel):
    area_sqft: float
    bedrooms: int
    bathrooms: int
    property_age: int
    parking: int
    location: str
    furnishing: str

@app.get("/")
def home():
    return {"message": "House Price Prediction API is running"}

@app.post("/predict")
def predict_price(data: HouseInput):
    total_rooms = data.bedrooms + data.bathrooms

    input_df = pd.DataFrame([{
        "area_sqft": data.area_sqft,
        "bedrooms": data.bedrooms,
        "bathrooms": data.bathrooms,
        "property_age": data.property_age,
        "parking": data.parking,
        "location": data.location,
        "furnishing": data.furnishing,
        "total_rooms": total_rooms
    }])

    prediction = model.predict(input_df)[0]

    return {
        "predicted_price": round(float(prediction), 2),
        "formatted_price": f"₹{prediction:,.2f}",
        "top_factors": [
            "Area",
            "Location",
            "Bedrooms",
            "Bathrooms",
            "Furnishing",
            "Property Age"
        ]
    }