# CareerFlow AI — Full Stack Career Assistant

CareerFlow AI is a beginner-friendly full-stack career assistant that helps users analyze resumes, summarize job descriptions, and receive AI-powered improvement suggestions. It combines a modern React frontend with a FastAPI backend and integrates Google Gemini for intelligent text processing. The system is designed for learning full-stack development while building a practical AI tool for job applicants.

---

## 🚀 Features

* Job description summarization and key skill extraction
* Resume analysis with personalized improvement tips
* AI-powered conversational career assistant
* File upload support for resumes and job descriptions
* Fast API communication between frontend and backend
* Clean, modular, beginner-friendly project structure

---

## 📁 Project Structure

```
CareerFlow-AI/
│
├── backend/            # FastAPI backend
│   ├── main.py
│   ├── requirements.txt
│   └── ...
│
├── src/                # React frontend source
├── public/
├── package.json
└── README.md
```

* **Frontend:** React (Vite) application in the root directory
* **Backend:** Python FastAPI application in `backend/`

---

## ✅ Prerequisites

* Node.js v18 or higher
* Python 3.10 or higher
* Google Gemini API key (Google AI Studio)

---

## ⚙️ Setup Instructions

### 1. Backend Setup

Navigate to the backend folder:

```bash
cd backend
```

Create and activate a virtual environment:

```bash
python -m venv venv
source venv/bin/activate   # Windows: venv\Scripts\activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Set your Gemini API key:

```bash
export API_KEY="your_gemini_api_key_here"
# Windows: set API_KEY=your_gemini_api_key_here
```

Run the FastAPI server:

```bash
uvicorn main:app --reload --port 8000
```

Backend runs at: **[http://localhost:8000](http://localhost:8000)**

---

### 2. Frontend Setup

From the project root:

```bash
npm install
npm run dev
```

Open your browser at:

```
http://localhost:5173
```

---

## 🧠 Usage

1. Paste or upload a resume and job description
2. Click **Analyze**
3. The frontend sends data to the backend API
4. Gemini processes the content and returns insights
5. View suggestions and interact with the AI coach

---

## 🔧 Tech Stack

* **Frontend:** React + Vite
* **Backend:** FastAPI (Python)
* **AI:** Google Gemini API
* **Communication:** REST API (HTTP)

---

## 🧩 Troubleshooting

* Ensure backend runs before starting frontend
* Verify API key is correctly set
* Check Python and Node versions if errors occur

---

## 📌 Future Improvements

* Database storage for user sessions
* Authentication system
* Deployment to cloud platforms
* Enhanced UI/UX design

---

## 📄 License

This project is for educational and demonstration purposes.

---

**CareerFlow AI** demonstrates how AI and full-stack development can be combined to build practical tools that help users create stronger job applications.
