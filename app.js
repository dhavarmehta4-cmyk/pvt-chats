const firebaseConfig = {
  apiKey: "AIzaSyBTH4ONSSnQCsKS_q9_GeE36obcP5a6nGQ",
  authDomain: "hamaarichat.firebaseapp.com",
  projectId: "hamaarichat",
  storageBucket: "hamaarichat.firebasestorage.app",
  messagingSenderId: "682144833604",
  appId: "1:682144833604:web:3cf12da9afbf15e1231c11",
  databaseURL: "https://hamaarichat-default-rtdb.firebaseio.com" // Ye line zaroori hai database connect karne ke liye
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);
const database = firebase.database();

// Message bhejne ka function
function sendMessage() {
    let input = document.getElementById("userInput");
    if(input.value.trim() !== "") {
        database.ref("messages").push().set({
            "text": input.value,
            "sender": "Dhavar" 
        });
        input.value = ""; 
    }
}

// Enter key dabane par message jaye
document.getElementById("userInput").addEventListener("keypress", function(e) {
    if (e.key === "Enter") { sendMessage(); }
});

// Database se real-time message dikhane ke liye
database.ref("messages").on("child_added", function(snapshot) {
    let msg = snapshot.val();
    let box = document.getElementById("msgBox");
    
    let newMsg = document.createElement("div");
    newMsg.className = "my-msg"; 
    newMsg.innerHTML = "<b>" + msg.sender + ":</b> " + msg.text;
    
    box.appendChild(newMsg);
    box.scrollTop = box.scrollHeight; 
});