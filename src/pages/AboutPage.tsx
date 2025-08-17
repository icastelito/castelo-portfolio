import { useProfile, useSkills, useExperience } from '../hooks/useData';
import Loading from '../components/Loading';
import ErrorMessage from '../components/ErrorMessage';
import type { Skill, Experience } from '../types';

const AboutPage = () => {
  const { profile, loading: profileLoading, error: profileError } = useProfile();
  const { skills, loading: skillsLoading, error: skillsError } = useSkills();
  const { experience, loading: expLoading, error: expError } = useExperience();

  if (profileLoading || skillsLoading || expLoading) {
    return <Loading message="Carregando informações..." />;
  }

  if (profileError || skillsError || expError) {
    return <ErrorMessage message={profileError || skillsError || expError || 'Erro desconhecido'} />;
  }

  const skillsByCategory = skills.reduce((acc, skill) => {
    if (!acc[skill.category]) {
      acc[skill.category] = [];
    }
    acc[skill.category].push(skill);
    return acc;
  }, {} as Record<string, Skill[]>);

  return (
    <div className="container">
      <section className="section">
        <h1>Sobre Mim</h1>
        
        {/* Perfil */}
        <div className="grid grid-2" style={{ alignItems: 'center', marginBottom: '3rem' }}>
          <div>
            <h2>Quem sou eu</h2>
            <p style={{ fontSize: '1.1rem', lineHeight: '1.8' }}>{profile?.bio}</p>
            <div style={{ marginTop: '1.5rem' }}>
              <p><strong>Localização:</strong> {profile?.location}</p>
              <p><strong>Email:</strong> {profile?.email}</p>
              <p><strong>Telefone:</strong> {profile?.phone}</p>
            </div>
            <div style={{ marginTop: '1.5rem', display: 'flex', gap: '1rem' }}>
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
      </section>

      {/* Habilidades */}
      <section className="section section-alt">
        <div className="container">
          <h2>Habilidades Técnicas</h2>
          {Object.entries(skillsByCategory).map(([category, categorySkills]) => (
            <div key={category} style={{ marginBottom: '2rem' }}>
              <h3 style={{ 
                textTransform: 'capitalize', 
                marginBottom: '1rem',
                color: 'var(--secondary-color)'
              }}>
                {category}
              </h3>
              <div className="grid grid-2">
                {categorySkills.map((skill: Skill) => (
                  <SkillBar key={skill.id} skill={skill} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Experiência */}
      <section className="section">
        <div className="container">
          <h2>Experiência Profissional</h2>
          <div style={{ maxWidth: '800px' }}>
            {experience.map((exp: Experience) => (
              <ExperienceCard key={exp.id} experience={exp} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

interface SkillBarProps {
  skill: Skill;
}

const SkillBar = ({ skill }: SkillBarProps) => {
  return (
    <div style={{ marginBottom: '1rem' }}>
      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        marginBottom: '0.5rem' 
      }}>
        <span style={{ fontWeight: 'bold' }}>{skill.name}</span>
        <span>{skill.level}%</span>
      </div>
      <div className="progress-bar">
        <div 
          className="progress-fill"
          style={{ width: `${skill.level}%` }}
        ></div>
      </div>
    </div>
  );
};

interface ExperienceCardProps {
  experience: Experience;
}

const ExperienceCard = ({ experience }: ExperienceCardProps) => {
  const formatDate = (dateString: string) => {
    const [year, month] = dateString.split('-');
    const monthNames = [
      'Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun',
      'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'
    ];
    return `${monthNames[parseInt(month) - 1]} ${year}`;
  };

  const startDate = formatDate(experience.startDate);
  const endDate = experience.endDate ? formatDate(experience.endDate) : 'Atual';

  return (
    <div className="card" style={{ marginBottom: '1.5rem' }}>
      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'flex-start',
        marginBottom: '1rem'
      }}>
        <div>
          <h3>{experience.position}</h3>
          <h4 style={{ color: 'var(--secondary-color)', margin: '0.5rem 0' }}>
            {experience.company}
          </h4>
        </div>
        <span style={{ 
          background: 'var(--bg-primary)',
          padding: '4px 12px',
          borderRadius: '16px',
          fontSize: '12px',
          fontWeight: 'bold',
          whiteSpace: 'nowrap'
        }}>
          {startDate} - {endDate}
        </span>
      </div>
      
      <p style={{ marginBottom: '1rem' }}>{experience.description}</p>
      
      <div>
        <strong>Tecnologias utilizadas:</strong>
        <div style={{ marginTop: '0.5rem' }}>
          {experience.technologies.map(tech => (
            <span key={tech} className="tech-tag">{tech}</span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
