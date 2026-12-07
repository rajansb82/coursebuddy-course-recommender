"""Build and save the TF-IDF model: python train_model.py"""
from recommender import Recommender, MODEL_PATH

if __name__ == "__main__":
    rec = Recommender.build()
    rec.save()
    print(f"Trained on {len(rec.df)} courses -> {MODEL_PATH.name}")
