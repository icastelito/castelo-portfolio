import { useProjects, useProfile } from '../hooks/useData';
import { Link } from 'react-router-dom';
import Loading from '../components/Loading';
import ErrorMessage from '../components/ErrorMessage';
import type { Project } from '../types';

const HomePage = () => {
  const { projects, loading: projectsLoading, error: projectsError } = useProjects();
  const { profile, loading: profileLoading, error: profileError } = useProfile();

  const featuredProjects = projects.filter(project => project.featured).slice(0, 3);

  if (projectsLoading || profileLoading) {
    return <Loading message="Carregando portfólio..." />;
  }

  if (projectsError || profileError) {
    return <ErrorMessage message={projectsError || profileError || 'Erro desconhecido'} />;
  }

  return (
    <>
      {/* Hero Section */}
      <section className="section">
        <div className="container">
          <div className="grid grid-2" style={{ alignItems: 'center' }}>
            <div>
              <h1>Olá, eu sou {profile?.name}</h1>
              <h3>{profile?.title}</h3>
              <p style={{ fontSize: '1.2rem', marginBottom: '2rem' }}>
                {profile?.bio}
              </p>
              <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                <Link to="/projects" className="btn btn-primary">
                  Ver Projetos
                </Link>
                <Link to="/contact" className="btn btn-outline">
                  Entre em Contato
                </Link>
                <a 
                  href={profile?.github} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="btn btn-secondary"
                >
                  GitHub
                </a>
              </div>
            </div>
            <div style={{ textAlign: 'center' }}>
              <img 
                src={profile?.avatar} 
                alt={profile?.name}
                style={{ 
                  maxWidth: '300px', 
                  width: '100%', 
                  borderRadius: '50%',
                  border: '4px solid var(--primary-color)',
                  boxShadow: '0 8px 16px var(--shadow-color)'
                }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Projetos em Destaque */}
      <section className="section section-alt">
        <div className="container">
          <h2>Projetos em Destaque</h2>
          {featuredProjects.length > 0 ? (
            <div className="grid grid-3">
              {featuredProjects.map((project: Project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          ) : (
            <p>Nenhum projeto em destaque encontrado.</p>
          )}
          <div style={{ textAlign: 'center', marginTop: '2rem' }}>
            <Link to="/projects" className="btn btn-primary">
              Ver Todos os Projetos
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section">
        <div className="container" style={{ textAlign: 'center' }}>
          <h2>Vamos trabalhar juntos?</h2>
          <p style={{ fontSize: '1.1rem', marginBottom: '2rem' }}>
            Estou sempre aberto a novos desafios e oportunidades de colaboração.
          </p>
          <Link to="/contact" className="btn btn-secondary">
            Entre em Contato
          </Link>
        </div>
      </section>
    </>
  );
};

// Componente auxiliar para os cards de projeto
interface ProjectCardProps {
  project: Project;
}

const ProjectCard = ({ project }: ProjectCardProps) => {
  return (
    <div className="card">
      <img 
        src={project.image} 
        alt={project.title}
        style={{ 
          width: '100%', 
          height: '200px', 
          objectFit: 'cover',
          borderRadius: '4px',
          marginBottom: '1rem'
        }}
      />
      <h3>{project.title}</h3>
      <p>{project.description}</p>
      <div style={{ marginBottom: '1rem' }}>
        {project.technologies.map(tech => (
          <span key={tech} className="tech-tag">{tech}</span>
        ))}
      </div>
      <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
        <a 
          href={project.githubUrl} 
          target="_blank" 
          rel="noopener noreferrer"
          className="btn btn-outline"
          style={{ fontSize: '12px', padding: '8px 16px' }}
        >
          GitHub
        </a>
        {project.liveUrl && (
          <a 
            href={project.liveUrl} 
            target="_blank" 
            rel="noopener noreferrer"
            className="btn btn-primary"
            style={{ fontSize: '12px', padding: '8px 16px' }}
          >
            Ver Demo
          </a>
        )}
      </div>
    </div>
  );
};

export default HomePage;
