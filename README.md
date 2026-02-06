# CareerFlow AI - Full Stack

A full-stack career assistant application using React, FastAPI, and Google Gemini.

## Project Structure

- **Frontend**: React (Vite) application in the root directory.
- **Backend**: Python FastAPI application in the `backend/` directory.

## Prerequisites

- Node.js (v18+)
- Python (v3.10+)
- A Google Cloud Project with Gemini API enabled and an API KEY.

## Setup Instructions

### 1. Backend Setup

1.  Navigate to the backend directory:
    ```bash
    cd backend
    ```
2.  Create a virtual environment:
    ```bash
    python -m venv venv
    source venv/bin/activate  # On Windows: venv\Scripts\activate
    ```
3.  Install dependencies:
    ```bash
    pip install -r requirements.txt
    ```
4.  Set your API Key:
    ```bash
    export API_KEY="your_gemini_api_key_here"
    # On Windows: set API_KEY=your_gemini_api_key_here
    ```
5.  Run the server:
    ```bash
    uvicorn main:app --reload --port 8000
    ```
    The backend will run at `http://localhost:8000`.

### 2. Frontend Setup

1.  Install dependencies (from the root directory):
    ```bash
    npm install
    ```
2.  Run the development server:
    ```bash
    npm run dev
    ```
3.  Open your browser at `http://localhost:5173` (or the port shown in terminal).

## Usage

1.  Upload or paste a Resume and Job Description.
2.  Click "Analyze". The frontend calls the FastAPI backend.
3.  View results and chat with the AI Career Coach.
