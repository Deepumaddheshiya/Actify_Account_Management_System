import { useState } from 'react';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { Save, X, Plus, AlertCircle } from 'lucide-react';

const STORAGE_KEY = 'actify_profile_other';

function loadSaved() {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}'); }
  catch { return {}; }
}

function FieldError({ message }) {
  if (!message) return null;
  return (
    <p role="alert" className="mt-1 flex items-center gap-1 text-xs text-red-600">
      <AlertCircle size={11} /> {message}
    </p>
  );
}
const inputCls = (err) =>
  `w-full px-3 py-2 text-sm border rounded-lg focus:outline-none focus:ring-2 transition
  ${err ? 'border-red-400 focus:ring-red-300' : 'border-gray-200 focus:ring-primary-500 focus:border-primary-500'}`;

/** Simple tag-input chip component */
function TagInput({ label, tags, onAdd, onRemove, placeholder }) {
  const [input, setInput] = useState('');

  function handleKey(e) {
    if ((e.key === 'Enter' || e.key === ',') && input.trim()) {
      e.preventDefault();
      onAdd(input.trim());
      setInput('');
    }
  }

  return (
    <div>
      <p className="text-xs font-semibold text-gray-600 mb-1">{label}</p>
      <div className="min-h-[42px] w-full flex flex-wrap gap-1.5 px-2.5 py-2 border border-gray-200 rounded-lg bg-white focus-within:ring-2 focus-within:ring-primary-500 focus-within:border-primary-500 transition">
        {tags.map((tag) => (
          <span key={tag} className="inline-flex items-center gap-1 text-xs bg-primary-100 text-primary-700 px-2 py-0.5 rounded-full">
            {tag}
            <button type="button" onClick={() => onRemove(tag)} className="hover:text-primary-900" aria-label={`Remove ${tag}`}>
              <X size={10} />
            </button>
          </span>
        ))}
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKey}
          placeholder={tags.length === 0 ? placeholder : ''}
          className="flex-1 min-w-[80px] text-xs outline-none bg-transparent"
        />
      </div>
      <p className="text-[10px] text-gray-400 mt-0.5">Press Enter or comma to add</p>
    </div>
  );
}

function Field({ label, id, error, children }) {
  return (
    <div>
      <label htmlFor={id} className="block text-xs font-semibold text-gray-600 mb-1">{label}</label>
      {children}
      <FieldError message={error?.message} />
    </div>
  );
}

export default function OtherTab() {
  const saved = loadSaved();

  const [skills,    setSkills]    = useState(saved.skills    || []);
  const [languages, setLanguages] = useState(saved.languages || []);

  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({
    defaultValues: {
      certifications: saved.certifications || '',
      linkedin:       saved.linkedin       || '',
      portfolio:      saved.portfolio      || '',
      github:         saved.github         || '',
      additionalInfo: saved.additionalInfo || '',
    },
    mode: 'onBlur',
  });

  const urlValidate = (v) => {
    if (!v || !v.trim()) return true;
    try { new URL(v.startsWith('http') ? v : `https://${v}`); return true; }
    catch { return 'Please enter a valid URL.'; }
  };

  const onSubmit = (data) => {
    const payload = { ...data, skills, languages };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    toast.success('Other details saved successfully!');
  };

  const addSkill    = (s) => { if (!skills.includes(s))    setSkills([...skills, s]); };
  const removeSkill = (s) => setSkills(skills.filter((x) => x !== s));
  const addLang     = (l) => { if (!languages.includes(l)) setLanguages([...languages, l]); };
  const removeLang  = (l) => setLanguages(languages.filter((x) => x !== l));

  return (
    <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
      <div className="px-6 py-4 border-b border-gray-100"
        style={{ background: 'linear-gradient(135deg, #f0f9ff 0%, #f5f3ff 100%)' }}
      >
        <h2 className="text-sm font-bold text-gray-800">Other Details</h2>
        <p className="text-xs text-gray-500 mt-0.5">Skills, languages, certifications, and professional links.</p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="p-6 space-y-5">
        {/* Tag inputs */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <TagInput
            label="Skills"
            tags={skills}
            onAdd={addSkill}
            onRemove={removeSkill}
            placeholder="e.g. React, Python…"
          />
          <TagInput
            label="Languages"
            tags={languages}
            onAdd={addLang}
            onRemove={removeLang}
            placeholder="e.g. English, Hindi…"
          />
        </div>

        {/* Certifications */}
        <Field label="Certifications" id="certifications" error={errors.certifications}>
          <textarea id="certifications" rows={2}
            placeholder="List your certifications (e.g. AWS Solutions Architect, PMP, Google Analytics…)"
            className={inputCls(false) + ' resize-none'}
            {...register('certifications')} />
        </Field>

        {/* Professional links */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <Field label="LinkedIn Profile" id="linkedin" error={errors.linkedin}>
            <input id="linkedin" type="url" placeholder="https://linkedin.com/in/username"
              className={inputCls(errors.linkedin)}
              {...register('linkedin', { validate: urlValidate })} />
          </Field>
          <Field label="Portfolio Website" id="portfolio" error={errors.portfolio}>
            <input id="portfolio" type="url" placeholder="https://yourportfolio.com"
              className={inputCls(errors.portfolio)}
              {...register('portfolio', { validate: urlValidate })} />
          </Field>
          <Field label="GitHub Profile" id="github" error={errors.github}>
            <input id="github" type="url" placeholder="https://github.com/username"
              className={inputCls(errors.github)}
              {...register('github', { validate: urlValidate })} />
          </Field>
        </div>

        {/* Additional Info */}
        <Field label="Additional Information" id="additionalInfo" error={errors.additionalInfo}>
          <textarea id="additionalInfo" rows={3}
            placeholder="Anything else relevant to your professional profile…"
            className={inputCls(false) + ' resize-none'}
            {...register('additionalInfo', { maxLength: { value: 500, message: 'Max 500 characters.' } })} />
        </Field>

        <div className="flex justify-end pt-2">
          <button type="submit" disabled={isSubmitting}
            className="flex items-center gap-2 px-5 py-2 text-sm font-medium text-white bg-primary-600 rounded-lg hover:bg-primary-700 disabled:opacity-60 transition-colors shadow-sm"
            id="save-other-button">
            <Save size={15} /> Save Changes
          </button>
        </div>
      </form>
    </div>
  );
}
