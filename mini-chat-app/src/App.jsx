import './App.css'
import React, { useState, useEffect, useRef } from 'react';

function App() {

  const [username, setUsername] = useState('');
  const [messages, setMessages] = useState([]);
  const [inputMessage, setInputMessage] = useState('');
  const [isUsernameSet, setIsUsernameSet] = useState(false);
  const ws = useRef(null);

  // Connect to the WebSocket server (Django WebSocket endpoint)
  useEffect(() => {
    ws.current = new WebSocket('ws://localhost:8000/ws/chat/');

    // Listen for incoming messages
    ws.current.onmessage = (event) => {
      const newMessage = JSON.parse(event.data);
      setMessages((prevMessages) => [...prevMessages, newMessage]);
    };

    // Handle WebSocket errors
    ws.current.onerror = (error) => {
      console.error("WebSocket Error:", error);
    };

    // Handle WebSocket closure
    ws.current.onclose = (event) => {
      console.log("WebSocket closed:", event);
    };

    // Clean up the WebSocket connection on component unmount
    return () => {
      if (ws.current) {
        ws.current.close();
      }
    };
  }, []);  // Empty dependency array ensures this runs once when the component mounts

  const setUserName = (name) => {
    setUsername(name);
    setIsUsernameSet(true);
  };

const sendMessage = () => {
  if (inputMessage.trim()) {
    const messageData = {
      username: username,
      message: inputMessage,
    };

    // Check if WebSocket is open before sending the message
    if (ws.current && ws.current.readyState === WebSocket.OPEN) {
      // Send the message to the WebSocket server
      ws.current.send(JSON.stringify(messageData));
      setInputMessage(''); // Clear the input field
    } else {
      console.error('WebSocket is not open. ReadyState:', ws.current.readyState);
      // Optionally, retry or notify the user about the closed connection
    }
  }
};

  return (
    <div className="chat-container">
      <div className="chat-box">
        {!isUsernameSet ? (
          <div className="username-container">
            <input
              type="text"
              placeholder="Enter your username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
            <button onClick={() => setUserName(username)}>Set Username</button>
          </div>
        ) : (
          <div className="messages">
            {/* Display all messages in the chat */}
            {messages.map((msg, index) => (
              <div key={index} className="message">
                <strong>{msg.username}:</strong> {msg.message}
              </div>
            ))}
          </div>
        )}
        {isUsernameSet && (
          <div className="input-container">
            <input
              type="text"
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              placeholder="Type a message"
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  sendMessage();
                }
              }}
            />
            <button onClick={sendMessage}>Send</button>
          </div>
        )}
      </div>
    </div>
  )
}

export default App
