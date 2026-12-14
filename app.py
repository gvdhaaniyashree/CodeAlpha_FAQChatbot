import os
import json
from difflib import SequenceMatcher

from flask import Flask, render_template, request, jsonify
from dotenv import load_dotenv
from groq import Groq

load_dotenv()

app = Flask(__name__)

# Groq AI configuration
api_key = os.getenv("GROQ_API_KEY")
client = Groq(api_key=api_key) if api_key else None

# Load FAQ data
with open("faqs.json", "r", encoding="utf-8") as file:
    faqs = json.load(file)


# Match questions against the FAQ database
def get_faq_answer(user_question):
    user_question = user_question.lower().strip()

    best_score = 0
    best_answer = None

    for faq in faqs:
        question = faq["question"].lower()

        score = SequenceMatcher(
            None, user_question, question
        ).ratio()

        if score > best_score:
            best_score = score
            best_answer = faq["answer"]

    if best_score >= 0.65:
        return best_answer

    return None


# Generate answers using Groq AI
def get_ai_answer(user_question, history):

    if not client:
        return "AI service is not configured. Please check your API key."

    messages = [
        {
            "role": "system",
            "content": (
                "You are AskMate AI, a friendly and intelligent assistant. "
                "Answer questions clearly and accurately. "
                "Explain difficult topics in simple language. "
                "Be polite, helpful and conversational. "
                "Use examples whenever helpful."
            )
        }
    ]

    for message in history[-10:]:
        if message.get("role") in ["user", "assistant"]:
            messages.append({
                "role": message["role"],
                "content": message["content"]
            })

    messages.append({
        "role": "user",
        "content": user_question
    })

    response = client.chat.completions.create(
        model="openai/gpt-oss-20b",
        messages=messages,
        temperature=0.7,
        max_completion_tokens=800
    )

    return response.choices[0].message.content


@app.route("/")
def home():
    return render_template("index.html")


@app.route("/chat", methods=["POST"])
def chat():

    try:
        data = request.get_json(silent=True) or {}

        user_message = data.get("message", "").strip()
        history = data.get("history", [])

        if not user_message:
            return jsonify({
                "answer": "Please enter a question."
            }), 400

        # Check FAQ database first
        answer = get_faq_answer(user_message)

        # If no suitable FAQ is found, use AI
        if answer is None:
            answer = get_ai_answer(user_message, history)

        return jsonify({
            "answer": answer
        })

    except Exception as error:
        print("Chatbot error:", error)

        return jsonify({
            "answer": "Sorry, something went wrong. Please try again."
        }), 500


if __name__ == "__main__":
    app.run(debug=True)