import { Message } from '../types/Message';

const BASE_URL = 'http://146.185.154.90:8000/messages';

export const getMessages = async (datetime?: string): Promise<Message[]> => {
  const url = datetime
    ? `${BASE_URL}?datetime=${encodeURIComponent(datetime)}`
    : BASE_URL;

  const response = await fetch(url);
  return response.json();
};

export const sendMessage = async (message: string, author: string): Promise<void> => {
  const data = new URLSearchParams();
  data.set('message', message);
  data.set('author', author);

  await fetch(BASE_URL, {
    method: 'POST',
    body: data,
  });
};
