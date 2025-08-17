import { useState } from 'react';
import { useProjects, useSkills, useExperience } from '../hooks/useData';
import { projectsApi, skillsApi, experienceApi } from '../services/api';
import Loading from '../components/Loading';
import ErrorMessage from '../components/ErrorMessage';
import type { Project, Skill, Experience } from '../types';

const AdminPage = () => {
  const { projects, loading: projectsLoading, error: projectsError } = useProjects();
  const { skills, loading: skillsLoading, error: skillsError } = useSkills();
  const { experience, loading: expLoading, error: expError } = useExperience();
  
  const [activeTab, setActiveTab] = useState<'projects' | 'skills' | 'experience'>('projects');

  // Função para forçar atualização dos dados
  const refreshData = () => {
    window.location.reload(); // Reload simples para garantir que os dados sejam atualizados
  };

  // Verificar se está em ambiente de desenvolvimento
  if (!import.meta.env.DEV) {
    return (
      <div className="container">
        <section className="section">
          <div className="error">
            Acesso negado: Esta página só está disponível em ambiente de desenvolvimento.
          </div>
        </section>
      </div>
    );
  }

  if (projectsLoading || skillsLoading || expLoading) {
    return <Loading message="Carregando painel administrativo..." />;
  }

  if (projectsError || skillsError || expError) {
    return <ErrorMessage message={projectsError || skillsError || expError || 'Erro desconhecido'} />;
  }

  return (
    <div className="container">
      <section className="section">
        <h1>Painel Administrativo</h1>
        <div className="admin-panel">
          <p>⚠️ Esta página está disponível apenas em modo de desenvolvimento.</p>
          <p>Use esta interface para gerenciar o conteúdo do seu portfólio.</p>
        </div>

        {/* Tabs */}
        <div style={{ marginBottom: '2rem' }}>
          <div style={{ display: 'flex', gap: '0.5rem', borderBottom: '2px solid var(--border-color)' }}>
            {(['projects', 'skills', 'experience'] as const).map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`btn ${activeTab === tab ? 'btn-primary' : 'btn-outline'}`}
                style={{ 
                  borderRadius: '4px 4px 0 0',
                  marginBottom: '-2px'
                }}
              >
                {tab === 'projects' && 'Projetos'}
                {tab === 'skills' && 'Habilidades'}
                {tab === 'experience' && 'Experiência'}
              </button>
            ))}
          </div>
        </div>

        {/* Conteúdo das Tabs */}
        {activeTab === 'projects' && <ProjectsAdmin projects={projects} onUpdate={refreshData} />}
        {activeTab === 'skills' && <SkillsAdmin skills={skills} onUpdate={refreshData} />}
        {activeTab === 'experience' && <ExperienceAdmin experience={experience} onUpdate={refreshData} />}
      </section>
    </div>
  );
};

// Componente para administrar projetos
interface ProjectsAdminProps {
  projects: Project[];
  onUpdate: () => void;
}

