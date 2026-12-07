<div align="center">

# 🎓 CourseBuddy

**An AI-powered course recommendation web app.**
Pick a career goal and your skill level — get personalised course suggestions instantly.

![Python](https://img.shields.io/badge/Python-3.10%2B-3776AB?logo=python&logoColor=white)
![Flask](https://img.shields.io/badge/Flask-3.x-000000?logo=flask&logoColor=white)
![scikit-learn](https://img.shields.io/badge/scikit--learn-TF--IDF-F7931E?logo=scikitlearn&logoColor=white)
![HTML5](https://img.shields.io/badge/HTML5-CSS3-E34F26?logo=html5&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6-F7DF1E?logo=javascript&logoColor=black)
![License](https://img.shields.io/badge/License-MIT-green)

</div>

---

## ✨ Features

- 🎯 **Goal-based recommendations** – choose from 28 career goals (Web Development, Data Scientist, DevOps Engineer, UI/UX Designer, and more)
- 📊 **Level-aware** – Beginner, Intermediate or Advanced
- 🤖 **ML-powered ranking** – TF-IDF + cosine similarity with exact-match boosts
- ⚡ **REST API** – clean JSON endpoints, CORS enabled
- ▶️ **One-click learning** – each course links to a relevant YouTube tutorial
- 📱 **Responsive UI** – modern, animated interface with no frontend framework needed
- ✅ **Tested** – pytest suite for the API
- 🐳 **Docker ready**

## 🖼️ Screenshots

> Add your screenshots here after running the app, e.g. `docs/home.png` and `docs/results.png`.

```md
![Home](docs/home.png)
![Results](docs/results.png)
```

## 🧰 Tech Stack

| Layer      | Technology |
|------------|------------|
| Frontend   | HTML5, CSS3, Vanilla JavaScript |
| Backend    | Python, Flask, Flask-CORS |
| ML / Data  | scikit-learn (TF-IDF), pandas, NumPy |
| Testing    | pytest |
| Deployment | Gunicorn, Docker |

## 📁 Project Structure

```
coursebuddy/
├── backend/
│   ├── app.py                 # Flask API (also serves the frontend)
│   ├── recommender.py         # TF-IDF recommendation engine
│   ├── train_model.py         # Builds course_recommendation_model.pkl
│   ├── test_api.py            # API tests
│   ├── requirements.txt
│   └── data/
│       └── courses.csv        # Course dataset (110 courses)
├── frontend/
│   ├── index.html
│   ├── css/style.css
│   └── js/
│       ├── app.js             # UI logic + API calls
│       └── config.js          # API base URL
├── Dockerfile
├── .gitignore
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- Python 3.10 or newer
- pip

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/<your-username>/coursebuddy.git
cd coursebuddy/backend

# 2. Create and activate a virtual environment
python -m venv venv
source venv/bin/activate        # Windows: venv\Scripts\activate

# 3. Install dependencies
pip install -r requirements.txt

# 4. (Optional) Pre-build the model – it is built automatically if missing
python train_model.py

# 5. Start the app
python app.py
```

Open **http://localhost:5000** in your browser. Flask serves both the API and the UI.

### Run the tests

```bash
cd backend
python -m pytest -q
```

### Run with Docker

```bash
docker build -t coursebuddy .
docker run -p 5000:5000 coursebuddy
```

## 🔌 API Reference

Base URL: `http://localhost:5000`

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET`  | `/api/health`    | Health check and number of courses loaded |
| `GET`  | `/api/goals`     | List of selectable career goals |
| `GET`  | `/api/levels`    | `Beginner`, `Intermediate`, `Advanced` |
| `POST` | `/api/recommend` | Get recommendations (JSON body) |
| `GET`  | `/api/recommend?goal=...&level=...` | Get recommendations (query string) |

### Example request

```bash
curl -X POST http://localhost:5000/api/recommend \
  -H "Content-Type: application/json" \
  -d '{"goal": "Data Analyst", "level": "Beginner", "top_n": 3}'
```

### Example response

```json
{
  "goal": "Data Analyst",
  "level": "Beginner",
  "count": 3,
  "courses": [
    {
      "title": "SQL Basics",
      "description": "SQL is important for working with databases",
      "level": "Beginner",
      "skill": "SQL",
      "career_goal": "Data Analyst",
      "duration": "4 Weeks",
      "rating": "4.5",
      "score": 2.0235
    }
  ]
}
```

Errors return `400` with `{"error": "message"}`.

## 🧠 How the Recommender Works

1. Each course's **title, skill, career goal and description** are merged into one text field.
2. A **character n-gram TF-IDF** vectoriser converts the text into vectors, so "development" still matches "developer".
3. The user's goal (plus related keywords for broad goals) is vectorised and compared to every course using **cosine similarity**.
4. Score boosts are added:
   - exact career-goal match: **+1.0**
   - same level: **+0.5**
   - adjacent level: **+0.1**
5. Duplicates are removed by title and the **top N** courses are returned.

## ➕ Adding Your Own Courses

1. Add rows to `backend/data/courses.csv`:
   ```csv
   title,description,level,skill,career_goal,duration,rating
   Rust Basics,Learn systems programming with Rust,Beginner,Rust,Backend Developer,6 Weeks,4.7
   ```
2. Retrain the model: `python train_model.py`
3. Restart the server.

## 🌐 Deployment

- **Single server (easiest):** deploy the `backend` folder to Render, Railway or Heroku with
  `gunicorn 'app:create_app()'` as the start command.
- **Separate frontend:** host `frontend/` on Netlify / GitHub Pages and set
  `window.API_BASE_URL` in `frontend/js/config.js` to your backend URL.

## 🗺️ Roadmap

- [ ] User accounts and saved courses
- [ ] Real course links (Coursera, Udemy, edX)
- [ ] Search and filters (duration, rating)
- [ ] Larger dataset and sentence-embedding model
- [ ] Dark mode

## 🤝 Contributing

Contributions are welcome!

1. Fork the repo
2. Create a branch: `git checkout -b feature/your-feature`
3. Commit your changes: `git commit -m "Add your feature"`
4. Push: `git push origin feature/your-feature`
5. Open a Pull Request

## 📄 License

Distributed under the MIT License. See `LICENSE` for details.

## 👤 Author

**Your Name** – [GitHub](https://github.com/<your-username>)

---

<div align="center">Made with ❤️ to help learners find the right path. ⭐ Star the repo if you like it!</div>
