import { db } from "./firebase.js";
import { ref, push, onChildAdded } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-database.js";

const input = document.getElementById("message");
const chat = document.getElementById("chat");
const sendBtn = document.getElementById("sendBtn");

function sendMessage() {
    if (input.value.trim() === "") return;
    push(ref(db, "messages"), { text: input.value });
    input.value = "";
}

sendBtn.addEventListener("click", sendMessage);
input.addEventListener("keypress", (e) => {
    if (e.key === "Enter") sendMessage();
});

onChildAdded(ref(db, "messages"), (data) => {
    let div = document.createElement("div");
    div.className = "message";
    div.innerText = data.val().text;
    chat.appendChild(div);
    chat.scrollTop = chat.scrollHeight;
});