import { useState } from 'react';
import PersonalTab from '../components/profile/PersonalTab';
import EducationTab from '../components/profile/EducationTab';
import ExperienceTab from '../components/profile/ExperienceTab';
import OtherTab from '../components/profile/OtherTab';
import HobbiesTab from '../components/profile/hobiesTab';

const TABS = [
  { id: 'personal', label: 'Personal' },
  { id: 'education', label: 'Education' },
  { id: 'experience', label: 'Experience' },
  { id: 'other', label: 'Other' },
  { id: 'hobbies', label: 'Hobbies' },
];

export default function ProfilePage() {
  const [activeTab, setActiveTab] = useState('personal');

  return (
    <div className="space-y-4">
      {/* Tab bar */}
      <div className="bg-white border border-gray-200 rounded-lg shadow-sm overflow-hidden">
        <div
          role="tablist"
          aria-label="Profile sections"
          className="flex border-b border-gray-200 overflow-x-auto"
        >
          {TABS.map(({ id, label }) => {
            const isActive = activeTab === id;
            return (
              <button
                key={id}
                role="tab"
                id={`tab-${id}`}
                aria-selected={isActive}
                aria-controls={`tabpanel-${id}`}
                onClick={() => setActiveTab(id)}
                className={`px-5 py-3 text-sm font-medium whitespace-nowrap border-b-2 transition-all
                  ${isActive
                    ? 'border-blue-600 text-blue-700 bg-white'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
              >
                {label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Tab content */}
      {activeTab === 'personal' && (
        <div role="tabpanel" id="tabpanel-personal" aria-labelledby="tab-personal">
          <PersonalTab />
        </div>
      )}
      {activeTab === 'education' && (
        <div role="tabpanel" id="tabpanel-education" aria-labelledby="tab-education">
          <EducationTab />
        </div>
      )}
      {activeTab === 'experience' && (
        <div role="tabpanel" id="tabpanel-experience" aria-labelledby="tab-experience">
          <ExperienceTab />
        </div>
      )}
      {activeTab === 'other' && (
        <div role="tabpanel" id="tabpanel-other" aria-labelledby="tab-other">
          <OtherTab />
        </div>
      )}
      {activeTab === 'hobbies' && (
        <div role="tabpanel" id="tabpanel-hobbies" aria-labelledby="tab-hobbies">
          <HobbiesTab />
        </div>
      )}
    </div>
  );
}
