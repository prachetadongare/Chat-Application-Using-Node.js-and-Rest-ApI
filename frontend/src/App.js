import React, { useState, useEffect, useRef } from "react";
import axios from "axios";
import "./App.css";

function App() {

  const [username, setUsername] = useState("");
  const [loggedIn, setLoggedIn] = useState(false);

  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);

  const chatBoxRef = useRef(null);

  const login = async () => {

    if (username.trim() === "") {
      alert("Enter Username");
      return;
    }

    try {

      await axios.post("http://localhost:5000/login", {
        username
      });

      setLoggedIn(true);

    } catch (err) {
      console.log(err);
    }

  };

  const sendMessage = async () => {

    if (message.trim() === "") return;

    await axios.post("http://localhost:5000/sendMessage", {

      sender: username,
      text: message

    });

    setMessage("");

    loadMessages();

  };
  const loadMessages = async () => {

    const res = await axios.get("http://localhost:5000/messages");

    setMessages(res.data);

    setTimeout(() => {
    if (chatBoxRef.current) {
        chatBoxRef.current.scrollTop =
            chatBoxRef.current.scrollHeight;
    }
}, 100);

  };

  useEffect(() => {

    if (loggedIn) {

      loadMessages();

      const interval = setInterval(loadMessages, 2000);

      return () => clearInterval(interval);

    }

  }, [loggedIn]);

  if (!loggedIn) {

    return (

     <div className="login-container">

    <div className="login-box">

        <h2>Node Chat App</h2>

        <input
            placeholder="Enter Username"
            value={username}
            onChange={(e)=>setUsername(e.target.value)}
        />

        <button onClick={login}>
            Login
        </button>

    </div>

</div>

    );

  }

  return(

<div className="chat-container">

<div className="header">

    <div>

        <h2>Welcome {username}</h2>

        <p>Messages : {messages.length}</p>

    </div>

    <button
        className="logout-btn"
       onClick={()=>{
setLoggedIn(false);
setUsername("");
setMessages([]);
}}
    >
        Logout
    </button>

</div>

<div
    className="chat-box"
    ref={chatBoxRef}
>

{

messages.map((msg,index)=>(

<div

key={index}

className={
msg.sender===username
?
"my-message"
:
"other-message"
}

>

<b>

{msg.sender===username ? "You" : msg.sender}

</b>

<div>

{msg.text}

</div>

<div className="time">

{msg.time}

</div>

</div>

))

}

</div>

<div className="input-area">

<input
    placeholder="Type message..."
    value={message}
    onChange={(e) => setMessage(e.target.value)}
    onKeyDown={(e) => {
        if (e.key === "Enter") {
            sendMessage();
        }
    }}
/>

<button onClick={sendMessage}>

Send

</button>

</div>

</div>

);

}

export default App;