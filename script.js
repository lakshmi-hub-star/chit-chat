```javascript
let currentUsername = "";

function joinChat() {
    const usernameInput = document.getElementById("username");
    const username = usernameInput.value.trim();

    if (username === "") {
        alert("Please enter a username!");
        return;
    }

    currentUsername = username;

    document.getElementById("loginScreen").style.display = "none";
    document.getElementById("chatScreen").style.display = "block";

    document.getElementById("messageInput").focus();
}


function sendMessage() {
    const input = document.getElementById("messageInput");
    const message = input.value.trim();

    if (message === "") {
        return;
    }

    const messageBox = document.createElement("div");
    messageBox.className = "message";

    const username = document.createElement("span");
    username.className = "username";
    username.textContent = currentUsername + ":";

    const text = document.createElement("span");
    text.className = "message-text";
    text.textContent = message;

    messageBox.appendChild(username);
    messageBox.appendChild(text);

    document.getElementById("messages").appendChild(messageBox);

    input.value = "";

    messageBox.scrollIntoView();
}


document.getElementById("messageInput").addEventListener(
    "keydown",
    function(event) {
        if (event.key === "Enter") {
            sendMessage();
        }
    }
);
```
