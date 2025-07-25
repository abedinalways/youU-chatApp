import { Button, Input } from '@headlessui/react';
import React, { useEffect, useState } from 'react';
import io from 'socket.io-client';
const socket= io('http://localhost:3000')
const App = () => {
  const [messages, setMessage] = useState([]);
  const [messageInput, setMessageInput] = useState('');
  useEffect(() => {
    socket.on('message', (message) => {
      setMessage([...messages, message])
    })

    return () => {
      socket.off('message')
    }
  }, [messages]);

  const sendMessage = () => {
    if (messageInput.trim !== ''){
      socket.emit('message', messageInput);
      setMessageInput('');
   }
 }

  return (
    <div>
      <h1>youU-chat</h1>
      <Input type='text' value={messageInput} placeholder='type your message'
      onChange={(e)=>setMessageInput(e.target.value)}
      />
      <Button onClick={sendMessage}>Send Message</Button>
      <section>
        {
          messages.map((message, index) => (
            <div key={index}>
              {message}
            </div>
          ))
        }
      </section>
    </div>
  );
};

export default App;