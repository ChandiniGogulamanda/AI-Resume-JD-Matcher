from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from .serializers import FileUploadSerializer

import PyPDF2
import docx
import os
import json
from openai import OpenAI
import traceback


class FileUploadView(APIView):
    """
    Upload Resume & Job Description files (.pdf, .docx, .txt)
    and extract their text for AI processing.
    """
    def post(self, request):
        serializer = FileUploadSerializer(data=request.data)
        if serializer.is_valid():
            resume_file = serializer.validated_data['resume']
            jd_file = serializer.validated_data['jd']

            # Extract text
            resume_text = self.extract_text(resume_file)
            jd_text = self.extract_text(jd_file)

            return Response({
                "resume_text": resume_text,
                "jd_text": jd_text
            })

        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    def extract_text(self, file):
        text = ""
        if file.name.endswith(".pdf"):
            reader = PyPDF2.PdfReader(file)
            for page in reader.pages:
                page_text = page.extract_text()
                if page_text:
                    text += page_text + "\n"
        elif file.name.endswith(".docx"):
            doc = docx.Document(file)
            for para in doc.paragraphs:
                text += para.text + "\n"
        else:
            text = file.read().decode("utf-8")
        return text


class MatchScoreView(APIView):
    """
    Send extracted Resume & JD text to OpenAI to get
    match score, missing skills, strengths/weaknesses, etc.
    """
    def post(self, request):
        resume_text = request.data.get("resume_text", "")
        jd_text = request.data.get("jd_text", "")

        if not resume_text or not jd_text:
            return Response({"error": "Missing text data"}, status=status.HTTP_400_BAD_REQUEST)

        api_key = os.getenv("OPENAI_API_KEY")
        if not api_key:
            return Response({"error": "OpenAI API key not set in .env"}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)

        client = OpenAI(api_key=api_key)

        prompt = f"""
You are an expert ATS and HR system.

Compare the following:

Resume:
{resume_text}

Job Description:
{jd_text}

Return output in EXACT JSON with these keys:
- match_score (0-100)
- missing_skills (list)
- missing_keywords (list)
- strengths (list)
- weaknesses (list)
- optimized_summary (string)
- recommendation (Fit / Partial Fit / Not Fit)

Return only JSON. Do not add extra text.
"""

        print("==== DEBUG: Sending prompt to OpenAI ====")
        print(prompt[:500])  # print first 500 chars for debugging

        try:
            # AI call with token limit to prevent hangs
            completion = client.chat.completions.create(
                model="gpt-4.1",
                messages=[
                    {"role": "system", "content": "You are an ATS scoring system."},
                    {"role": "user", "content": prompt}
                ],
                temperature=0.1,
                max_output_tokens=500,
            )

            output = completion.choices[0].message["content"]
            print("==== DEBUG: Raw output from OpenAI ====")
            print(output[:500])

            json_output = json.loads(output)
            return Response(json_output)

        except json.JSONDecodeError:
            print(traceback.format_exc())
            return Response({"error": "Failed to parse AI JSON output"}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)
        except Exception as e:
            print(traceback.format_exc())
            return Response({"error": f"AI request failed: {str(e)}"}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)
