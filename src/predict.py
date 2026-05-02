import joblib
import pandas as pd

model = joblib.load("models/house_price_model.pkl")

sample_house = pd.DataFrame([{
    "area_sqft": 1200,
    "bedrooms": 3,
    "bathrooms": 2,
    "property_age": 5,
    "parking": 1,
    "location": "Urban",
    "furnishing": "Semi-Furnished",
    "total_rooms": 5
}])

prediction = model.predict(sample_house)[0]

print("Predicted House Price:")
print(f"₹{prediction:,.2f}")