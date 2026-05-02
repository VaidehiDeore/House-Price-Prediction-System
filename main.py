import os

print("Running House Price Prediction Project...")

os.system("python src/generate_dataset.py")
os.system("python src/train_model.py")
os.system("python src/predict.py")

print("Project executed successfully!")