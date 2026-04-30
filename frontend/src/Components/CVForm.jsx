import { useState } from 'react';

function CVForm({
  cvData,
  handlePersonalInfoChange,
  handleExperienceChange,
  handleEducationChange,
  handleAchievementChange,
  addLanguage,
  removeLanguage,
  addSkill,
  removeSkill,
  addStrength,
  removeStrength,
  addProject,
  removeProject,
  addAchievement,
  addHobby,
  removeHobby,
  addExperience,
  addEducation,
  generateSummary,
  isGenerating,
  setShowPreview
}) {
  const [skillInput, setSkillInput] = useState('');
  const [languageInput, setLanguageInput] = useState('');
  const [strengthInput, setStrengthInput] = useState('');
  const [projectName, setProjectName] = useState('');
  const [projectTech, setProjectTech] = useState('');
  const [hobbyInput, setHobbyInput] = useState('');

  const handleAddHobbyClick = () => {
    if (hobbyInput.trim()) {
      addHobby(hobbyInput);
      setHobbyInput('');
    }
  };

  const handleAddSkillClick = () => {
    if (skillInput.trim()) {
      addSkill(skillInput);
      setSkillInput('');
    }
  };

  const handleAddStrengthClick = () => {
    if (strengthInput.trim()) {
      addStrength(strengthInput);
      setStrengthInput('');
    }
  };

  const handleAddProjectClick = () => {
    if (projectName.trim() && projectTech.trim()) {
      addProject({ name: projectName, tech: projectTech });
      setProjectName('');
      setProjectTech('');
    }
  };

  const handleAddLanguageClick = () => {
    if (languageInput.trim()) {
      addLanguage(languageInput);
      setLanguageInput('');
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto p-8 overflow-y-auto">
      <h1 className="text-3xl font-bold mb-6 text-white font-serif text-center">CV Maker</h1>

      <section className="mb-8 p-6 glass-card text-white rounded-lg border border-gray-200 shadow-sm">
        <h2 className="text-xl font-semibold mb-4 text-white/80 border-b-2 border-gray-200 pb-2">Personal Information</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
          <input className="w-full p-3 border border-gray-300 rounded-md bg-white/20 text-white/70 placeholder-white/50 backdrop-blur-md focus:outline-none focus:ring-2 focus:ring-blue-500" type="text" name="fullName" value={cvData.personalInfo.fullName} onChange={handlePersonalInfoChange} placeholder="Full Name" />
          <input className="w-full p-3 border border-gray-300 rounded-md bg-white/20 text-white/70 placeholder-white/50 backdrop-blur-md focus:outline-none focus:ring-2 focus:ring-blue-500" type="email" name="email" value={cvData.personalInfo.email} onChange={handlePersonalInfoChange} placeholder="Email" />
          <input className="w-full p-3 border border-gray-300 rounded-md bg-white/20 text-white/70 placeholder-white/50 backdrop-blur-md focus:outline-none focus:ring-2 focus:ring-blue-500" type="text" name="phone" value={cvData.personalInfo.phone} onChange={handlePersonalInfoChange} placeholder="Phone" />
          <input className="w-full p-3 border border-gray-300 rounded-md bg-white/20 text-white/70 placeholder-white/50 backdrop-blur-md focus:outline-none focus:ring-2 focus:ring-blue-500" type="text" title='Enter your full address with pin code' name="address" value={cvData.personalInfo.address} onChange={handlePersonalInfoChange} placeholder="Address" />
        </div>
        
        <div className="flex flex-col sm:flex-row gap-2 relative">
          <textarea className="flex-1 p-2.5 border border-gray-300 rounded-md bg-white/10 text-white placeholder-white/50 backdrop-blur-md resize-y min-h-12 focus:outline-none focus:ring-2 focus:ring-blue-500" name="summary" value={cvData.personalInfo.summary} onChange={handlePersonalInfoChange} placeholder="Professional Summary"></textarea>
          
          <div className="relative group h-fit self-start sm:self-stretch">
            {(!cvData.skills || cvData.skills.length === 0) && (
              <div className="absolute bottom-full right-0 sm:left-1/2 sm:-translate-x-1/2 mb-2 w-56 p-2.5 bg-gray-800 text-white text-xs leading-relaxed rounded shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-10 whitespace-normal pointer-events-none">
                Fill the skill first. To get better summary, fill the projects, achievements and experience also.
              </div>
            )}
            <div className={(!cvData.skills || cvData.skills.length === 0 || isGenerating) ? "cursor-not-allowed h-full" : "h-full"}>
              <button 
                type="button" 
                onClick={generateSummary} 
                disabled={(!cvData.skills || cvData.skills.length === 0) || isGenerating}
                className={`bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2 px-4 rounded shadow whitespace-nowrap h-full w-full ${(!cvData.skills || cvData.skills.length === 0 || isGenerating) ? 'opacity-50 pointer-events-none' : ''}`}
              >
                {isGenerating ? '✨ Generating...' : '✨ Generate'}
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="mb-8 p-6 glass-card text-white rounded-lg border border-gray-200 shadow-sm">
        <h2 className="text-xl font-semibold mb-4 text-white border-b-2 border-gray-200 pb-2">Languages</h2>
        <div className="flex gap-2">
          <input className="flex-1 p-3 border border-gray-300 rounded-md bg-white/10 text-white placeholder-white/50 backdrop-blur-md focus:outline-none focus:ring-2 focus:ring-blue-500" name="languages" value={languageInput} onChange={(e) => setLanguageInput(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); handleAddLanguageClick(); } }} placeholder="E.g. English, Spanish, French"></input>
          <button type="button" className="glass-btn" onClick={handleAddLanguageClick}>Add Language</button>
        </div>
        {cvData.languages && cvData.languages.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-2">
            {cvData.languages.map((language, index) => (
              <span key={index} className="inline-flex items-center bg-white/20 text-white px-3 py-1 rounded-full text-sm font-medium">
                {language}
                <button type="button" onClick={() => removeLanguage(index)} className="ml-2 text-red-500 hover:text-red-700 focus:outline-none">&times;</button>
              </span>
            ))}
          </div>
        )}
      </section>

      <section className="mb-8 p-6 glass-card text-white rounded-lg border border-gray-200 shadow-sm">
        <h2 className="text-xl font-semibold mb-4 text-white border-b-2 border-gray-200 pb-2">Skills</h2>
        <div className="flex gap-2">
          <input className="flex-1 p-3 border border-gray-300 rounded-md bg-white/10 text-white placeholder-white/50 backdrop-blur-md focus:outline-none focus:ring-2 focus:ring-blue-500" name="skills" value={skillInput} onChange={(e) => setSkillInput(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); handleAddSkillClick(); } }} placeholder="E.g. JavaScript, React, Node.js"></input>
          <button type="button" className="glass-btn" onClick={handleAddSkillClick}>Add Skill</button>
        </div>
        {cvData.skills && cvData.skills.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-2">
            {cvData.skills.map((skill, index) => (
              <span key={index} className="inline-flex items-center bg-white/20 text-white px-3 py-1 rounded-full text-sm font-medium">
                {skill}
                <button type="button" onClick={() => removeSkill(index)} className="ml-2 text-red-500 hover:text-red-700 focus:outline-none">&times;</button>
              </span>
            ))}
          </div>
        )}
      </section>

      <section className="mb-8 p-6 glass-card text-white rounded-lg border border-gray-200 shadow-sm">
        <h2 className="text-xl font-semibold mb-4 text-white border-b-2 border-gray-200 pb-2">Strengths</h2>
        <div className="flex gap-2">
          <input className="flex-1 p-3 border border-gray-300 rounded-md bg-white/10 text-white placeholder-white/50 backdrop-blur-md focus:outline-none focus:ring-2 focus:ring-blue-500" name="strengths" value={strengthInput} onChange={(e) => setStrengthInput(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); handleAddStrengthClick(); } }} placeholder="E.g. Communication, Problem Solving, Leadership"></input>
          <button type="button" className="glass-btn" onClick={handleAddStrengthClick}>Add Strength</button>
        </div>
        {cvData.strengths && cvData.strengths.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-2">
            {cvData.strengths.map((str, index) => (
              <span key={index} className="inline-flex items-center bg-white/20 text-white px-3 py-1 rounded-full text-sm font-medium">
                {str}
                <button type="button" onClick={() => removeStrength(index)} className="ml-2 font-extrabold text-base text-red-500 hover:text-red-700 focus:outline-none">&times;</button>
              </span>
            ))}
          </div>
        )}
      </section>

      <section className="mb-8 p-6 glass-card text-white rounded-lg border border-gray-200 shadow-sm">
        <h2 className="text-xl font-semibold mb-4 text-white border-b-2 border-gray-200 pb-2">Hobbies</h2>
        <div className="flex gap-2">
          <input className="flex-1 p-3 border border-gray-300 rounded-md bg-white/10 text-white placeholder-white/50 backdrop-blur-md focus:outline-none focus:ring-2 focus:ring-blue-500" name="hobbies" value={hobbyInput} onChange={(e) => setHobbyInput(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); handleAddHobbyClick(); } }} placeholder="E.g. Photography, Hiking, Reading"></input>
          <button type="button" className="glass-btn" onClick={handleAddHobbyClick}>Add Hobby</button>
        </div>
        {cvData.hobbies && cvData.hobbies.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-2">
            {cvData.hobbies.map((hobby, index) => (
              <span key={index} className="inline-flex items-center bg-white/20 text-white px-3 py-1 rounded-full text-sm font-medium">
                {hobby}
                <button type="button" onClick={() => removeHobby(index)} className="ml-2 text-red-500 hover:text-red-700 focus:outline-none">&times;</button>
              </span>
            ))}
          </div>
        )}
      </section>

      <section className="mb-8 p-6 glass-card text-white rounded-lg border border-gray-200 shadow-sm">
        <h2 className="text-xl font-semibold mb-4 text-white border-b-2 border-gray-200 pb-2">Projects</h2>

        <div className="flex gap-2">
          <input
            className="flex-1 p-3 border border-gray-300 rounded-md bg-white/10 text-white placeholder-white/50 backdrop-blur-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={projectName}
            onChange={(e) => setProjectName(e.target.value)}
            placeholder="Project Name"
          />

          <input
            className="flex-1 p-3 border border-gray-300 rounded-md bg-white/10 text-white placeholder-white/50 backdrop-blur-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={projectTech}
            onChange={(e) => setProjectTech(e.target.value)}
            placeholder="Tech Used (React, Node, etc.)"
          />

          <button type="button" className="glass-btn" onClick={handleAddProjectClick} >Add</button>
        </div>

        {cvData.projects && cvData.projects.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-2">
            {cvData.projects.map((project, index) => (
              <span key={index} className="inline-flex items-center bg-white/20 text-white px-3 py-1 rounded-full text-sm font-medium" >
                <strong>{project.name}</strong>&nbsp;({project.tech})
                <button type="button" onClick={() => removeProject(index)} className="ml-2 text-red-500 hover:text-red-700" >&times;</button>
              </span>
            ))}
          </div>
        )}
      </section>

      <section className="mb-8 p-6 glass-card text-white rounded-lg border border-gray-200 shadow-sm">
        <h2 className="text-xl font-semibold mb-4 text-white border-b-2 border-gray-200 pb-2">Achievements</h2>

        {cvData.achievements.map((ach) => (
          <div key={ach.id} className="bg-white/20 p-4 border border-gray-200 rounded-md mb-4 shadow-sm">
            <input className="w-full p-3 mb-3 border text-black border-gray-300 placeholder-white/50 rounded-md" name="title" value={ach.title} onChange={(e) => handleAchievementChange(ach.id, e)} placeholder="Participation / Achievement Title"/>
            <input className="w-full p-3 mb-3 border text-black border-gray-300 placeholder-white/50 rounded-md" name="project" value={ach.project} onChange={(e) => handleAchievementChange(ach.id, e)} placeholder="Project Name"/>

            <div className="flex gap-3">
              <input className="w-full p-3 mb-3 border text-black border-gray-300 placeholder-white/50 rounded-md" name="year" value={ach.year} onChange={(e) => handleAchievementChange(ach.id, e)} placeholder="Year"/>
              <input className="w-full p-3 mb-3 border text-black border-gray-300 placeholder-white/50 rounded-md" name="issuer" value={ach.issuer} onChange={(e) => handleAchievementChange(ach.id, e)} placeholder="Issuing Authority"/>
            </div>
          </div>
        ))}
        <button onClick={addAchievement} className="w-full bg-blue-100 hover:bg-blue-200 text-blue-800 font-bold py-3 px-4 rounded-md">+ Add Achievement</button>
      </section>

      <section className="mb-8 p-6 glass-card text-white rounded-lg border border-gray-200 shadow-sm">
        <h2 className="text-xl font-semibold mb-4 text-white border-b-2 border-gray-200 pb-2">Experience</h2>
        {cvData.experience.map((exp) => (
          <div key={exp.id} className="bg-white/20 p-4 border border-gray-200 rounded-md mb-4 shadow-sm">
            <input className="w-full p-3 mb-3 border text-black border-gray-300 placeholder-white/50 rounded-md bg-white/20 backdrop-blur-md focus:outline-none focus:ring-2 focus:ring-blue-500" type="text" name="company" value={exp.company} onChange={(e) => handleExperienceChange(exp.id, e)} placeholder="Company" />
            <input className="w-full p-3 mb-3 border text-black border-gray-300 placeholder-white/50 rounded-md bg-white/20 backdrop-blur-md focus:outline-none focus:ring-2 focus:ring-blue-500" type="text" name="position" value={exp.position} onChange={(e) => handleExperienceChange(exp.id, e)} placeholder="Position" />
            <div className="flex gap-4">
              <input className="w-full p-3 mb-3 border text-black border-gray-300 placeholder-white/50 rounded-md bg-white/20 backdrop-blur-md focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder='start on' type="month" name="startDate" value={exp.startDate} onChange={(e) => handleExperienceChange(exp.id, e)} />
              <input className="w-full p-3 mb-3 border text-black border-gray-300 placeholder-white/50 rounded-md bg-white/20 backdrop-blur-md focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder='end on' type="month" name="endDate" value={exp.endDate} onChange={(e) => handleExperienceChange(exp.id, e)} />
            </div>
            <textarea className="w-full p-3 mb-3 border text-black border-gray-300 rounded-md bg-white/20 placeholder-white/50 backdrop-blur-md resize-y min-h-80px focus:outline-none focus:ring-2 focus:ring-blue-500" name="description" value={exp.description} onChange={(e) => handleExperienceChange(exp.id, e)} placeholder="Description"></textarea>
          </div>
        ))}
        <button onClick={addExperience} className="w-full bg-blue-100 hover:bg-blue-200 text-blue-800 font-bold py-3 px-4 rounded-md transition-colors shadow-sm">+ Add Experience</button>
      </section>

      <section className="mb-8 p-6 glass-card text-white rounded-lg border border-gray-200 shadow-sm">
        <h2 className="text-xl font-semibold mb-4 text-white border-b-2 border-gray-200 pb-2">Education</h2>
        {cvData.education.map((edu) => (
          <div key={edu.id} className="bg-white/20 p-4 border border-gray-200 rounded-md mb-4 shadow-sm">
            <div className='flex gap-4'>
              <input className="w-full p-3 mb-3 border text-black border-gray-300 placeholder-white/50 rounded-md bg-white/20 backdrop-blur-md focus:outline-none focus:ring-2 focus:ring-blue-500" type="text" name="school" placeholder="School/University" value={edu.school} onChange={(e) => handleEducationChange(edu.id, e)} />
              <input className="w-full p-3 mb-3 border text-black border-gray-300 placeholder-white/50 rounded-md bg-white/20 backdrop-blur-md focus:outline-none focus:ring-2 focus:ring-blue-500" type="text" name="board" placeholder="Board/University" value={edu.board} onChange={(e) => handleEducationChange(edu.id, e)} />
            </div>
            <div className="flex gap-4">
              <input className="w-full p-3 mb-3 border text-black border-gray-300 placeholder-white/50 rounded-md bg-white/20 backdrop-blur-md focus:outline-none focus:ring-2 focus:ring-blue-500" type="text" name="degree" placeholder="Degree/Certificate" title='Degree/Certificate' value={edu.degree} onChange={(e) => handleEducationChange(edu.id, e)} />
              <input className="w-full p-3 mb-3 border text-black border-gray-300 placeholder-white/50 rounded-md bg-white/20 backdrop-blur-md focus:outline-none focus:ring-2 focus:ring-blue-500" type="year" min="1900" max="2100" name="passingyear" placeholder="Passing Year" title='Year pf Passing  ' value={edu.passingyear} onChange={(e) => handleEducationChange(edu.id, e)} />
              <input className="w-full p-3 mb-3 border text-black border-gray-300 placeholder-white/50 rounded-md bg-white/20 backdrop-blur-md focus:outline-none focus:ring-2 focus:ring-blue-500" type="text" name="marks" placeholder="Marks/Grade" title='Percentage of Marks' value={edu.marks} onChange={(e) => handleEducationChange(edu.id, e)} />
            </div>
          </div>
        ))}
        <button onClick={addEducation} className="w-full bg-blue-100 hover:bg-blue-200 text-blue-800 font-bold py-3 px-4 rounded-md transition-colors shadow-sm">+ Add Education</button>
      </section>
      
      <section className="mb-8 p-6 glass-card text-white rounded-lg border border-gray-200 shadow-sm">
        <h2 className="text-xl font-semibold mb-4 text-white border-b-2 border-gray-200 pb-2">Profile Photo</h2>
        <input
          className="w-full p-3 border border-gray-300 rounded-md bg-white/10 text-white placeholder-white/50 backdrop-blur-md focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer"
          type="file"
          accept="image/*"
          onChange={(e) => {
            const file = e.target.files[0];
            const reader = new FileReader();
            reader.onloadend = () => {
              handlePersonalInfoChange({
                target: {
                  name: 'photo',
                  value: reader.result
                }
              });
            };
            if (file) reader.readAsDataURL(file);
          }}
        />
      </section>

      <button onClick={() => setShowPreview(true)} className="glass-btn glass-btn-green w-full py-4 text-lg mb-10 tracking-wide">Generate Professional CV</button>
    </div>
  );
}

export default CVForm;