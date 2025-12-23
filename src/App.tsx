import { useEffect, useRef, useState } from 'react';
import { getMessages, sendMessage } from './api/messages';
import { Message } from './types/Message';

const AUTHOR = 'Alikhan';

const App = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [text, setText] = useState('');
  const intervalRef = useRef<number | null>(null);

  const loadMessages = async () => {
    const lastDate = messages[messages.length - 1]?.datetime;
    const newMessages = await getMessages(lastDate);

    if (newMessages.length > 0) {
      setMessages(prev => [...prev, ...newMessages]);
    }
  };

  useEffect(() => {
    loadMessages();

    intervalRef.current = window.setInterval(() => {
      loadMessages();
    }, 3000);

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;

    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }

    await sendMessage(text, AUTHOR);
    setText('');

    await loadMessages();

    intervalRef.current = window.setInterval(() => {
      loadMessages();
    }, 3000);
  };

  return (
    <div style={{ maxWidth: 600, margin: '20px auto' }}>
      <h2>Чат</h2>

      <div style={{
        border: '1px solid #ccc',
        padding: 10,
        height: 400,
        overflowY: 'auto',
        marginBottom: 10
      }}>
        {messages.map(msg => (
          <div key={msg._id} style={{ marginBottom: 8 }}>
            <b>{msg.author}</b>{' '}
            <small>{new Date(msg.datetime).toLocaleTimeString()}</small>
            <div>{msg.message}</div>
          </div>
        ))}
      </div>

      <form onSubmit={handleSubmit} style={{ display: 'flex', gap: 8 }}>
        <input
          value={text}
          onChange={e => setText(e.target.value)}
          placeholder="Введите сообщение"
          style={{ flex: 1 }}
        />
        <button type="submit">Отправить</button>
      </form>
    </div>
  );
};

export default App;
