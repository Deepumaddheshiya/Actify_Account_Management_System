import { useState } from 'react';
import toast from 'react-hot-toast';
import { Save } from 'lucide-react';

const hobbiesList = [
  'Reading', 'Travelling',
];

function getSavedHobbies() {
  try {
    return JSON.parse(localStorage.getItem('actify_profile_hobbies')) || {};
  } catch {
    return {};
  }
}

export default function HobbiesTab() {
  const [saved] = useState(getSavedHobbies);
  const [selected, setSelected] = useState(saved.selected || []);
  const [customHobbies, setCustomHobbies] = useState(saved.customHobbies || []);
  const [customHobby, setCustomHobby] = useState('');
  const [description, setDescription] = useState(saved.description || '');
  const [savedHobbies, setSavedHobbies] = useState([
    ...(saved.selected || []),
    ...(saved.customHobbies || []),
  ]);

  function handleHobbyChange(hobby) {
    if (selected.includes(hobby)) {
      setSelected(selected.filter((item) => item !== hobby));
    } else {
      setSelected([...selected, hobby]);
    }
  }

  function addCustomHobby() {
    const hobby = customHobby.trim();
    if (!hobby) return;

    const alreadyAdded = [...hobbiesList, ...customHobbies]
      .some((item) => item.toLowerCase() === hobby.toLowerCase());

    if (alreadyAdded) {
      toast.error('This hobby is already added.');
      return;
    }

    setCustomHobbies([...customHobbies, hobby]);
    setCustomHobby('');
  }

  function saveHobbies(event) {
    event.preventDefault();
    localStorage.setItem('actify_profile_hobbies', JSON.stringify({
      selected,
      customHobbies,
      description,
    }));
    setSavedHobbies([...selected, ...customHobbies]);
    toast.success('Hobbies saved successfully!');
  }

  return (
    <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
      <div
        className="px-6 py-5"
        style={{ background: 'linear-gradient(135deg, #ec4899 0%, #a855f7 55%, #6366f1 100%)' }}
      >
        <h2 className="text-xl font-bold text-white">Hobbies Details</h2>
        <p className="mt-1 text-sm text-pink-100">Select your hobbies and interests.</p>
      </div>

      <form onSubmit={saveHobbies} className="p-5 sm:p-6 space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
          {hobbiesList.map((hobby) => (
            <label key={hobby} className="flex items-center gap-2 p-2 text-sm text-gray-700">
              <input
                type="checkbox"
                checked={selected.includes(hobby)}
                onChange={() => handleHobbyChange(hobby)}
                className="h-4 w-4 rounded border-gray-300 text-primary-600 focus:ring-primary-500"
              />
              {hobby}
            </label>
          ))}
        </div>

        <div>
          <label htmlFor="custom-hobby" className="block text-xs font-semibold text-gray-700 mb-1">
            Add a custom hobby
          </label>
          <div className="flex flex-col sm:flex-row gap-2">
            <input
              id="custom-hobby"
              value={customHobby}
              onChange={(event) => setCustomHobby(event.target.value)}
              maxLength={50}
              placeholder="Enter a hobby"
              className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
            <button
              type="button"
              onClick={addCustomHobby}
              className="px-4 py-2 text-sm text-primary-700 border border-primary-200 rounded-lg hover:bg-primary-50"
            >
              Add Hobby
            </button>
          </div>
          {customHobbies.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-2">
              {customHobbies.map((hobby) => (
                <button
                  key={hobby}
                  type="button"
                  onClick={() => setCustomHobbies(customHobbies.filter((item) => item !== hobby))}
                  className="px-2.5 py-1 text-xs text-primary-700 bg-primary-50 rounded-full"
                  title="Remove hobby"
                >
                  {hobby} ×
                </button>
              ))}
            </div>
          )}
        </div>

        <div>
          <label htmlFor="hobbies-description" className="block text-xs font-semibold text-gray-700 mb-1">
            Description <span className="font-normal text-gray-400">(optional)</span>
          </label>
          <textarea
            id="hobbies-description"
            rows={3}
            maxLength={500}
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            placeholder="Tell us a little about your interests..."
            className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 resize-y"
          />
        </div>

        <div className="flex justify-end border-t border-gray-100 pt-4">
          <button
            type="submit"
            className="flex items-center gap-2 px-6 py-2 text-sm font-semibold text-white bg-primary-600 rounded-lg hover:bg-primary-700"
          >
            <Save size={15} /> Save Changes
          </button>
        </div>

        {savedHobbies.length > 0 && (
          <div className="border-t border-gray-100 pt-4">
            <p className="text-xs font-semibold text-gray-700 mb-2">Saved hobbies</p>
            <div className="flex flex-wrap gap-2">
              {savedHobbies.map((hobby) => (
                <span key={hobby} className="px-2.5 py-1 text-xs text-primary-700 bg-primary-50 rounded-full">
                  {hobby}
                </span>
              ))}
            </div>
          </div>
        )}
      </form>
    </div>
  );
}
