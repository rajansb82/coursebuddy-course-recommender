import pytest
from app import create_app
from recommender import Recommender


@pytest.fixture(scope="module")
def client():
    return create_app(Recommender.build()).test_client()


def test_health(client):
    assert client.get("/api/health").get_json()["status"] == "ok"


def test_goals_and_levels(client):
    assert "Web Development" in client.get("/api/goals").get_json()["goals"]
    assert client.get("/api/levels").get_json()["levels"] == ["Beginner", "Intermediate", "Advanced"]


def test_recommend_post(client):
    r = client.post("/api/recommend", json={"goal": "DevOps Engineer", "level": "Beginner"})
    data = r.get_json()
    assert r.status_code == 200 and data["count"] == 6
    assert data["courses"][0]["career_goal"] == "DevOps Engineer"


def test_recommend_get(client):
    r = client.get("/api/recommend?goal=Data Analyst&level=intermediate")
    assert r.status_code == 200 and r.get_json()["level"] == "Intermediate"


def test_validation(client):
    assert client.post("/api/recommend", json={"goal": "x"}).status_code == 400
    assert client.post("/api/recommend", json={"goal": "x", "level": "Expert"}).status_code == 400


def test_no_duplicate_titles(client):
    titles = [c["title"] for c in client.post("/api/recommend",
              json={"goal": "Web Development", "level": "Beginner", "top_n": 20}).get_json()["courses"]]
    assert len(titles) == len(set(titles))


def test_frontend_served(client):
    assert client.get("/").status_code == 200
