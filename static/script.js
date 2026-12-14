const chatMessages = document.getElementById("chatMessages");
const userInput = document.getElementById("userInput");
const sendButton = document.getElementById("sendButton");
const typingIndicator = document.getElementById("typingIndicator");
const welcomeSection = document.getElementById("welcomeSection");

let conversationHistory = [];

function addMessage(text, sender) {
    const message = document.createElement("div");

    message.classList.add("message", sender);
    message.textContent = text;

    chatMessages.appendChild(message);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

async function sendMessage(customMessage = null) {

    const message = (customMessage || userInput.value).trim();

    if (!message) return;

    welcomeSection.style.display = "none";

    addMessage(message, "user");

    userInput.value = "";
    userInput.style.height = "auto";

    sendButton.disabled = true;
    typingIndicator.classList.add("active");

    try {

        const response = await fetch("/chat", {
            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                message: message,
                history: conversationHistory
            })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.answer || "Something went wrong.");
        }

        const answer = data.answer || "I couldn't generate a response.";

        addMessage(answer, "bot");

        // Maintain conversation context
        conversationHistory.push(
            { role: "user", content: message },
            { role: "assistant", content: answer }
        );

        // Keep recent conversation messages
        conversationHistory = conversationHistory.slice(-10);

    } catch (error) {

        addMessage(
            "Oops! Something went wrong. Please try again. " + error.message,
            "bot"
        );

    } finally {

        typingIndicator.classList.remove("active");
        sendButton.disabled = false;
        userInput.focus();

    }
}

// Send button
sendButton.addEventListener("click", () => sendMessage());

// Enter to send, Shift + Enter for a new line
userInput.addEventListener("keydown", (event) => {

    if (event.key === "Enter" && !event.shiftKey) {
        event.preventDefault();
        sendMessage();
    }

});

// Auto-resize textarea
userInput.addEventListener("input", () => {

    userInput.style.height = "auto";
    userInput.style.height =
        Math.min(userInput.scrollHeight, 120) + "px";

});

// Suggested questions
document.querySelectorAll(".suggestion").forEach(button => {

    button.addEventListener("click", () => {

        const question = button.dataset.question;

        sendMessage(question);

    });

});

// Floating particles
const particlesContainer = document.getElementById("particles");

for (let i = 0; i < 25; i++) {

    const particle = document.createElement("span");

    particle.style.position = "absolute";
    particle.style.width = Math.random() * 4 + 2 + "px";
    particle.style.height = particle.style.width;
    particle.style.borderRadius = "50%";
    particle.style.background = "rgba(174, 145, 255, 0.35)";
    particle.style.left = Math.random() * 100 + "%";
    particle.style.top = Math.random() * 100 + "%";
    particle.style.animation =
        `float ${4 + Math.random() * 5}s ease-in-out infinite`;

    particlesContainer.appendChild(particle);

}