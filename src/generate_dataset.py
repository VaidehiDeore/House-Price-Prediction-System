import os
import numpy as np
import pandas as pd

os.makedirs("data", exist_ok=True)

np.random.seed(42)

n = 1500

locations = ["Urban", "Suburban", "Rural", "Premium"]
furnishing = ["Unfurnished", "Semi-Furnished", "Furnished"]

data = {
    "area_sqft": np.random.randint(500, 3500, n),
    "bedrooms": np.random.randint(1, 6, n),
    "bathrooms": np.random.randint(1, 5, n),
    "property_age": np.random.randint(0, 35, n),
    "parking": np.random.choice([0, 1], n),
    "location": np.random.choice(locations, n),
    "furnishing": np.random.choice(furnishing, n),
}

df = pd.DataFrame(data)

location_multiplier = {
    "Rural": 3500,
    "Suburban": 5500,
    "Urban": 7500,
    "Premium": 11000
}

furnishing_bonus = {
    "Unfurnished": 0,
    "Semi-Furnished": 300000,
    "Furnished": 700000
}

prices = []

for _, row in df.iterrows():
    base_price = row["area_sqft"] * location_multiplier[row["location"]]
    bedroom_bonus = row["bedrooms"] * 250000
    bathroom_bonus = row["bathrooms"] * 180000
    parking_bonus = row["parking"] * 400000
    furnish_bonus = furnishing_bonus[row["furnishing"]]
    age_penalty = row["property_age"] * 60000
    noise = np.random.randint(-400000, 400000)

    price = base_price + bedroom_bonus + bathroom_bonus + parking_bonus + furnish_bonus - age_penalty + noise
    price = max(price, 800000)

    prices.append(price)

df["price"] = prices

df.to_csv("data/housing_data.csv", index=False)

print("Dataset created successfully!")
print(df.head())
print("Shape:", df.shape)