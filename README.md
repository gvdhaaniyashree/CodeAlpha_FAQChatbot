# ✨ AskMate AI – Intelligent FAQ Chatbot

An AI-powered conversational chatbot that answers predefined FAQ questions as well as general questions using Generative AI.

AskMate AI combines FAQ-based question matching with Groq AI to deliver intelligent, interactive and conversational responses through a modern animated interface.

## 🌐 Live Demo

**Try AskMate AI:** https://askmate-ai-6nl9.onrender.com/

## 📌 Project Overview

AskMate AI is designed to provide users with a simple and interactive way to ask questions and receive meaningful answers.

Unlike traditional FAQ chatbots that only respond to predefined questions, AskMate AI can also handle general queries using an AI-powered response system.

## ✨ Features

- 🤖 **AI-Powered Responses:** Answers general questions using Groq AI.
- 💬 **FAQ Matching:** Matches user questions against a predefined FAQ database.
- 🧠 **Conversational Context:** Supports conversation history for relevant follow-up responses.
- ⚡ **Real-Time Interaction:** Provides responses through an interactive chat interface.
- 🎨 **Animated UI:** Modern dark-themed interface with glowing gradients, floating particles and animated chat elements.
- 📱 **Responsive Design:** Designed for different screen sizes.
- 🔐 **Secure Configuration:** Uses environment variables to protect API credentials.

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| Python | Backend programming |
| Flask | Web framework |
| Groq API | Generative AI integration |
| HTML | Frontend structure |
| CSS | Styling and animations |
| JavaScript | Chat functionality |
| JSON | FAQ data storage |
| Render | Cloud deployment |

## ⚙️ How It Works

1. The user enters a question in the chatbot.
2. The application checks the predefined FAQ database.
3. If a suitable FAQ match is found, the stored answer is returned.
4. Otherwise, the question is sent to Groq AI.
5. The AI generates a conversational response.
6. The response is displayed in the chat interface.

## 📂 Project Structure

```text
CodeAlpha_FAQChatbot/
│
├── app.py
├── faqs.json
├── requirements.txt
├── .gitignore
│
├── templates/
│   └── index.html
│
└── static/
    ├── style.css
    └── script.js
```

## 🚀 Run Locally

### 1. Clone the repository

```bash
git clone https://github.com/gvdhaaniyashree/CodeAlpha_FAQChatbot.git
```

### 2. Navigate to the project folder

```bash
cd CodeAlpha_FAQChatbot
```

### 3. Create a virtual environment

```bash
py -m venv venv
```

### 4. Activate the environment

Windows PowerShell:

```powershell
.\venv\Scripts\Activate.ps1
```

### 5. Install dependencies

```bash
py -m pip install -r requirements.txt
```

### 6. Configure the API key

Create a `.env` file in the project root:

```env
GROQ_API_KEY=your_groq_api_key
```

Replace the placeholder with your actual Groq API key.

**Important:** Never upload your `.env` file or expose your API key publicly.

### 7. Run the application

```bash
py app.py
```

Open your browser and visit:

```text
http://127.0.0.1:5000
```

## 🎯 Future Enhancements

- Voice-based interaction.
- Chat history storage.
- User authentication.
- Multiple language support.
- Improved FAQ search and matching.
- Additional AI-powered capabilities.

## 👩‍💻 Developer

**Dhaaniya Shree G V**

B.Tech – Computer Science and Engineering  
SRM Institute of Science and Technology, Ramapuram

## 💜 Acknowledgement

Developed as part of the **CodeAlpha AI Internship**.

---

⭐ If you find this project interesting, consider giving the repository a star!
