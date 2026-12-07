"""
CourseBuddy recommendation engine.

Pipeline
--------
1. Load the course dataset (data/courses.csv).
2. Build a TF-IDF matrix over each course's searchable text
   (title + skill + career goal + description).
3. For a (goal, level) request, vectorise the query and rank courses by
   cosine similarity, then apply boosts:
      * exact career_goal match   -> strong boost
      * same difficulty level     -> medium boost
      * level proximity           -> small boost (Intermediate is near Advanced)
4. De-duplicate by title and return the top N.
"""
from __future__ import annotations

import os
import pickle
from dataclasses import dataclass
from pathlib import Path

import numpy as np
import pandas as pd
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity

BASE_DIR = Path(__file__).resolve().parent
DATA_PATH = BASE_DIR / "data" / "courses.csv"
MODEL_PATH = BASE_DIR / "course_recommendation_model.pkl"

LEVELS = ["Beginner", "Intermediate", "Advanced"]

# Broad goals shown in the UI that are not literal career_goal values in the
# dataset. Each is expanded with related keywords so TF-IDF can match them.
GOAL_KEYWORDS = {
    "Web Development": "web developer html css javascript react frontend backend",
    "Artificial Intelligence": "ai engineer machine learning deep learning neural network python",
    "Machine Learning": "machine learning data scientist python statistics deep learning model",
    "Cybersecurity": "cybersecurity analyst security network ethical hacking cryptography",
    "Data Science": "data scientist data analyst python statistics machine learning sql",
    "Java Development": "java backend developer spring object oriented programming",
}

BOOST_GOAL_MATCH = 1.0
BOOST_LEVEL_MATCH = 0.5
BOOST_LEVEL_NEAR = 0.1


@dataclass
class Recommender:
    df: pd.DataFrame
    vectorizer: TfidfVectorizer
    matrix: object  # scipy sparse matrix

    # ------------------------------------------------------------------ build
    @classmethod
    def build(cls, csv_path: Path = DATA_PATH) -> "Recommender":
        df = pd.read_csv(csv_path).fillna("")
        df["search_text"] = (
            df["title"] + " " + df["skill"] + " " + df["career_goal"] + " "
            + df["career_goal"] + " " + df["description"]
        ).str.lower()
        # char n-grams let "development" match "developer", "analytics" match "analyst"
        vectorizer = TfidfVectorizer(analyzer="char_wb", ngram_range=(3, 5), sublinear_tf=True)
        matrix = vectorizer.fit_transform(df["search_text"])
        return cls(df=df, vectorizer=vectorizer, matrix=matrix)

    # ------------------------------------------------------------ persistence
    def save(self, path: Path = MODEL_PATH) -> None:
        with open(path, "wb") as f:
            pickle.dump({"df": self.df, "vectorizer": self.vectorizer, "matrix": self.matrix}, f)

    @classmethod
    def load(cls, path: Path = MODEL_PATH) -> "Recommender":
        if os.path.exists(path):
            with open(path, "rb") as f:
                blob = pickle.load(f)
            return cls(**blob)
        # No saved model yet: build on the fly.
        return cls.build()

    # ---------------------------------------------------------------- queries
    @property
    def goals(self) -> list[str]:
        literal = sorted(self.df["career_goal"].unique())
        return list(GOAL_KEYWORDS.keys()) + literal

    @property
    def levels(self) -> list[str]:
        return LEVELS

    def recommend(self, goal: str, level: str, top_n: int = 6) -> list[dict]:
        goal = goal.strip()
        level = level.strip().title()
        if level not in LEVELS:
            raise ValueError(f"level must be one of {LEVELS}")
        if not goal:
            raise ValueError("goal is required")

        query = f"{goal} {GOAL_KEYWORDS.get(goal, '')}".lower()
        sims = cosine_similarity(self.vectorizer.transform([query]), self.matrix).ravel()

        scores = sims.copy()
        goal_match = self.df["career_goal"].str.lower() == goal.lower()
        scores += goal_match.to_numpy() * BOOST_GOAL_MATCH

        course_levels = self.df["level"]
        scores += (course_levels == level).to_numpy() * BOOST_LEVEL_MATCH
        li = LEVELS.index(level)
        near = course_levels.map(lambda l: abs(LEVELS.index(l) - li) == 1 if l in LEVELS else False)
        scores += near.to_numpy() * BOOST_LEVEL_NEAR

        out, seen_titles = [], set()
        for idx in np.argsort(-scores):
            row = self.df.iloc[idx]
            key = row["title"].lower()
            if key in seen_titles:
                continue
            seen_titles.add(key)
            out.append({
                "title": row["title"],
                "description": row["description"],
                "level": row["level"],
                "skill": row["skill"],
                "career_goal": row["career_goal"],
                "duration": row["duration"],
                "rating": str(row["rating"]),
                "score": round(float(scores[idx]), 4),
            })
            if len(out) == top_n:
                break
        return out
