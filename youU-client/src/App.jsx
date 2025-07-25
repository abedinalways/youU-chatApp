import { Button, Input } from '@headlessui/react';
import React, { useEffect, useState } from 'react';
import io from 'socket.io-client';
import clsx from 'clsx';
const socket= io('http://localhost:5000')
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
    <div className="flex flex-col justify-center px-20 items-center mx-auto py-15 text-2xl bg-red-400 shadow-2xl border border-red-900 rounded-2xl">
      <h1 className="text-5xl m-10">youU-chat</h1>
      <Input
        className={clsx(
          'mt-3 block  rounded-lg border-none bg-white/5 px-3 py-1.5 text-sm/6 text-white',
          'focus:not-data-focus:outline-none data-focus:outline-2 data-focus:-outline-offset-2 data-focus:outline-white/25'
        )}
        type="text"
        value={messageInput}
        placeholder="type your message"
        onChange={e => setMessageInput(e.target.value)}
      />
      <Button className="inline-flex items-center gap-2 rounded-md bg-gray-700 px-3 py-1.5 text-sm/6 font-semibold text-white shadow-inner shadow-white/10 focus:not-data-focus:outline-none data-focus:outline data-focus:outline-white data-hover:bg-gray-600 data-open:bg-gray-700"
      onClick={sendMessage}
      >
        Send
      </Button>
      <section>
        {messages.map((message, index) => (
          <div key={index}>{message}</div>
        ))}
      </section>
    </div>
  );
};

export default App;