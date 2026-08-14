import { useResumeContext } from '../../context/ResumeContext';
import { Plus, Trash2 } from 'lucide-react';
import type { ExperienceEntry, EducationEntry, ProjectEntry, SkillCategory, CertificationEntry } from '@shared/types/resume';

export const ResumeEditor = () => {
  const { resumeData, updateSection } = useResumeContext();

  if (!resumeData) return null;

  return (
    <div className="space-y-6">
      {/* --- CONTACT INFO --- */}
      <div className="bg-dark-card border border-dark-border p-6 rounded-2xl shadow-sm">
        <h2 className="text-lg font-bold mb-4 border-b border-dark-border pb-3 text-text-main">Contact Info</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <Input 
            label="Full Name" value={resumeData.contact.fullName} 
            onChange={(v) => updateSection('contact', { ...resumeData.contact, fullName: v })} />
          <Input 
            label="Email" value={resumeData.contact.email} 
            onChange={(v) => updateSection('contact', { ...resumeData.contact, email: v })} />
          <Input 
            label="Phone" value={resumeData.contact.phone || ''} 
            onChange={(v) => updateSection('contact', { ...resumeData.contact, phone: v })} />
          <Input 
            label="Location" value={resumeData.contact.location || ''} 
            onChange={(v) => updateSection('contact', { ...resumeData.contact, location: v })} />
          <Input 
            label="LinkedIn URL" value={resumeData.contact.linkedin || ''} 
            onChange={(v) => updateSection('contact', { ...resumeData.contact, linkedin: v })} />
          <Input 
            label="GitHub URL" value={resumeData.contact.github || ''} 
            onChange={(v) => updateSection('contact', { ...resumeData.contact, github: v })} />
          <div className="md:col-span-2">
            <Input 
              label="Portfolio / Website URL" value={resumeData.contact.portfolio || ''} 
              onChange={(v) => updateSection('contact', { ...resumeData.contact, portfolio: v })} />
          </div>
        </div>
      </div>

      {/* --- SUMMARY --- */}
      <div className="bg-dark-card border border-dark-border p-6 rounded-2xl shadow-sm">
        <h2 className="text-lg font-bold mb-4 border-b border-dark-border pb-3 text-text-main">Professional Summary</h2>
        <textarea 
          value={resumeData.summary}
          onChange={(e) => updateSection('summary', e.target.value)}
          className="w-full h-32 bg-dark-bg border border-dark-border rounded-lg p-3 text-text-main focus:border-primary-500 outline-none resize-y transition-colors leading-relaxed"
          placeholder="A brief overview of your professional background..."
        />
      </div>

      {/* --- EXPERIENCE --- */}
      <div className="bg-dark-card border border-dark-border p-6 rounded-2xl shadow-sm">
        <div className="flex justify-between items-center mb-4 border-b border-dark-border pb-3">
          <h2 className="text-lg font-bold text-text-main">Experience</h2>
          <AddButton onClick={() => updateSection('experience', [...resumeData.experience, { id: Date.now().toString(), company: '', title: '', startDate: '', bullets: [] }])} />
        </div>
        <div className="space-y-8">
          {resumeData.experience.map((exp, idx) => (
            <div key={exp.id} className="space-y-4 p-4 border border-dark-border rounded-xl relative group">
              <RemoveButton onClick={() => updateSection('experience', resumeData.experience.filter(e => e.id !== exp.id))} />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input label="Job Title" value={exp.title} onChange={(v) => { const n = [...resumeData.experience]; n[idx].title = v; updateSection('experience', n); }} />
                <Input label="Company" value={exp.company} onChange={(v) => { const n = [...resumeData.experience]; n[idx].company = v; updateSection('experience', n); }} />
                <Input label="Location" value={exp.location || ''} onChange={(v) => { const n = [...resumeData.experience]; n[idx].location = v; updateSection('experience', n); }} />
                <div className="grid grid-cols-2 gap-2">
                  <Input label="Start Date" value={exp.startDate} onChange={(v) => { const n = [...resumeData.experience]; n[idx].startDate = v; updateSection('experience', n); }} />
                  <Input label="End Date" value={exp.endDate || ''} onChange={(v) => { const n = [...resumeData.experience]; n[idx].endDate = v; updateSection('experience', n); }} placeholder="Present" />
                </div>
              </div>
              <div className="space-y-2 pt-2 border-t border-dark-border">
                <label className="text-xs text-text-muted uppercase font-semibold tracking-wider flex justify-between">
                  <span>Bullets</span>
                  <button onClick={() => { const n = [...resumeData.experience]; n[idx].bullets.push(''); updateSection('experience', n); }} className="text-primary-500 hover:text-primary-400">Add Bullet +</button>
                </label>
                {exp.bullets.map((bullet, bIdx) => (
                  <div key={bIdx} className="flex gap-2">
                    <textarea 
                      value={bullet}
                      onChange={(e) => { const n = [...resumeData.experience]; n[idx].bullets[bIdx] = e.target.value; updateSection('experience', n); }}
                      className="w-full h-20 bg-dark-bg border border-dark-border rounded-lg p-2 text-sm text-text-main focus:border-primary-500 outline-none resize-y"
                    />
                    <button onClick={() => { const n = [...resumeData.experience]; n[idx].bullets.splice(bIdx, 1); updateSection('experience', n); }} className="text-red-500 hover:bg-red-500/10 p-2 rounded-lg h-fit">
                      <Trash2 size={16} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          ))}
          {resumeData.experience.length === 0 && <p className="text-text-muted text-sm text-center py-4">No experience added.</p>}
        </div>
      </div>

      {/* --- EDUCATION --- */}
      <div className="bg-dark-card border border-dark-border p-6 rounded-2xl shadow-sm">
        <div className="flex justify-between items-center mb-4 border-b border-dark-border pb-3">
          <h2 className="text-lg font-bold text-text-main">Education</h2>
          <AddButton onClick={() => updateSection('education', [...resumeData.education, { id: Date.now().toString(), institution: '', degree: '' }])} />
        </div>
        <div className="space-y-6">
          {resumeData.education.map((edu, idx) => (
            <div key={edu.id} className="space-y-4 p-4 border border-dark-border rounded-xl relative group">
              <RemoveButton onClick={() => updateSection('education', resumeData.education.filter(e => e.id !== edu.id))} />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input label="Institution" value={edu.institution} onChange={(v) => { const n = [...resumeData.education]; n[idx].institution = v; updateSection('education', n); }} />
                <Input label="Degree" value={edu.degree} onChange={(v) => { const n = [...resumeData.education]; n[idx].degree = v; updateSection('education', n); }} />
                <Input label="Field of Study" value={edu.field || ''} onChange={(v) => { const n = [...resumeData.education]; n[idx].field = v; updateSection('education', n); }} />
                <div className="grid grid-cols-2 gap-2">
                  <Input label="Grad Date" value={edu.graduationDate || ''} onChange={(v) => { const n = [...resumeData.education]; n[idx].graduationDate = v; updateSection('education', n); }} />
                  <Input label="GPA" value={edu.gpa || ''} onChange={(v) => { const n = [...resumeData.education]; n[idx].gpa = v; updateSection('education', n); }} />
                </div>
              </div>
            </div>
          ))}
          {resumeData.education.length === 0 && <p className="text-text-muted text-sm text-center py-4">No education added.</p>}
        </div>
      </div>

      {/* --- PROJECTS --- */}
      <div className="bg-dark-card border border-dark-border p-6 rounded-2xl shadow-sm">
        <div className="flex justify-between items-center mb-4 border-b border-dark-border pb-3">
          <h2 className="text-lg font-bold text-text-main">Projects</h2>
          <AddButton onClick={() => updateSection('projects', [...resumeData.projects, { id: Date.now().toString(), name: '', description: '', technologies: [], bullets: [] }])} />
        </div>
        <div className="space-y-6">
          {resumeData.projects.map((proj, idx) => (
            <div key={proj.id} className="space-y-4 p-4 border border-dark-border rounded-xl relative group">
              <RemoveButton onClick={() => updateSection('projects', resumeData.projects.filter(p => p.id !== proj.id))} />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input label="Project Name" value={proj.name} onChange={(v) => { const n = [...resumeData.projects]; n[idx].name = v; updateSection('projects', n); }} />
                <Input label="Project URL" value={proj.url || ''} onChange={(v) => { const n = [...resumeData.projects]; n[idx].url = v; updateSection('projects', n); }} />
                <div className="md:col-span-2">
                  <Input label="Description (Short)" value={proj.description} onChange={(v) => { const n = [...resumeData.projects]; n[idx].description = v; updateSection('projects', n); }} />
                </div>
                <div className="md:col-span-2">
                  <Input label="Technologies (Comma separated)" value={proj.technologies.join(', ')} onChange={(v) => { const n = [...resumeData.projects]; n[idx].technologies = v.split(',').map(s=>s.trim()).filter(Boolean); updateSection('projects', n); }} />
                </div>
              </div>
              <div className="space-y-2 pt-2 border-t border-dark-border">
                <label className="text-xs text-text-muted uppercase font-semibold tracking-wider flex justify-between">
                  <span>Bullets</span>
                  <button onClick={() => { const n = [...resumeData.projects]; n[idx].bullets.push(''); updateSection('projects', n); }} className="text-primary-500 hover:text-primary-400">Add Bullet +</button>
                </label>
                {proj.bullets.map((bullet, bIdx) => (
                  <div key={bIdx} className="flex gap-2">
                    <textarea 
                      value={bullet}
                      onChange={(e) => { const n = [...resumeData.projects]; n[idx].bullets[bIdx] = e.target.value; updateSection('projects', n); }}
                      className="w-full h-16 bg-dark-bg border border-dark-border rounded-lg p-2 text-sm text-text-main focus:border-primary-500 outline-none resize-y"
                    />
                    <button onClick={() => { const n = [...resumeData.projects]; n[idx].bullets.splice(bIdx, 1); updateSection('projects', n); }} className="text-red-500 hover:bg-red-500/10 p-2 rounded-lg h-fit">
                      <Trash2 size={16} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          ))}
          {resumeData.projects.length === 0 && <p className="text-text-muted text-sm text-center py-4">No projects added.</p>}
        </div>
      </div>

      {/* --- SKILLS --- */}
      <div className="bg-dark-card border border-dark-border p-6 rounded-2xl shadow-sm">
        <div className="flex justify-between items-center mb-4 border-b border-dark-border pb-3">
          <h2 className="text-lg font-bold text-text-main">Skills</h2>
          <AddButton onClick={() => updateSection('skills', [...resumeData.skills, { id: Date.now().toString(), category: 'New Category', items: [] }])} />
        </div>
        <div className="space-y-4">
          {resumeData.skills.map((skillGroup, idx) => (
            <div key={skillGroup.id} className="flex gap-4 items-start p-3 border border-dark-border rounded-xl">
              <div className="w-1/3">
                <input 
                  value={skillGroup.category} 
                  onChange={(e) => { const n = [...resumeData.skills]; n[idx].category = e.target.value; updateSection('skills', n); }}
                  className="w-full bg-dark-bg border border-dark-border rounded-lg p-2 text-sm font-semibold text-text-main focus:border-primary-500 outline-none"
                />
              </div>
              <div className="w-2/3">
                <textarea 
                  value={skillGroup.items.join(', ')} 
                  onChange={(e) => { const n = [...resumeData.skills]; n[idx].items = e.target.value.split(',').map(s=>s.trim()).filter(Boolean); updateSection('skills', n); }}
                  placeholder="Comma separated skills (e.g. React, Node.js)"
                  className="w-full h-16 bg-dark-bg border border-dark-border rounded-lg p-2 text-sm text-text-main focus:border-primary-500 outline-none resize-none"
                />
              </div>
              <button onClick={() => updateSection('skills', resumeData.skills.filter(s => s.id !== skillGroup.id))} className="text-red-500 hover:bg-red-500/10 p-2 rounded-lg h-fit mt-1">
                <Trash2 size={16} />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* --- CERTIFICATIONS --- */}
      <div className="bg-dark-card border border-dark-border p-6 rounded-2xl shadow-sm">
        <div className="flex justify-between items-center mb-4 border-b border-dark-border pb-3">
          <h2 className="text-lg font-bold text-text-main">Certifications</h2>
          <AddButton onClick={() => updateSection('certifications', [...resumeData.certifications, { id: Date.now().toString(), name: '' }])} />
        </div>
        <div className="space-y-4">
          {resumeData.certifications.map((cert, idx) => (
            <div key={cert.id} className="grid grid-cols-1 md:grid-cols-[1fr_1fr_auto_auto] gap-3 items-center p-3 border border-dark-border rounded-xl">
              <Input label="Name" value={cert.name} onChange={(v) => { const n = [...resumeData.certifications]; n[idx].name = v; updateSection('certifications', n); }} />
              <Input label="Issuer" value={cert.issuer || ''} onChange={(v) => { const n = [...resumeData.certifications]; n[idx].issuer = v; updateSection('certifications', n); }} />
              <Input label="Date" value={cert.date || ''} onChange={(v) => { const n = [...resumeData.certifications]; n[idx].date = v; updateSection('certifications', n); }} />
              <button onClick={() => updateSection('certifications', resumeData.certifications.filter(c => c.id !== cert.id))} className="text-red-500 hover:bg-red-500/10 p-2 rounded-lg mt-5">
                <Trash2 size={16} />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* --- ACHIEVEMENTS --- */}
      <StringArrayEditor 
        title="Achievements" 
        items={resumeData.achievements || []} 
        onChange={(n) => updateSection('achievements', n)} 
      />

      {/* --- INTERESTS --- */}
      <StringArrayEditor 
        title="Interests" 
        items={resumeData.interests || []} 
        onChange={(n) => updateSection('interests', n)} 
      />
    </div>
  );
};

// -- Helper Components --

const Input = ({ label, value, onChange, placeholder = '' }: { label: string, value: string, onChange: (v: string) => void, placeholder?: string }) => (
  <div className="space-y-1.5">
    <label className="text-xs text-text-muted uppercase font-semibold tracking-wider">{label}</label>
    <input 
      value={value}
      placeholder={placeholder}
      onChange={(e) => onChange(e.target.value)}
      className="w-full bg-dark-bg border border-dark-border rounded-lg p-2.5 text-text-main focus:border-primary-500 outline-none transition-colors"
    />
  </div>
);

const AddButton = ({ onClick }: { onClick: () => void }) => (
  <button onClick={onClick} className="flex items-center gap-1 text-sm bg-primary-600/10 text-primary-600 hover:bg-primary-600/20 px-3 py-1.5 rounded-lg transition-colors font-medium">
    <Plus size={16} /> Add
  </button>
);

const RemoveButton = ({ onClick }: { onClick: () => void }) => (
  <button onClick={onClick} className="absolute -top-3 -right-3 bg-dark-bg border border-dark-border text-red-500 hover:bg-red-500/10 p-1.5 rounded-full shadow-sm hidden group-hover:block transition-all z-10">
    <Trash2 size={14} />
  </button>
);

const StringArrayEditor = ({ title, items, onChange }: { title: string, items: string[], onChange: (items: string[]) => void }) => (
  <div className="bg-dark-card border border-dark-border p-6 rounded-2xl shadow-sm">
    <div className="flex justify-between items-center mb-4 border-b border-dark-border pb-3">
      <h2 className="text-lg font-bold text-text-main">{title}</h2>
      <AddButton onClick={() => onChange([...items, ''])} />
    </div>
    <div className="space-y-3">
      {items.map((item, idx) => (
        <div key={idx} className="flex gap-2">
          <input 
            value={item}
            onChange={(e) => { const n = [...items]; n[idx] = e.target.value; onChange(n); }}
            className="flex-1 bg-dark-bg border border-dark-border rounded-lg p-2 text-text-main focus:border-primary-500 outline-none"
          />
          <button onClick={() => { const n = [...items]; n.splice(idx, 1); onChange(n); }} className="text-red-500 hover:bg-red-500/10 p-2 rounded-lg">
            <Trash2 size={16} />
          </button>
        </div>
      ))}
      {items.length === 0 && <p className="text-text-muted text-sm text-center py-4">No {title.toLowerCase()} added.</p>}
    </div>
  </div>
);
