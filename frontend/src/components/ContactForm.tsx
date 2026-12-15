import { useState, type ChangeEvent, type FormEvent } from 'react';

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
    try {
      const res = await fetch('http://localhost:5000/api/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, message }),
      });
      if (!res.ok) throw new Error();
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