import { useState } from 'react';
import './index.css';
import CVForm from './Components/CVForm';
import CVPreview from './Components/CVPreview';

function App() {
  
  const [showPreview, setShowPreview] = useState(false);
  const [bgColor] = useState('');
  const [cvData, setCvData] = useState({
    personalInfo: {
      fullName: '',
      email: '',
      phone: '',
      address: '',
      summary: ''
    },
    experience: [],
    education: [],
    skills: [],
    strengths: [],
    languages: [],
    hobbies: [],
    projects: [],
    achievements: []
  });

  const handlePersonalInfoChange = (e) => {
    const { name, value } = e.target;
    setCvData({
      ...cvData,
      personalInfo: { ...cvData.personalInfo, [name]: value }
    });
  };

  const handleExperienceChange = (id, e) => {
    const { name, value } = e.target;
    setCvData({
      ...cvData,
      experience: cvData.experience.map(exp => 
        exp.id === id ? { ...exp, [name]: value } : exp
      )
    });
  };

  const handleEducationChange = (id, e) => {
    const { name, value } = e.target;
    setCvData({
      ...cvData,
      education: cvData.education.map(edu => 
        edu.id === id ? { ...edu, [name]: value } : edu
      )
    });
  };

  const handleProjectChange = (id, e) => {
    const { name, value } = e.target;
    setCvData({
      ...cvData,
      projects: cvData.projects.map(proj => 
        proj.id === id ? { ...proj, [name]: value } : proj
      )
    });
  };

  const addExperience = () => {
    setCvData({
      ...cvData,
      experience: [...cvData.experience, { id: Date.now(), company: '', position: '', startDate: '', endDate: '', description: '' }]
    });
  };

  const addEducation = () => {
    setCvData({
      ...cvData,
      education: [...cvData.education, { id: Date.now(), school: '', degree: '', board: '', marks: '', passingyear: '' }]
    });
  };

  const handleGenericChange = (e) => {
    const { name, value } = e.target;
    setCvData({
      ...cvData,
      [name]: value
    });
  };

  const addSkill = (skill) => {
    if (skill.trim()) {
      setCvData({
        ...cvData,
        skills: [...cvData.skills, skill.trim()]
      });
    }
  };

  const removeSkill = (index) => {
    setCvData({
      ...cvData,
      skills: cvData.skills.filter((_, i) => i !== index)
    });
  };

  const addStrength = (strength) => {
    if (strength.trim()) {
      setCvData(prev => ({
        ...prev,
        strengths: [...prev.strengths, strength.trim()]
      }));
    }
  };

  const removeStrength = (index) => {
    setCvData(prev => ({
      ...prev,
      strengths: prev.strengths.filter((_, i) => i !== index)
    }));
  };

  const addLanguage = (language) => {
    if (language.trim()) {
      setCvData(prev => ({
        ...prev,
        languages: [...prev.languages, language.trim()]
      }));
    }
  };

  const removeLanguage = (index) => {
    setCvData(prev => ({
      ...prev,
      languages: prev.languages.filter((_, i) => i !== index)
    }));
  };

  const addHobby = (hobby) => {
    setCvData(prev => ({
      ...prev,
      hobbies: [...prev.hobbies, hobby]
    }));
  };

  const removeHobby = (index) => {
    setCvData(prev => ({
      ...prev,
      hobbies: prev.hobbies.filter((_, i) => i !== index)
    }));
  };

  const addProject = (project) => {
    setCvData(prev => ({
      ...prev,
      projects: [...prev.projects, project]
    }));
  };

  const removeProject = (index) => {
    setCvData(prev => ({
      ...prev,
      projects: prev.projects.filter((_, i) => i !== index)
    }));
  };

  const addAchievement = () => {
    setCvData(prev => ({
      ...prev,
      achievements: [
        ...prev.achievements,
        { id: Date.now(), title: '', project: '', year: '', issuer: '' }
      ]
    }));
  };

  const handleAchievementChange = (id, e) => {
    const { name, value } = e.target;

    setCvData(prev => ({
      ...prev,
      achievements: prev.achievements.map(a =>
        a.id === id ? { ...a, [name]: value } : a
      )
    }));
  };

  const generateSummary = () => {
    const positions = [...new Set(cvData.experience.map(e => e.position).filter(Boolean))];
    const expText = positions.length > 0 
      ? `Experienced ${positions.join(' and ')}` 
      : 'Dedicated and motivated professional';
    
    let summaryParts = [`${expText} with a strong track record of success.`];

    if (cvData.skills && cvData.skills.length > 0) {
      const skillsText = cvData.skills.length > 3 
        ? `${cvData.skills.slice(0, 3).join(', ')} and more` 
        : cvData.skills.join(' and ');
      summaryParts.push(`Possesses comprehensive expertise in ${skillsText}.`);
    }
    
    if (cvData.projects && cvData.projects.length > 0) {
      const projNames = cvData.projects.map(p => p.name).filter(Boolean);
      if (projNames.length > 0) {
        summaryParts.push(`Demonstrated ability to deliver impactful results through notable projects, including: ${projNames.join(', ')}.`);
      }
    }
    
    if (cvData.achievements && cvData.achievements.length > 0) {
      const achTitles = cvData.achievements.map(a => a.title).filter(Boolean);
      if (achTitles.length > 0) {
        summaryParts.push(`Recognized for key achievements such as: ${achTitles.join(', ')}.`);
      }
    }

    const finalSummary = summaryParts.join(' ');
    setCvData({
      ...cvData,
      personalInfo: {
        ...cvData.personalInfo,
        summary: finalSummary
      }
    });
  };

  return (
    <div className="relative min-h-screen overflow-hidden font-sans" style={bgColor ? { backgroundColor: bgColor } : {}}>

      {/* 🔥 Animated Gradient Base */}
      {!bgColor && <div className="fixed inset-0 animated-gradient -z-20"></div>}

      {/* 🔥 Floating Blobs */}
      <div className="blob blob1 -z-10"></div>
      <div className="blob blob2 -z-10"></div>
      <div className="blob blob3 -z-10"></div>

      <div className='w-full pt-8 relative'>
        <img src="./CV Logo.png" alt="CV Logo" className='absolute top-6 left-6 w-14 h-14 object-contain rounded-full' />
        <h1 className='text-3xl font-bold text-white font-serif text-center'>CV Maker</h1>
      </div>

      {/* 🔥 Content */}
      <div className="relative z-10">
        {!showPreview ? (
          <CVForm
            cvData={cvData}
            handlePersonalInfoChange={handlePersonalInfoChange}
            handleAchievementChange={handleAchievementChange}
            handleExperienceChange={handleExperienceChange}
            handleEducationChange={handleEducationChange}
            handleProjectChange={handleProjectChange}
            handleGenericChange={handleGenericChange}
            addExperience={addExperience}
            addEducation={addEducation}
            addProject={addProject}
            removeProject={removeProject}
            addLanguage={addLanguage}
            removeLanguage={removeLanguage}
            addStrength={addStrength}
            removeStrength={removeStrength}
            addHobby={addHobby}
            removeHobby={removeHobby}
            addSkill={addSkill}
            removeSkill={removeSkill}
            addAchievement={addAchievement}
            generateSummary={generateSummary}
            setShowPreview={setShowPreview}
          />
        ) : (
          <CVPreview cvData={cvData} setShowPreview={setShowPreview} />
        )}
      </div>
    </div>
  );
}

export default App;