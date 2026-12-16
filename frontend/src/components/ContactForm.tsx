import { useState, type ChangeEvent, type FormEvent } from 'react';
import { API_URL } from '../config/api';

export const ContactForm = () => {
  const [name, setName] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [message, setMessage] = useState<string>('');
  const [status, setStatus] = useState<string>('');

  const handleNameChange = (e: ChangeEvent<HTMLInputElement>) => {
    setName(e.target.value);
  };

  const handleEmailChange = (e: ChangeEvent<HTMLInputElement>) => {
    setEmail(e.target.value);
  };

  const handleMessageChange = (e: ChangeEvent<HTMLTextAreaElement>) => {
    setMessage(e.target.value);
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('Mengirim...');

    const payload = {
      name: name.trim(),
      email: email.trim(),
      message: message.trim(),
    };

    try {
      const res = await fetch(`${API_URL}/api/messages`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = (await res.json().catch(() => null)) as
        | { error?: string; message?: string }
        | null;

      if (!res.ok) {
        setStatus(data?.error || data?.message || `Gagal mengirim pesan (${res.status}).`);
        return;
      }

      setStatus('Pesan berhasil terkirim!');
      setName('');
      setEmail('');
      setMessage('');
    } catch {
      setStatus('Gagal mengirim pesan.');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="contact-form">
      <input
        type="text"
        placeholder="Nama"
        value={name}
        onChange={handleNameChange}
        required
      />
      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={handleEmailChange}
        required
      />
      <textarea
        placeholder="Pesan Anda"
        value={message}
        onChange={handleMessageChange}
        required
      />
      <button type="submit" className="btn-primary">
        Kirim Pesan
      </button>
      {status && <p>{status}</p>}
    </form>
  );
};