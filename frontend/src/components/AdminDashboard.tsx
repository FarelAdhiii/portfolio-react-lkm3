import { useState, useEffect, type ChangeEvent, type FormEvent } from 'react';
import { useAuth } from '../context/AuthContext';
import type { Project, ContactMessage } from '../types';

interface AdminDashboardProps {
  projects: Project[];
  onRefreshProjects: () => Promise<void> | void;
}

export const AdminDashboard = ({
  projects,
  onRefreshProjects,
}: AdminDashboardProps) => {
  const { token } = useAuth();
  const [activeTab, setActiveTab] = useState<'projects' | 'messages'>('projects');
  const [messages, setMessages] = useState<ContactMessage[]>([]);

  const [title, setTitle] = useState<string>('');
  const [description, setDescription] = useState<string>('');
  const [image, setImage] = useState<string>('');
  const [githubUrl, setGithubUrl] = useState<string>('');
  const [demoUrl, setDemoUrl] = useState<string>('');
  const [techInput, setTechInput] = useState<string>('');
  const [feedback, setFeedback] = useState<string>('');

  const getProjectTechs = (project: Project): string[] =>
    project.Techs?.map((t) => t.name) ??
    project.Teches?.map((t) => t.name) ??
    project.stack ??
    [];

  const fetchMessages = async () => {
    if (!token) return;
    const res = await fetch('http://localhost:5000/api/messages', {
      headers: { Authorization: `Bearer ${token}` },
    });
    if (res.ok) {
      const data: ContactMessage[] = await res.json();
      setMessages(data);
    }
  };

  useEffect(() => {
    if (token) {
      void fetchMessages();
    }
  }, [token]);

  const handleTitleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setTitle(e.target.value);
  };

  const handleDescriptionChange = (e: ChangeEvent<HTMLTextAreaElement>) => {
    setDescription(e.target.value);
  };

  const handleImageChange = (e: ChangeEvent<HTMLInputElement>) => {
    setImage(e.target.value);
  };

  const handleGithubUrlChange = (e: ChangeEvent<HTMLInputElement>) => {
    setGithubUrl(e.target.value);
  };

  const handleDemoUrlChange = (e: ChangeEvent<HTMLInputElement>) => {
    setDemoUrl(e.target.value);
  };

  const handleTechInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    setTechInput(e.target.value);
  };

  const handleAddProject = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFeedback('');

    const techNames: string[] = techInput
      .split(',')
      .map((item) => item.trim())
      .filter(Boolean);

    const res = await fetch('http://localhost:5000/api/projects', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        title,
        description,
        image,
        github_url: githubUrl,
        demo_url: demoUrl || null,
        techNames,
      }),
    });

    if (res.ok) {
      setTitle('');
      setDescription('');
      setGithubUrl('');
      setDemoUrl('');
      setTechInput('');
      setFeedback('Proyek berhasil ditambahkan.');
      await onRefreshProjects();
    } else {
      const errData = (await res.json().catch(() => ({}))) as { error?: string };
      setFeedback(errData.error || 'Gagal menambahkan proyek.');
    }
  };

  const handleDeleteProject = async (id?: number) => {
    if (!id) return;
    const res = await fetch(`http://localhost:5000/api/projects/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    });
    if (res.ok) {
      await onRefreshProjects();
    }
  };

  const handleDeleteMessage = async (id: number) => {
    const res = await fetch(`http://localhost:5000/api/messages/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    });
    if (res.ok) {
      await fetchMessages();
    }
  };

  return (
    <section className="admin-dashboard">
      <div className="admin-dashboard-header">
        <h2>Admin Dashboard</h2>
      </div>

      <div className="admin-tabs">
        <button
          type="button"
          onClick={() => setActiveTab('projects')}
          className={activeTab === 'projects' ? 'btn-primary' : 'btn-secondary'}
        >
          Kelola Proyek ({projects.length})
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('messages')}
          className={activeTab === 'messages' ? 'btn-primary' : 'btn-secondary'}
        >
          Pesan Masuk ({messages.length})
        </button>
      </div>

      {activeTab === 'projects' ? (
        <div>
          <form onSubmit={handleAddProject} className="admin-form">
            <h3>Tambah Proyek Baru</h3>
            {feedback && <p className="admin-feedback">{feedback}</p>}
            <input
              placeholder="Judul Proyek"
              value={title}
              onChange={handleTitleChange}
              required
            />
            <textarea
              placeholder="Deskripsi"
              value={description}
              onChange={handleDescriptionChange}
              required
            />
            <input
              placeholder="URL Gambar (mis. /image/app.png)"
              value={image}
              onChange={handleImageChange}
            />
            <input
              placeholder="GitHub URL"
              value={githubUrl}
              onChange={handleGithubUrlChange}
            />
            <input
              placeholder="Demo URL (opsional)"
              value={demoUrl}
              onChange={handleDemoUrlChange}
            />
            <input
              placeholder="Teknologi (pisahkan koma: React, Tailwind, MySQL)"
              value={techInput}
              onChange={handleTechInputChange}
            />
            <button type="submit" className="btn-primary">
              Simpan Proyek
            </button>
          </form>

          <div className="admin-list">
            {projects.map((project, idx) => {
              const techs = getProjectTechs(project);
              return (
                <div key={project.id ?? idx} className="admin-item">
                  <div>
                    <strong>{project.title}</strong>
                    <p>{project.description}</p>
                    <small>
                      Techs: {techs.length > 0 ? techs.join(', ') : '-'}
                    </small>
                  </div>
                  {project.id && (
                    <button
                      type="button"
                      onClick={() => handleDeleteProject(project.id)}
                      className="btn-danger"
                    >
                      Hapus
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        <div className="admin-list">
          {messages.length === 0 && <p>Belum ada pesan masuk.</p>}
          {messages.map((msg) => (
            <div key={msg.id} className="admin-item">
              <div>
                <strong>{msg.name}</strong>{' '}
                <span className="admin-meta">({msg.email})</span>
                <p>{msg.message}</p>
                <small>
                  {new Date(msg.createdAt).toLocaleString('id-ID')}
                </small>
              </div>
              <button
                type="button"
                onClick={() => handleDeleteMessage(msg.id)}
                className="btn-danger"
              >
                Hapus
              </button>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};