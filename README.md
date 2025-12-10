# AI Resume Matcher – Django & LLM-Based Resume–JD Analyzer

This project integrates a Large Language Model (LLM) with a Django REST API to analyze resumes uploaded by users and compare them with a given job description.
It automatically evaluates skills, extracts important information, and generates a match score between the resume and the job description.

# Project Overview

The AI Resume Matcher allows users to upload resumes (PDF/DOCX) and a job description.
The backend processes the file, extracts the text, and uses an LLM to generate:

* Resume summary
* Skill extraction
* Similarity analysis
* JD–Resume match percentage
* Suggestions for improvement
* The Django API serves as the core logic, and the model communication is handled through OpenAI/LLM API calls.

  #Features

**Upload:** Users can upload PDF or DOCX files.

**utomatic Text Extraction:** Built-in parsers read PDFs and Word documents.

**AI-Powered Matching:** Compares the resume content with the provided JD using an LLM.

**Match Score:** Generates a percentage score based on relevance.

**Detailed Insights:** Missing skills, strengths, weaknesses, and recommendations.

**REST API Endpoint:** Simple API request using Django REST Framework.

  # Technologies Used

* Django & Django REST Framework: Backend API logic
* Python: Core programming language
* OpenAI / LLM API: For text analysis and similarity scoring
* PyPDF2: For extracting text from PDF resumes
* python-docx: For reading DOCX files
* HTML/CSS/JS (optional): For frontend integration

  # Installation
1. Clone the repository
git clone https://github.com/yourusername/ai-resume-matcher.git
cd ai-resume-matcher

2. Create & activate a virtual environment
python -m venv venv
venv\Scripts\activate  # Windows

3. Install dependencies
pip install -r requirements.txt

4. Run the Django server
python manage.py runserver


