const socket= new WebSocket("ws://localhost:5050");

const form = document.getElementById("message-form")
const inputs = document.getElementById("message-form").elements
const messageContainer = document.getElementById("messages")
const emptyState = document.getElementById('empty-state')
const statusDot = document.getElementById("status-dot")
const statusText = document.getElementById("connection-status")

let currentSender = ""

socket.addEventListener("open", (e) => {
    socket.send(JSON.stringify({ sender: "System", message: "Client connected", time: Date.now() }));
    statusDot.classList.add("connected")
    statusText.textContent = "Connected"
});

socket.addEventListener("close", () => {
    statusDot.classList.remove("connected");
    statusDot.classList.add("disconnected")
    statusText.textContent = "Disconnected"
});

form.addEventListener('submit', (e) => {
    e.preventDefault();
    const message = {
        sender : inputs["sender"].value,
        message : inputs["message"].value,
    }

    sendMessage(message)
    inputs['message'].value = ""
    currentSender = inputs['sender'].value;
})

socket.addEventListener('message', (e) => {
    message = e.data
    readMessage(message)
})

function sendMessage(message){
    message['time'] = Date.now()
    socket.send(JSON.stringify(message));
}

function readMessage(message) {
    incomingMessage = JSON.parse(message)
    const time = new Date(incomingMessage.time)
    messageRow = messageContainer.querySelector(".message-row")
    currentSender = inputs["sender"].value

    if (incomingMessage.sender.toLowerCase() == "system") {
        messagePlaceholder = `<div class="message-row system">
            <div class="system-message">
                <span class="system-dot"></span>
                <span>System · ${incomingMessage.message} -- ${time.toUTCString()}</span>
            </div>
        </div>`
    } else {
        messagePlaceholder = `<div class="message-row ${currentSender.toLowerCase() == incomingMessage.sender.toLowerCase() ? "own" : ""}">
            <div>
                <div class="message-meta">${incomingMessage.sender.toLowerCase()} · ${time.toUTCString()}</div>
                <div class="message-bubble">
                    ${incomingMessage.message}
                </div>
            </div>
        </div>`
    }


    if (emptyState) {
        emptyState.style.display = "none"
    }
    messageContainer.innerHTML += messagePlaceholder
    messageContainer.scrollTop = messageContainer.scrollHeight;
}