import { useState } from 'react';
import { useProjects } from '../hooks/useData';
import Loading from '../components/Loading';
import ErrorMessage from '../components/ErrorMessage';
import type { Project } from '../types';

const ProjectsPage = () => {
  const { projects, loading, error } = useProjects();
  const [filter, setFilter] = useState<string>('all');

  const categories = [
    { value: 'all', label: 'Todos' },
    { value: 'fullstack', label: 'Full Stack' },
    { value: 'frontend', label: 'Frontend' },
    { value: 'backend', label: 'Backend' },
    { value: 'mobile', label: 'Mobile' }
  ];

  const filteredProjects = filter === 'all' 
    ? projects 
    : projects.filter(project => project.category === filter);

  if (loading) {
    return <Loading message="Carregando projetos..." />;
  }

  if (error) {
    return <ErrorMessage message={error} />;
  }

  return (
    <div className="container">
      <section className="section">
        <h1>Meus Projetos</h1>
        <p style={{ fontSize: '1.1rem', marginBottom: '2rem' }}>
          Aqui estão alguns dos projetos que desenvolvi. Cada um representa um desafio único
          e uma oportunidade de aprendizado.
        </p>

        {/* Filtros */}
        <div style={{ marginBottom: '2rem' }}>
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
            {categories.map(category => (
              <button
                key={category.value}
                onClick={() => setFilter(category.value)}
                className={`btn ${filter === category.value ? 'btn-primary' : 'btn-outline'}`}
                style={{ fontSize: '12px', padding: '8px 16px' }}
              >
                {category.label}
              </button>
            ))}
          </div>
        </div>

        {/* Grid de Projetos */}
        {filteredProjects.length > 0 ? (
          <div className="grid grid-2">
            {filteredProjects.map((project: Project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        ) : (
          <div style={{ textAlign: 'center', padding: '2rem' }}>
            <p>Nenhum projeto encontrado para esta categoria.</p>
          </div>
        )}
      </section>
    </div>
  );
};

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
          height: '250px', 
          objectFit: 'cover',
          borderRadius: '4px',
          marginBottom: '1rem'
        }}
      />
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.5rem' }}>
        <h3>{project.title}</h3>
        {project.featured && (
          <span 
            style={{ 
              background: 'var(--gradient-secondary)', 
              color: 'white', 
              padding: '2px 8px', 
              borderRadius: '12px', 
              fontSize: '10px',
              fontWeight: 'bold'
            }}
          >
            DESTAQUE
          </span>
        )}
      </div>
      <p style={{ marginBottom: '1rem' }}>{project.description}</p>
      
      <div style={{ marginBottom: '1rem' }}>
        <strong>Tecnologias:</strong>
        <div style={{ marginTop: '0.5rem' }}>
          {project.technologies.map(tech => (
            <span key={tech} className="tech-tag">{tech}</span>
          ))}
        </div>
      </div>

      <div style={{ marginBottom: '1rem' }}>
        <strong>Categoria:</strong> 
        <span style={{ 
          marginLeft: '0.5rem',
          background: 'var(--bg-primary)',
          padding: '2px 8px',
          borderRadius: '4px',
          fontSize: '12px'
        }}>
          {project.category}
        </span>
      </div>

      <div style={{ marginBottom: '1rem' }}>
        <strong>Data:</strong> {new Date(project.createdAt).toLocaleDateString('pt-BR')}
      </div>

      <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
        <a 
          href={project.githubUrl} 
          target="_blank" 
          rel="noopener noreferrer"
          className="btn btn-outline"
          style={{ fontSize: '12px', padding: '8px 16px' }}
        >
          Ver Código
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

export default ProjectsPage;
