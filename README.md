
# 🎓 CourseBuddy – AI-Powered Course Recommendation Platform

**Find the right course. Build your skills. Shape your future.**

CourseBuddy is an intelligent course recommendation platform designed to help learners discover relevant courses based on their career goals and current skill levels.

The platform combines Machine Learning-based recommendation techniques with a responsive web interface to provide personalized learning suggestions. Users can select a career goal and experience level to receive ranked course recommendations, explore course details, and access relevant YouTube tutorials.

CourseBuddy also supports a standalone frontend experience with precomputed recommendations, allowing users to explore courses without running a backend server.

---

## ✨ Key Features

- **Goal-Based Recommendations:** Choose from 28 career goals, including Web Developer, Data Scientist, AI Engineer, DevOps Engineer, UI/UX Designer, Cybersecurity, and more.
- **Level-Aware Learning:** Get recommendations based on Beginner, Intermediate, or Advanced skill levels.
- **Machine Learning Integration:** Uses TF-IDF vectorization and cosine similarity to rank relevant courses.
- **Smart Ranking:** Combines similarity scores with exact career-goal and skill-level matching boosts.
- **Course Information:** Displays course titles, descriptions, skills, duration, ratings, and difficulty levels.
- **YouTube Integration:** Explore relevant video tutorials through verified YouTube video mappings and intelligent search fallback.
- **Responsive Interface:** Modern interface with animations, gradient backgrounds, interactive buttons, and smooth scrolling.
- **REST API:** Flask-powered JSON endpoints with CORS support.
- **Standalone Mode:** Precomputed recommendations allow the frontend to work independently without a backend.
- **Automated Testing:** API testing using pytest.
- **Docker Support:** Containerized deployment support.

---

## 🛠️ Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | HTML5, CSS3, Vanilla JavaScript |
| Backend | Python, Flask, Flask-CORS |
| Machine Learning | Scikit-learn, TF-IDF, Cosine Similarity |
| Data Processing | Pandas, NumPy |
| Recommendation Engine | TF-IDF Vectorization and Ranking |
| Testing | Pytest |
| Deployment | Gunicorn, Docker |
| Version Control | Git and GitHub |
| Learning Resources | YouTube Integration |

---

## 🧠 How CourseBuddy Works

CourseBuddy uses a content-based recommendation approach to identify courses relevant to the learner's career interests.

### Recommendation Process

1. **Select Career Goal:** The user chooses a preferred career path.
2. **Choose Skill Level:** The user selects Beginner, Intermediate, or Advanced.
3. **Text Processing:** Course titles, descriptions, skills, and career goals are combined into a text representation.
4. **TF-IDF Vectorization:** Text data is converted into numerical vectors using TF-IDF.
5. **Cosine Similarity:** The system calculates similarity between the user's selected goal and available courses.
6. **Smart Score Boosting:** Additional scores are applied to exact career-goal and skill-level matches.
7. **Course Ranking:** Courses are ranked according to their relevance scores.
8. **Display Recommendations:** The most relevant courses are displayed with their details and learning resources.

### Recommendation Scoring

The recommendation engine applies additional scoring boosts:

| Matching Criteria | Score Boost |
|---|---:|
| Exact Career Goal Match | +1.0 |
| Same Skill Level | +0.5 |
| Adjacent Skill Level | +0.1 |

The final ranking combines cosine similarity with these additional matching scores.

---

## 🖥️ Application Modes

CourseBuddy supports two ways of accessing its recommendation experience.

### 1. Full-Stack Mode

The Flask backend provides the recommendation API and serves the frontend. The ML recommendation engine processes course data and returns ranked results.

Main components:
- Flask REST API
- TF-IDF recommendation engine
- Course dataset
- Model training and inference
- Frontend integration

### 2. Standalone Frontend Mode

The standalone version uses a single `coursebuddy.html` file containing HTML, CSS, JavaScript, and precomputed recommendation data.

Features:
- No backend required.
- No npm installation.
- No API keys.
- No external framework dependencies.
- Works directly in a modern web browser.

The precomputed recommendations were generated using the same TF-IDF and cosine-similarity scoring approach as the Flask recommendation engine.

---

## 📸 Screenshots

Add your project screenshots inside the `<img width="1510" height="722" alt="WhatsApp Image 2026-12-08 at 4 50 52 PM" src="https://github.com/user-attachments/assets/57c2fbf3-0d10-4ffb-95bc-1107cf148ab8" />
` folder.

## 📂 Project Structure

```text
CourseBuddy/
│
├── backend/
│   ├── app.py
│   ├── recommender.py
│   ├── train_model.py
│   ├── test_api.py
│   ├── requirements.txt
│   
│  
│       
│
├── frontend/
│   ├── index.html
│   ├── css/
│   │   └── style.css
│   │
│   └── js/
│       ├── app.js
│       └── config.js
│
├── coursebuddy.html
├── Dockerfile
├── .gitignore
└── README.md
```

## 🌐 Running the Standalone Version

The standalone version does not require Python, Flask, or any backend configuration.

1. Download or clone the repository.
2. Locate `coursebuddy.html`.
3. Open the file using any modern web browser.
4. Select your career goal.
5. Choose your learning level.
6. Click the Recommend Courses button.
7. Explore the recommended courses and YouTube tutorials.

---

### Available Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | Check API status and available courses |
| GET | `/api/goals` | Retrieve available career goals |
| GET | `/api/levels` | Retrieve available skill levels |
| POST | `/api/recommend` | Get personalized course recommendations |
| GET | `/api/recommend?goal=...&level=...` | Get recommendations using query parameters |


## ▶️ YouTube Learning Integration

CourseBuddy connects learners with relevant video tutorials.

The standalone frontend supports two matching methods:

**1. Verified Video Mapping**

A predefined `VIDEO_MAP` contains selected topics mapped to verified freeCodeCamp tutorial video IDs.

**2. Smart YouTube Search**

For topics without a verified mapping, the application generates a YouTube search URL using the course title and skill.

This helps learners discover relevant tutorials even for specialized topics.

---


## 🔭 Future Enhancements

- [ ] User registration and authentication.
- [ ] Save and bookmark recommended courses.
- [ ] Integration with Coursera, Udemy, and edX.
- [ ] Advanced course search and filtering.
- [ ] Larger and continuously updated course dataset.
- [ ] Sentence embeddings for improved semantic recommendations.
- [ ] Personalized learning progress tracking.
- [ ] AI-powered learning assistant.
- [ ] Dark mode.
- [ ] Enhanced recommendation analytics.

---
## 📄 License

No license has currently been specified.

A suitable open-source license can be added if the project is intended for public distribution.

---

## 👨‍💻 Project Information

**Project Name:** CourseBuddy

**Category:** Artificial Intelligence / Machine Learning / Web Development

**Core Concept:** Personalized Course Recommendation System

**Machine Learning Approach:** Content-Based Filtering using TF-IDF and Cosine Similarity

**Development:** HCLTech Amplified – Season 1

---

<div align="center">

### 🎓 CourseBuddy

**Find the right course. Build your future.**

Made with ❤️ for smarter learning.

⭐ If you find this project useful, consider giving it a star!

</div>
