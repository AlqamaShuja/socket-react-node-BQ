import io from 'socket.io-client';
import './App.css'
import { useEffect, useState } from 'react';

function App() {
  const [name, setName] = useState("");
  const [newMessage, setNewMessage] = useState("");
  const [allMessage, setAllMessage] = useState([]);
  const [socket, setSocket] = useState(null);

  // let socket;
  
  const connectSocket = () => {
    let socketConn = io('http://localhost:5005', {
      auth: {
        userName: name
      }
    });

    socketConn.emit("connection", "my-data", () => {
      console.log("testinggg");
    });

    setSocket(socketConn)
  }

  useEffect(() => {
    if(socket){
      socket.on("messageReceived", (message) => {
        console.log(message);
        setAllMessage(prev => [...prev, message])
      })
    }
    // socket.emit("connection", "anscjsanc", () => {
    //   console.log("testinggg");
    // })
  }, [socket])

  const handleSendMessage = () => {
    if(newMessage.length === 0) return;

    socket.emit("newMessage", newMessage, () => {
      console.log("Message send to backend");
    })
  }

  return (
    <>
      Testing socket.io {name}
      <br />
      <input placeholder='Enter Your Name' onChange={(e) => setName(e.target.value)} />
      <button onClick={connectSocket}>Send Connection Request</button>

      <br />
      <br />

      <input placeholder='Enter Message' onChange={(e) => setNewMessage(e.target.value)} />
      <button onClick={handleSendMessage}>Send Message</button>

      <div style={{ border: '2px solid red', background: 'gray', }}>
        {allMessage.map((mess, i) => <p key={mess + i}>{mess}</p>)}
      </div>
    </>
  )
}

export default App
