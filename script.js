```javascript
function sendMessage() {
    let input = document.getElementById("user-input");
    let chatBox = document.getElementById("chat-box");

    let message = input.value.trim();

    if (message === "") {
        return;
    }

    let userMessage = document.createElement("div");
    userMessage.className = "user-message";
    userMessage.textContent = message;

    chatBox.appendChild(userMessage);

    input.value = "";

    let botMessage = document.createElement("div");
    botMessage.className = "bot-message";

    let text = message.toLowerCase();

    if (text.includes("hello") || text.includes("hi")) {
        botMessage.textContent = "Hello! How can I help you?";
    }
    else if (text.includes("price")) {
        botMessage.textContent = "Please share the product name to know its price.";
    }
    else if (text.includes("order")) {
        botMessage.textContent = "Please provide your order details.";
    }
    else if (text.includes("thank")) {
        botMessage.textContent = "You're welcome! Happy to help.";
    }
    else if (text.includes("help")) {
        botMessage.textContent = "Sure! Please tell me your problem.";
    }
    else {
        botMessage.textContent =
            "Thank you for contacting us. Our support team will help you.";
    }

    setTimeout(function () {
        chatBox.appendChild(botMessage);
        chatBox.scrollTop = chatBox.scrollHeight;
    }, 500);
}
```
