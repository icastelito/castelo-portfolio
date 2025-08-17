import { useState } from 'react';
import { useProfile } from '../hooks/useData';
import Loading from '../components/Loading';
import ErrorMessage from '../components/ErrorMessage';

const ContactPage = () => {
  const { profile, loading, error } = useProfile();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simular envio do formulário
    setTimeout(() => {
      setSubmitMessage('Mensagem enviada com sucesso! Obrigado pelo contato.');
      setFormData({ name: '', email: '', subject: '', message: '' });
      setIsSubmitting(false);
    }, 2000);
  };

  if (loading) {
    return <Loading message="Carregando informações de contato..." />;
  }

  if (error) {
    return <ErrorMessage message={error} />;
  }

  return (
    <div className="container">
      <section className="section">
        <h1>Entre em Contato</h1>
        <p style={{ fontSize: '1.1rem', marginBottom: '3rem' }}>
          Estou sempre aberto a novas oportunidades e colaborações. 
          Entre em contato comigo através do formulário abaixo ou pelos canais diretos.
        </p>

        <div className="grid grid-2">
          {/* Informações de Contato */}
          <div>
            <h2>Informações de Contato</h2>
            <div className="card">
              <h3>Contato Direto</h3>
              <p><strong>📧 Email:</strong> {profile?.email}</p>
              <p><strong>📱 Telefone:</strong> {profile?.phone}</p>
              <p><strong>📍 Localização:</strong> {profile?.location}</p>
              
              <h3 style={{ marginTop: '2rem' }}>Redes Sociais</h3>
              <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginTop: '1rem' }}>
                <a 
                  href={profile?.linkedin} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="btn btn-primary"
                >
                  LinkedIn
                </a>
                <a 
                  href={profile?.github} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="btn btn-outline"
                >
                  GitHub
                </a>
                {profile?.website && (
                  <a 
                    href={profile.website} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="btn btn-secondary"
                  >
                    Website
                  </a>
                )}
              </div>
            </div>

            <div className="card">
              <h3>Horário de Resposta</h3>
              <p>🕐 <strong>Segunda a Sexta:</strong> 9h às 18h</p>
              <p>📧 <strong>Email:</strong> Resposta em até 24h</p>
              <p>💬 <strong>LinkedIn:</strong> Resposta em algumas horas</p>
            </div>
          </div>

          {/* Formulário de Contato */}
          <div>
            <h2>Envie uma Mensagem</h2>
            <div className="card">
              {submitMessage && (
                <div style={{ 
                  background: '#e8f5e8', 
                  color: '#2e7d32', 
                  padding: '1rem', 
                  borderRadius: '4px',
                  marginBottom: '1rem',
                  border: '2px solid #4caf50'
                }}>
                  {submitMessage}
                </div>
              )}
              
              <form onSubmit={handleSubmit}>
                <div style={{ marginBottom: '1rem' }}>
                  <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>
                    Nome *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    style={{
                      width: '100%',
                      padding: '12px',
                      border: '2px solid var(--border-color)',
                      borderRadius: '4px',
                      fontSize: '16px',
                      transition: 'border-color 0.3s ease'
                    }}
                  />
                </div>

                <div style={{ marginBottom: '1rem' }}>
                  <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>
                    Email *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    style={{
                      width: '100%',
                      padding: '12px',
                      border: '2px solid var(--border-color)',
                      borderRadius: '4px',
                      fontSize: '16px',
                      transition: 'border-color 0.3s ease'
                    }}
                  />
                </div>

                <div style={{ marginBottom: '1rem' }}>
                  <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>
                    Assunto *
                  </label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    placeholder="Ex: Proposta de trabalho, Colaboração, Dúvidas..."
                    style={{
                      width: '100%',
                      padding: '12px',
                      border: '2px solid var(--border-color)',
                      borderRadius: '4px',
                      fontSize: '16px',
                      transition: 'border-color 0.3s ease'
                    }}
                  />
                </div>

                <div style={{ marginBottom: '1.5rem' }}>
                  <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>
                    Mensagem *
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={6}
                    placeholder="Descreva sua mensagem aqui..."
                    style={{
                      width: '100%',
                      padding: '12px',
                      border: '2px solid var(--border-color)',
                      borderRadius: '4px',
                      fontSize: '16px',
                      resize: 'vertical',
                      transition: 'border-color 0.3s ease'
                    }}
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn btn-primary"
                  style={{ 
                    width: '100%',
                    opacity: isSubmitting ? 0.7 : 1,
                    cursor: isSubmitting ? 'not-allowed' : 'pointer'
                  }}
                >
                  {isSubmitting ? 'Enviando...' : 'Enviar Mensagem'}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;
