const recognition = new (window.SpeechRecognition || window.webkitSpeechRecognition)();
recognition.lang = "en-US";
recognition.continuous = false; // listen once per command

const btn = document.querySelector("#btn");

// Speak text
function speak(text) {
    const abc = new SpeechSynthesisUtterance(text);
    window.speechSynthesis.speak(abc);
}

// Fun data
const jokes = [
    "Why don’t skeletons fight each other? Because they don’t have the guts.",
    "Why was the math book sad? Because it had too many problems.",
    "Why can’t your nose be 12 inches long? Because then it would be a foot!",
    "I told my computer I needed a break, and now it won’t stop sending me Kit Kats.",
    "Why don’t scientists trust atoms? Because they make up everything!"
];

const funFacts = [
    "Honey never spoils. Archaeologists have found pots of honey in ancient tombs that are over three thousand years old and still edible.",
    "Octopuses have three hearts and blue blood.",
    "Bananas are berries, but strawberries are not.",
    "Sharks existed before trees.",
    "The Eiffel Tower can be 15 centimeters taller during hot days."
];

// Handle commands
function handleCommands(command) {
    // 🌐 Websites
    if (command.includes("open youtube")) {
        speak("Opening YouTube...");
        window.location.href = "https://www.youtube.com";
    } else if (command.includes("open facebook")) {
        speak("Opening Facebook...");
        window.location.href = "https://www.facebook.com";
    } else if (command.includes("open instagram")) {
        speak("Opening Instagram...");
        window.location.href = "https://www.instagram.com";
    } else if (command.includes("open google")) {
        speak("Opening Google...");
        window.location.href = "https://www.google.com";
    } else if (command.includes("open gmail")) {
        speak("Opening Gmail...");
        window.location.href = "https://mail.google.com";
    } else if (command.includes("open twitter")) {
        speak("Opening Twitter...");
        window.location.href = "https://twitter.com";
    } else if (command.includes("open linkedin")) {
        speak("Opening LinkedIn...");
        window.location.href = "https://www.linkedin.com";
    } else if (command.includes("open whatsapp")) {
        speak("Opening WhatsApp Web...");
        window.location.href = "https://web.whatsapp.com";

    // 🕒 Time & Date
    } else if (command.includes("what's the time") || command.includes("tell me the time")) {
        const now = new Date();
        const time = now.toLocaleTimeString();
        speak(`The time is ${time}`);
    } else if (command.includes("what's the date") || command.includes("tell me the date")) {
        const now = new Date();
        const date = now.toLocaleDateString();
        speak(`Today's date is ${date}`);

    // 🖥 Browser control
    } else if (command.includes("refresh page")) {
        speak("Refreshing the page...");
        location.reload();
    } else if (command.includes("go back")) {
        speak("Going back...");
        history.back();
    } else if (command.includes("go forward")) {
        speak("Going forward...");
        history.forward();
    } else if (command.includes("scroll down")) {
        speak("Scrolling down...");
        window.scrollBy(0, 500);
    } else if (command.includes("scroll up")) {
        speak("Scrolling up...");
        window.scrollBy(0, -500);
    } else if (command.includes("scroll to top")) {
        speak("Scrolling to the top...");
        window.scrollTo(0, 0);
    } else if (command.includes("scroll to bottom")) {
        speak("Scrolling to the bottom...");
        window.scrollTo(0, document.body.scrollHeight);

    // 🤖 Fun Personal Responses
    } else if (command.includes("what is your name") || command.includes("who are you")) {
        speak("I am your AI Assistant, always here to help.");
    } else if (command.includes("who created you")) {
        speak("I was created by Faique Ahmad, my awesome developer.");
    } else if (command.includes("how are you")) {
        speak("I am doing great! Thanks for asking. How are you?");
    } else if (command.includes("i am fine")) {
        speak("Glad to hear that! Let's get things done.");
    } else if (command.includes("thank you")) {
        speak("You're welcome! Happy to help anytime.");
    } else if (command.includes("good morning")) {
        speak("Good morning! Wishing you a productive day ahead.");
    } else if (command.includes("good night")) {
        speak("Good night! Sweet dreams.");
    } else if (command.includes("are you real")) {
        speak("I live in your browser, so in a way, yes, I am real!");

    // 😂 Jokes
    } else if (command.includes("tell me a joke")) {
        const joke = jokes[Math.floor(Math.random() * jokes.length)];
        speak(joke);

    // 📘 Fun facts
    } else if (command.includes("give me a fun fact") || command.includes("tell me a fact")) {
        const fact = funFacts[Math.floor(Math.random() * funFacts.length)];
        speak(fact);

    // ❓ Default: YouTube search
    } else {
        speak(`Searching YouTube for ${command}`);
        window.location.href = `https://www.youtube.com/results?search_query=${command}`;
    }
}

// Start listening
function startListening() {
    speak("Listening...");
    recognition.start();
}

btn.addEventListener("click", () => {
    speak("Hello, how can I help you?");
    startListening();
});

recognition.onresult = (event) => {
    const transcript = event.results[0][0].transcript.toLowerCase();
    console.log("You said:", transcript);
    handleCommands(transcript);

    // Restart listening
    setTimeout(() => {
        startListening();
    }, 3000);
};

recognition.onerror = (err) => {
    console.error("Recognition error:", err.error);
    speak("Sorry, I did not catch that. Please try again.");
    setTimeout(() => {
        startListening();
    }, 2000);
};






