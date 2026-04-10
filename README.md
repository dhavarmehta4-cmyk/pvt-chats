<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
    <title>Hamaara Private Space ❤️</title>
    
    <script src="https://www.gstatic.com/firebasejs/9.1.1/firebase-app-compat.js"></script>
    <script src="https://www.gstatic.com/firebasejs/9.1.1/firebase-database-compat.js"></script>

    <style>
        * { box-sizing: border-box; }
        
        body { 
            font-family: 'Segoe UI', Tahoma, sans-serif; 
            background: #e5ddd5; 
            margin: 0; 
            display: flex; 
            justify-content: center; 
            height: 100vh; 
            overflow: hidden; 
        }

        /* Chat container jo desktop pe box aur mobile pe full screen hoga */
        .chat-container { 
            width: 100%; 
            max-width: 500px; 
            height: 100%; 
            background: #efe7dd; 
            display: flex; 
            flex-direction: column; 
            box-shadow: 0 0 15px rgba(0,0,0,0.2);
        }

        /* WhatsApp jaisa Green Header */
        .header { 
            background: #075e54; 
            color: white; 
            padding: 15px; 
            font-weight: bold; 
            text-align: center;
            font-size: 1.1rem;
            box-shadow: 0 2px 5px rgba(0,0,0,0.1);
            z-index: 10;
        }

        /* Message Area with Wallpaper */
        .messages { 
            flex: 1; 
            padding: 15px; 
            overflow-y: auto; 
            display: flex; 
            flex-direction: column; 
            gap: 10px;
            background-image: url('https://user-images.githubusercontent.com/15075759/28719144-86dc0f70-73b1-11e7-911d-60d70fcded21.png');
            background-size: contain;
        }

        /* WhatsApp Bubble Style */
        .msg { 
            padding: 8px 12px; 
            border-radius: 10px; 
            max-width: 85%; 
            position: relative; 
            font-size: 0.95rem; 
            line-height: 1.4; 
            word-wrap: break-word;
            box-shadow: 0 1px 1px rgba(0,0,0,0.1);
        }

        /* Tera message (Right) */
        .sent { 
            background: #dcf8c6; 
            align-self: flex-end; 
            border-top-right-radius: 0; 
        }

        /* Partner ka message (Left) */
        .received { 
            background: white; 
            align-self: flex-start; 
            border-top-left-radius: 0; 
        }

        .time { 
            font-size: 0.7rem; 
            color: #888; 
            text-align: right; 
            margin-top: 4px; 
        }

        /* Input Area Fix for Mobile */
        .input-area { 
            padding: 10px; 
            background: #f0f0f0; 
            display: flex; 
            align-items: center;
            gap: 8px;
        }

        input { 
            flex: 1; 
            padding: 12px 15px; 
            border: none; 
            border-radius: 25px; 
            outline: none; 
            font-size: 1rem;
            background: white;
        }

        button { 
            background: #075e54; 
            color: white; 
            border: none; 
            width: 48px; 
            height: 48px; 
            border-radius: 50%; 
            cursor: pointer; 
            display: flex; 
            justify-content: center; 
            align-items: center;
            font-size: 1.2rem;
            flex-shrink: 0;
            transition: 0.2s;
        }

        button:active { transform: scale(0.9); }
    </style>
</head>
<body>

    <div class="chat-container">
        <div class="header">🔒 Only For Us</div>
        <div class="messages" id="msgBox">
            </div>
        <div class="input-area">
            <input type="text" id="userInput" placeholder="Likh yahan..." autocomplete="off">
            <button onclick="sendMessage()">➡️</button>
        </div>
    </div>

    <script>
        // --- FIREBASE CONFIGURATION ---
        const firebaseConfig = {
          apiKey: "AIzaSyBTH4ONSSnQCsKS_q9_GeE36obcP5a6nGQ",
          authDomain: "hamaarichat.firebaseapp.com",
          projectId: "hamaarichat",
          storageBucket: "hamaarichat.firebasestorage.app",
          messagingSenderId: "682144833604",
          appId: "1:682144833604:web:3cf12da9afbf15e1231c11",
          databaseURL: "https://hamaarichat-default-rtdb.firebaseio.com"
        };

        // Initialize Firebase
        firebase.initializeApp(firebaseConfig);
        const database = firebase.database();

        // Message bhejne ka logic
        function sendMessage() {
            let input = document.getElementById("userInput");
            let now = new Date();
            let timeString = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

            if(input.value.trim() !== "") {
                database.ref("messages").push().set({
                    "text": input.value,
                    "sender": "Dhavar", 
                    "time": timeString
                });
                input.value = ""; // Input clear
            }
        }

        // Enter key se message bhejney ke liye
        document.getElementById("userInput").addEventListener("keypress", (e) => {
            if (e.key === "Enter") sendMessage();
        });

        // Real-time messages display logic
        database.ref("messages").on("child_added", function(snapshot) {
            let msg = snapshot.val();
            let box = document.getElementById("msgBox");
            let newMsg = document.createElement("div");
            
            // Checking: Agar bhejne wala 'Dhavar' hai toh right (sent), warna left (received)
            let isMe = msg.sender === "Dhavar";
            newMsg.className = isMe ? "msg sent" : "msg received";
            
            newMsg.innerHTML = `
                <div style="font-size: 0.7rem; font-weight: bold; margin-bottom: 2px; color: ${isMe ? '#075e54' : '#128c7e'}">
                    ${msg.sender}
                </div>
                <div>${msg.text}</div>
                <div class="time">${msg.time}</div>
            `;
            
            box.appendChild(newMsg);
            box.scrollTop = box.scrollHeight; // Hamesha naye message par scroll kare
        });
    </script>
</body>
</html>
