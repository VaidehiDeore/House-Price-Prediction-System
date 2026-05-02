import os
import json
import joblib
import numpy as np
import pandas as pd
import matplotlib.pyplot as plt
import seaborn as sns

from sklearn.model_selection import train_test_split
from sklearn.compose import ColumnTransformer
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import OneHotEncoder, StandardScaler
from sklearn.metrics import mean_absolute_error, mean_squared_error, r2_score
from sklearn.linear_model import LinearRegression
from sklearn.ensemble import RandomForestRegressor

os.makedirs("models", exist_ok=True)
os.makedirs("outputs", exist_ok=True)
os.makedirs("images", exist_ok=True)

df = pd.read_csv("data/housing_data.csv")

print("Dataset loaded successfully!")
print(df.head())

# -----------------------------
# EDA Graph 1: Price Distribution
# -----------------------------
plt.figure(figsize=(8, 5))
sns.histplot(df["price"], kde=True)
plt.title("House Price Distribution")
plt.xlabel("Price")
plt.ylabel("Count")
plt.tight_layout()
plt.savefig("images/price_distribution.png")
plt.close()

# -----------------------------
# EDA Graph 2: Area vs Price
# -----------------------------
plt.figure(figsize=(8, 5))
sns.scatterplot(data=df, x="area_sqft", y="price", hue="location")
plt.title("Area vs House Price")
plt.xlabel("Area in Sq.Ft")
plt.ylabel("Price")
plt.tight_layout()
plt.savefig("images/area_vs_price.png")
plt.close()

# -----------------------------
# EDA Graph 3: Correlation Heatmap
# -----------------------------
numeric_df = df.select_dtypes(include=["int64", "float64"])
plt.figure(figsize=(8, 5))
sns.heatmap(numeric_df.corr(), annot=True, cmap="coolwarm")
plt.title("Correlation Heatmap")
plt.tight_layout()
plt.savefig("images/correlation_heatmap.png")
plt.close()

# -----------------------------
# Feature Engineering
# -----------------------------
df["total_rooms"] = df["bedrooms"] + df["bathrooms"]
df["price_per_sqft"] = df["price"] / df["area_sqft"]

# Save cleaned data
df.to_csv("outputs/cleaned_housing_data.csv", index=False)

X = df.drop(columns=["price", "price_per_sqft"])
y = df["price"]

numeric_features = ["area_sqft", "bedrooms", "bathrooms", "property_age", "parking", "total_rooms"]
categorical_features = ["location", "furnishing"]

preprocessor = ColumnTransformer(
    transformers=[
        ("num", StandardScaler(), numeric_features),
        ("cat", OneHotEncoder(handle_unknown="ignore"), categorical_features),
    ]
)

models = {
    "Linear Regression": LinearRegression(),
    "Random Forest Regressor": RandomForestRegressor(
        n_estimators=200,
        random_state=42,
        max_depth=12
    )
}

X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42
)

results = {}
best_model = None
best_score = -999
best_model_name = ""

for name, model in models.items():
    pipeline = Pipeline(
        steps=[
            ("preprocessor", preprocessor),
            ("model", model)
        ]
    )

    pipeline.fit(X_train, y_train)
    predictions = pipeline.predict(X_test)

    mae = mean_absolute_error(y_test, predictions)
    rmse = np.sqrt(mean_squared_error(y_test, predictions))
    r2 = r2_score(y_test, predictions)

    results[name] = {
        "MAE": round(mae, 2),
        "RMSE": round(rmse, 2),
        "R2 Score": round(r2, 4)
    }

    if r2 > best_score:
        best_score = r2
        best_model = pipeline
        best_model_name = name

    print(f"\n{name}")
    print("MAE:", round(mae, 2))
    print("RMSE:", round(rmse, 2))
    print("R2 Score:", round(r2, 4))

# Save best model
joblib.dump(best_model, "models/house_price_model.pkl")

# Save model results
with open("outputs/model_results.json", "w") as f:
    json.dump(results, f, indent=4)

# Model comparison graph
result_df = pd.DataFrame(results).T

plt.figure(figsize=(8, 5))
sns.barplot(x=result_df.index, y=result_df["R2 Score"])
plt.title("Model Comparison using R2 Score")
plt.ylabel("R2 Score")
plt.xlabel("Model")
plt.tight_layout()
plt.savefig("images/model_comparison.png")
plt.close()

# Feature importance for Random Forest
if best_model_name == "Random Forest Regressor":
    model_step = best_model.named_steps["model"]
    feature_names = best_model.named_steps["preprocessor"].get_feature_names_out()

    importance_df = pd.DataFrame({
        "Feature": feature_names,
        "Importance": model_step.feature_importances_
    }).sort_values(by="Importance", ascending=False).head(10)

    plt.figure(figsize=(9, 5))
    sns.barplot(data=importance_df, x="Importance", y="Feature")
    plt.title("Top Feature Impacts on House Price")
    plt.tight_layout()
    plt.savefig("images/feature_importance.png")
    plt.close()

print("\nBest Model:", best_model_name)
print("Best model saved at models/house_price_model.pkl")
print("Graphs saved inside images/ folder")