const ProjectsAdmin = ({ projects, onUpdate }: ProjectsAdminProps) => {
  const [isAdding, setIsAdding] = useState(false);
  const [editingProject, setEditingProject] = useState<Project | null>(null);

  const handleDelete = async (id: number) => {
    if (confirm('Tem certeza que deseja excluir este projeto?')) {
      try {
        await projectsApi.delete(id);
        onUpdate();
      } catch (error) {
        alert('Erro ao excluir projeto');
      }
    }
  };

  const handleEdit = (project: Project) => {
    setEditingProject(project);
    setIsAdding(false);
  };

  const handleCancelEdit = () => {
    setEditingProject(null);
    setIsAdding(false);
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
        <h2>Gerenciar Projetos ({projects.length})</h2>
        <button 
          onClick={() => {
            setIsAdding(!isAdding);
            setEditingProject(null);
          }}
          className="btn btn-secondary"
        >
          {isAdding ? 'Cancelar' : 'Adicionar Projeto'}
        </button>
      </div>

      {(isAdding || editingProject) && (
        <ProjectForm 
          project={editingProject}
          onCancel={handleCancelEdit}
          onSuccess={onUpdate}
        />
      )}

      <div className="grid grid-2">
        {projects.map(project => (
          <div key={project.id} className="card">
            <h3>{project.title}</h3>
            <p><strong>Categoria:</strong> {project.category}</p>
            <p><strong>Destaque:</strong> {project.featured ? 'Sim' : 'Não'}</p>
            <div style={{ marginTop: '1rem' }}>
              {project.technologies.map(tech => (
                <span key={tech} className="tech-tag">{tech}</span>
              ))}
            </div>
            <div style={{ display: 'flex', gap: '0.5rem', marginTop: '1rem' }}>
              <button 
                onClick={() => handleEdit(project)}
                className="btn btn-primary"
                style={{ fontSize: '12px', padding: '6px 12px' }}
              >
                Editar
              </button>
              <button 
                onClick={() => handleDelete(project.id)}
                className="btn btn-outline"
                style={{ fontSize: '12px', padding: '6px 12px' }}
              >
                Excluir
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// Componente para administrar habilidades
interface SkillsAdminProps {
  skills: Skill[];
  onUpdate: () => void;
}

const SkillsAdmin = ({ skills, onUpdate }: SkillsAdminProps) => {
  const [isAdding, setIsAdding] = useState(false);
  const [editingSkill, setEditingSkill] = useState<Skill | null>(null);

  const handleDelete = async (id: number) => {
    if (confirm('Tem certeza que deseja excluir esta habilidade?')) {
      try {
        await skillsApi.delete(id);
        onUpdate();
      } catch (error) {
        alert('Erro ao excluir habilidade');
      }
    }
  };

  const handleEdit = (skill: Skill) => {
    setEditingSkill(skill);
    setIsAdding(false);
  };

  const handleCancelEdit = () => {
    setEditingSkill(null);
    setIsAdding(false);
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
        <h2>Gerenciar Habilidades ({skills.length})</h2>
        <button 
          onClick={() => {
            setIsAdding(!isAdding);
            setEditingSkill(null);
          }}
          className="btn btn-secondary"
        >
          {isAdding ? 'Cancelar' : 'Adicionar Habilidade'}
        </button>
      </div>

      {(isAdding || editingSkill) && (
        <SkillForm 
          skill={editingSkill}
          onCancel={handleCancelEdit}
          onSuccess={onUpdate}
        />
      )}

      <div className="grid grid-3">
        {skills.map(skill => (
          <div key={skill.id} className="card">
            <h4>{skill.name}</h4>
            <p><strong>Categoria:</strong> {skill.category}</p>
            <div className="progress-bar" style={{ margin: '1rem 0' }}>
              <div 
                className="progress-fill"
                style={{ width: `${skill.level}%` }}
              ></div>
            </div>
            <p>{skill.level}%</p>
            <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.5rem' }}>
              <button 
                onClick={() => handleEdit(skill)}
                className="btn btn-primary"
                style={{ fontSize: '12px', padding: '6px 12px' }}
              >
                Editar
              </button>
              <button 
                onClick={() => handleDelete(skill.id)}
                className="btn btn-outline"
                style={{ fontSize: '12px', padding: '6px 12px' }}
              >
                Excluir
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// Componente para administrar experiência
interface ExperienceAdminProps {
  experience: Experience[];
  onUpdate: () => void;
}

const ExperienceAdmin = ({ experience, onUpdate }: ExperienceAdminProps) => {
  const [isAdding, setIsAdding] = useState(false);
  const [editingExperience, setEditingExperience] = useState<Experience | null>(null);

  const handleDelete = async (id: number) => {
    if (confirm('Tem certeza que deseja excluir esta experiência?')) {
      try {
        await experienceApi.delete(id);
        onUpdate();
      } catch (error) {
        alert('Erro ao excluir experiência');
      }
    }
  };

  const handleEdit = (exp: Experience) => {
    setEditingExperience(exp);
    setIsAdding(false);
  };

  const handleCancelEdit = () => {
    setEditingExperience(null);
    setIsAdding(false);
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
        <h2>Gerenciar Experiência ({experience.length})</h2>
        <button 
          onClick={() => {
            setIsAdding(!isAdding);
            setEditingExperience(null);
          }}
          className="btn btn-secondary"
        >
          {isAdding ? 'Cancelar' : 'Adicionar Experiência'}
        </button>
      </div>

      {(isAdding || editingExperience) && (
        <ExperienceForm 
          experience={editingExperience}
          onCancel={handleCancelEdit}
          onSuccess={onUpdate}
        />
      )}

      <div>
        {experience.map(exp => (
          <div key={exp.id} className="card">
            <h3>{exp.position}</h3>
            <h4 style={{ color: 'var(--secondary-color)' }}>{exp.company}</h4>
            <p><strong>Período:</strong> {exp.startDate} - {exp.endDate || 'Atual'}</p>
            <p>{exp.description}</p>
            <div style={{ marginTop: '1rem' }}>
              {exp.technologies.map(tech => (
                <span key={tech} className="tech-tag">{tech}</span>
              ))}
            </div>
            <div style={{ display: 'flex', gap: '0.5rem', marginTop: '1rem' }}>
              <button 
                onClick={() => handleEdit(exp)}
                className="btn btn-primary"
                style={{ fontSize: '12px', padding: '6px 12px' }}
              >
                Editar
              </button>
              <button 
                onClick={() => handleDelete(exp.id)}
                className="btn btn-outline"
                style={{ fontSize: '12px', padding: '6px 12px' }}
              >
                Excluir
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// Formulário para projetos
interface ProjectFormProps {
  project: Project | null;
  onCancel: () => void;
  onSuccess: () => void;
}

const ProjectForm = ({ project, onCancel, onSuccess }: ProjectFormProps) => {
  const [formData, setFormData] = useState({
    title: project?.title || '',
    description: project?.description || '',
    technologies: project?.technologies?.join(', ') || '',
    image: project?.image || 'https://via.placeholder.com/400x300',
    githubUrl: project?.githubUrl || '',
    liveUrl: project?.liveUrl || '',
    featured: project?.featured || false,
    category: project?.category || 'fullstack' as Project['category'],
    createdAt: project?.createdAt || new Date().toISOString().split('T')[0]
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const projectData = {
        ...formData,
        technologies: formData.technologies.split(',').map(tech => tech.trim()).filter(Boolean),
        liveUrl: formData.liveUrl || null
      };

      if (project) {
        await projectsApi.update(project.id, projectData);
      } else {
        await projectsApi.create(projectData);
      }

      onSuccess();
    } catch (error) {
      alert('Erro ao salvar projeto');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="card" style={{ marginBottom: '2rem' }}>
      <h3>{project ? 'Editar Projeto' : 'Adicionar Projeto'}</h3>
      <form onSubmit={handleSubmit}>
        <div style={{ display: 'grid', gap: '1rem', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))' }}>
          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>
              Título *
            </label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              required
              style={{
                width: '100%',
                padding: '8px',
                border: '2px solid var(--border-color)',
                borderRadius: '4px'
              }}
            />
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>
              Categoria *
            </label>
            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              required
              style={{
                width: '100%',
                padding: '8px',
                border: '2px solid var(--border-color)',
                borderRadius: '4px'
              }}
            >
              <option value="fullstack">Full Stack</option>
              <option value="frontend">Frontend</option>
              <option value="backend">Backend</option>
              <option value="mobile">Mobile</option>
            </select>
          </div>
        </div>

        <div style={{ marginTop: '1rem' }}>
          <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>
            Descrição *
          </label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            required
            rows={3}
            style={{
              width: '100%',
              padding: '8px',
              border: '2px solid var(--border-color)',
              borderRadius: '4px',
              resize: 'vertical'
            }}
          />
        </div>

        <div style={{ display: 'grid', gap: '1rem', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', marginTop: '1rem' }}>
          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>
              GitHub URL *
            </label>
            <input
              type="url"
              name="githubUrl"
              value={formData.githubUrl}
              onChange={handleChange}
              required
              style={{
                width: '100%',
                padding: '8px',
                border: '2px solid var(--border-color)',
                borderRadius: '4px'
              }}
            />
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>
              Live URL
            </label>
            <input
              type="url"
              name="liveUrl"
              value={formData.liveUrl}
              onChange={handleChange}
              style={{
                width: '100%',
                padding: '8px',
                border: '2px solid var(--border-color)',
                borderRadius: '4px'
              }}
            />
          </div>
        </div>

        <div style={{ marginTop: '1rem' }}>
          <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>
            Tecnologias (separadas por vírgula) *
          </label>
          <input
            type="text"
            name="technologies"
            value={formData.technologies}
            onChange={handleChange}
            required
            placeholder="React, Node.js, PostgreSQL"
            style={{
              width: '100%',
              padding: '8px',
              border: '2px solid var(--border-color)',
              borderRadius: '4px'
            }}
          />
        </div>

        <div style={{ display: 'grid', gap: '1rem', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', marginTop: '1rem' }}>
          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>
              URL da Imagem
            </label>
            <input
              type="url"
              name="image"
              value={formData.image}
              onChange={handleChange}
              style={{
                width: '100%',
                padding: '8px',
                border: '2px solid var(--border-color)',
                borderRadius: '4px'
              }}
            />
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>
              Data de Criação
            </label>
            <input
              type="date"
              name="createdAt"
              value={formData.createdAt}
              onChange={handleChange}
              style={{
                width: '100%',
                padding: '8px',
                border: '2px solid var(--border-color)',
                borderRadius: '4px'
              }}
            />
          </div>
        </div>

        <div style={{ marginTop: '1rem' }}>
          <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <input
              type="checkbox"
              name="featured"
              checked={formData.featured}
              onChange={handleChange}
            />
            <span style={{ fontWeight: 'bold' }}>Projeto em destaque</span>
          </label>
        </div>

        <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem' }}>
          <button
            type="submit"
            disabled={isSubmitting}
            className="btn btn-primary"
          >
            {isSubmitting ? 'Salvando...' : (project ? 'Atualizar' : 'Criar')}
          </button>
          <button
            type="button"
            onClick={onCancel}
            className="btn btn-outline"
          >
            Cancelar
          </button>
        </div>
      </form>
    </div>
  );
};

// Formulário para habilidades
interface SkillFormProps {
  skill: Skill | null;
  onCancel: () => void;
  onSuccess: () => void;
}

const SkillForm = ({ skill, onCancel, onSuccess }: SkillFormProps) => {
  const [formData, setFormData] = useState({
    name: skill?.name || '',
    level: skill?.level || 50,
    category: skill?.category || 'frontend' as Skill['category']
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'number' ? parseInt(value) : value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      if (skill) {
        await skillsApi.update(skill.id, formData);
      } else {
        await skillsApi.create(formData);
      }

      onSuccess();
    } catch (error) {
      alert('Erro ao salvar habilidade');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="card" style={{ marginBottom: '2rem' }}>
      <h3>{skill ? 'Editar Habilidade' : 'Adicionar Habilidade'}</h3>
      <form onSubmit={handleSubmit}>
        <div style={{ display: 'grid', gap: '1rem', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))' }}>
          <div>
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
                padding: '8px',
                border: '2px solid var(--border-color)',
                borderRadius: '4px'
              }}
            />
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>
              Categoria *
            </label>
            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              required
              style={{
                width: '100%',
                padding: '8px',
                border: '2px solid var(--border-color)',
                borderRadius: '4px'
              }}
            >
              <option value="frontend">Frontend</option>
              <option value="backend">Backend</option>
              <option value="database">Database</option>
              <option value="tools">Tools</option>
            </select>
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>
              Nível (%) *
            </label>
            <input
              type="number"
              name="level"
              value={formData.level}
              onChange={handleChange}
              required
              min="1"
              max="100"
              style={{
                width: '100%',
                padding: '8px',
                border: '2px solid var(--border-color)',
                borderRadius: '4px'
              }}
            />
          </div>
        </div>

        <div style={{ marginTop: '1rem' }}>
          <div className="progress-bar">
            <div 
              className="progress-fill"
              style={{ width: `${formData.level}%` }}
            ></div>
          </div>
          <p style={{ textAlign: 'center', marginTop: '0.5rem' }}>{formData.level}%</p>
        </div>

        <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem' }}>
          <button
            type="submit"
            disabled={isSubmitting}
            className="btn btn-primary"
          >
            {isSubmitting ? 'Salvando...' : (skill ? 'Atualizar' : 'Criar')}
          </button>
          <button
            type="button"
            onClick={onCancel}
            className="btn btn-outline"
          >
            Cancelar
          </button>
        </div>
      </form>
    </div>
  );
};

// Formulário para experiência
interface ExperienceFormProps {
  experience: Experience | null;
  onCancel: () => void;
  onSuccess: () => void;
}

const ExperienceForm = ({ experience, onCancel, onSuccess }: ExperienceFormProps) => {
  const [formData, setFormData] = useState({
    company: experience?.company || '',
    position: experience?.position || '',
    startDate: experience?.startDate || '',
    endDate: experience?.endDate || '',
    description: experience?.description || '',
    technologies: experience?.technologies?.join(', ') || ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const experienceData = {
        ...formData,
        endDate: formData.endDate || null,
        technologies: formData.technologies.split(',').map(tech => tech.trim()).filter(Boolean)
      };

      if (experience) {
        await experienceApi.update(experience.id, experienceData);
      } else {
        await experienceApi.create(experienceData);
      }

      onSuccess();
    } catch (error) {
      alert('Erro ao salvar experiência');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="card" style={{ marginBottom: '2rem' }}>
      <h3>{experience ? 'Editar Experiência' : 'Adicionar Experiência'}</h3>
      <form onSubmit={handleSubmit}>
        <div style={{ display: 'grid', gap: '1rem', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))' }}>
          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>
              Empresa *
            </label>
            <input
              type="text"
              name="company"
              value={formData.company}
              onChange={handleChange}
              required
              style={{
                width: '100%',
                padding: '8px',
                border: '2px solid var(--border-color)',
                borderRadius: '4px'
              }}
            />
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>
              Cargo *
            </label>
            <input
              type="text"
              name="position"
              value={formData.position}
              onChange={handleChange}
              required
              style={{
                width: '100%',
                padding: '8px',
                border: '2px solid var(--border-color)',
                borderRadius: '4px'
              }}
            />
          </div>
        </div>

        <div style={{ display: 'grid', gap: '1rem', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', marginTop: '1rem' }}>
          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>
              Data de Início *
            </label>
            <input
              type="month"
              name="startDate"
              value={formData.startDate}
              onChange={handleChange}
              required
              style={{
                width: '100%',
                padding: '8px',
                border: '2px solid var(--border-color)',
                borderRadius: '4px'
              }}
            />
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>
              Data de Fim (deixe vazio se atual)
            </label>
            <input
              type="month"
              name="endDate"
              value={formData.endDate}
              onChange={handleChange}
              style={{
                width: '100%',
                padding: '8px',
                border: '2px solid var(--border-color)',
                borderRadius: '4px'
              }}
            />
          </div>
        </div>

        <div style={{ marginTop: '1rem' }}>
          <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>
            Descrição *
          </label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            required
            rows={4}
            style={{
              width: '100%',
              padding: '8px',
              border: '2px solid var(--border-color)',
              borderRadius: '4px',
              resize: 'vertical'
            }}
          />
        </div>

        <div style={{ marginTop: '1rem' }}>
          <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>
            Tecnologias (separadas por vírgula) *
          </label>
          <input
            type="text"
            name="technologies"
            value={formData.technologies}
            onChange={handleChange}
            required
            placeholder="React, Node.js, PostgreSQL"
            style={{
              width: '100%',
              padding: '8px',
              border: '2px solid var(--border-color)',
              borderRadius: '4px'
            }}
          />
        </div>

        <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem' }}>
          <button
            type="submit"
            disabled={isSubmitting}
            className="btn btn-primary"
          >
            {isSubmitting ? 'Salvando...' : (experience ? 'Atualizar' : 'Criar')}
          </button>
          <button
            type="button"
            onClick={onCancel}
            className="btn btn-outline"
          >
            Cancelar
          </button>
        </div>
      </form>
    </div>
  );
};

export default AdminPage;
