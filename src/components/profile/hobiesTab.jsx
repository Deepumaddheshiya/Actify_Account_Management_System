import { useState } from 'react';
import toast from 'react-hot-toast';
import {
  Bike,
  BookOpen,
  Brush,
  Check,
  Code2,
  CookingPot,
  Cpu,
  Dumbbell,
  Film,
  Flower2,
  Gamepad2,
  Globe2,
  GraduationCap,
  Languages,
  Leaf,
  Lightbulb,
  Music2,
  Palette,
  PenLine,
  Plane,
  Plus,
  RotateCcw,
  Save,
  Search,
  Sparkles,
  TentTree,
  X,
} from 'lucide-react';

const STORAGE_KEY = 'actify_profile_hobbies';
const MAX_SELECTED_HOBBIES = 15;
const DESCRIPTION_MAX_LENGTH = 500;

const HOBBY_CATEGORIES = [
  {
    name: 'Creative',
    icon: Palette,
    hobbies: [
      { name: 'Photography', icon: Film },
      { name: 'Drawing & Painting', icon: Brush },
      { name: 'Music', icon: Music2 },
      { name: 'Writing', icon: PenLine },
      { name: 'Crafts', icon: Sparkles },
    ],
  },
  {
    name: 'Technology',
    icon: Cpu,
    hobbies: [
      { name: 'Coding', icon: Code2 },
      { name: 'Gaming', icon: Gamepad2 },
      { name: 'Robotics', icon: Cpu },
      { name: 'Product Design', icon: Lightbulb },
      { name: '3D Printing', icon: Sparkles },
    ],
  },
  {
    name: 'Lifestyle',
    icon: Leaf,
    hobbies: [
      { name: 'Cooking', icon: CookingPot },
      { name: 'Gardening', icon: Flower2 },
      { name: 'Travelling', icon: Plane },
      { name: 'Reading', icon: BookOpen },
      { name: 'Mindfulness', icon: Leaf },
    ],
  },
  {
    name: 'Sports',
    icon: Bike,
    hobbies: [
      { name: 'Running', icon: Dumbbell },
      { name: 'Cycling', icon: Bike },
      { name: 'Yoga', icon: Sparkles },
      { name: 'Hiking', icon: TentTree },
      { name: 'Team Sports', icon: Globe2 },
    ],
  },
  {
    name: 'Learning',
    icon: GraduationCap,
    hobbies: [
      { name: 'Languages', icon: Languages },
      { name: 'History', icon: BookOpen },
      { name: 'Science', icon: Lightbulb },
      { name: 'Personal Finance', icon: GraduationCap },
      { name: 'Public Speaking', icon: Globe2 },
    ],
  },
];

const PREDEFINED_HOBBIES = HOBBY_CATEGORIES.flatMap((category) => category.hobbies.map(({ name }) => name));

function normalizeHobby(value) {
  return value.trim().toLocaleLowerCase();
}

function uniqueHobbies(hobbies) {
  return hobbies.reduce((unique, hobby) => {
    if (typeof hobby !== 'string' || !hobby.trim()) return unique;
    if (!unique.some((item) => normalizeHobby(item) === normalizeHobby(hobby))) {
      unique.push(hobby.trim());
    }
    return unique;
  }, []);
}

function loadSavedHobbies() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
    const selected = uniqueHobbies(Array.isArray(saved.selected) ? saved.selected : [])
      .filter((hobby) => PREDEFINED_HOBBIES.includes(hobby))
      .slice(0, MAX_SELECTED_HOBBIES);
    const customHobbies = uniqueHobbies(Array.isArray(saved.customHobbies) ? saved.customHobbies : [])
      .filter((hobby) => !PREDEFINED_HOBBIES.some((item) => normalizeHobby(item) === normalizeHobby(hobby)))
      .slice(0, MAX_SELECTED_HOBBIES - selected.length);

    return {
      selected,
      customHobbies,
      description: typeof saved.description === 'string'
        ? saved.description.slice(0, DESCRIPTION_MAX_LENGTH)
        : '',
    };
  } catch {
    return { selected: [], customHobbies: [], description: '' };
  }
}

function haveSameValues(first, second) {
  return first.length === second.length && first.every((value, index) => value === second[index]);
}

export default function HobbiesTab() {
  const [saved, setSaved] = useState(loadSavedHobbies);
  const [selected, setSelected] = useState(() => saved.selected);
  const [customHobbies, setCustomHobbies] = useState(() => saved.customHobbies);
  const [customHobby, setCustomHobby] = useState('');
  const [description, setDescription] = useState(() => saved.description);
  const [search, setSearch] = useState('');

  const selectedCount = selected.length + customHobbies.length;
  const normalizedSearch = search.trim().toLocaleLowerCase();
  const hasChanges = !haveSameValues(selected, saved.selected)
    || !haveSameValues(customHobbies, saved.customHobbies)
    || description !== saved.description;

  function toggleHobby(hobby) {
    if (selected.includes(hobby)) {
      setSelected((current) => current.filter((item) => item !== hobby));
      return;
    }

    if (selectedCount >= MAX_SELECTED_HOBBIES) {
      toast.error(`You can select up to ${MAX_SELECTED_HOBBIES} hobbies.`);
      return;
    }

    setSelected((current) => [...current, hobby]);
  }

  function addCustomHobby() {
    const hobby = customHobby.trim();
    if (!hobby) {
      toast.error('Enter a hobby to add.');
      return;
    }

    const alreadyAdded = [...PREDEFINED_HOBBIES, ...customHobbies]
      .some((item) => normalizeHobby(item) === normalizeHobby(hobby));

    if (alreadyAdded) {
      toast.error('This hobby is already added.');
      return;
    }

    if (selectedCount >= MAX_SELECTED_HOBBIES) {
      toast.error(`You can select up to ${MAX_SELECTED_HOBBIES} hobbies.`);
      return;
    }

    setCustomHobbies((current) => [...current, hobby]);
    setCustomHobby('');
  }

  function removeHobby(hobby) {
    if (customHobbies.includes(hobby)) {
      setCustomHobbies((current) => current.filter((item) => item !== hobby));
    } else {
      setSelected((current) => current.filter((item) => item !== hobby));
    }
  }

  function saveHobbies(event) {
    event.preventDefault();
    const nextSaved = { selected, customHobbies, description };

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(nextSaved));
      setSaved(nextSaved);
      toast.success('Hobbies saved successfully!');
    } catch {
      toast.error('Unable to save hobbies. Please check your browser storage and try again.');
    }
  }

  function resetChanges() {
    setSelected([...saved.selected]);
    setCustomHobbies([...saved.customHobbies]);
    setDescription(saved.description);
    setCustomHobby('');
    setSearch('');
  }

  return (
    <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
      <div className="border-b border-gray-100 bg-gradient-to-r from-primary-50 via-white to-indigo-50 px-5 py-5 sm:px-7">
        <div className="flex items-start gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary-100 text-primary-700">
            <Sparkles size={21} aria-hidden="true" />
          </div>
          <div>
            <h2 className="text-lg font-bold leading-6 text-gray-900 sm:text-xl">Hobbies &amp; Interests</h2>
            <p className="mt-1 max-w-2xl text-sm leading-5 text-gray-500">
              Share what inspires you outside of work and add a little more personality to your profile.
            </p>
          </div>
        </div>
      </div>

      <form onSubmit={saveHobbies} className="space-y-7 p-5 sm:p-7">
        <section aria-labelledby="browse-hobbies-heading">
          <div className="mb-5 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h3 id="browse-hobbies-heading" className="text-sm font-semibold text-gray-900">
                Explore interests
              </h3>
              <p className="mt-1 text-xs text-gray-500">Choose up to {MAX_SELECTED_HOBBIES} that feel like you.</p>
            </div>
            <div className="relative w-full sm:max-w-xs">
              <Search
                size={16}
                aria-hidden="true"
                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              />
              <input
                type="search"
                aria-label="Search hobbies"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search hobbies..."
                className="w-full rounded-lg border border-gray-200 bg-white py-2.5 pl-9 pr-3 text-sm text-gray-800 shadow-sm transition placeholder:text-gray-400 focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-100"
              />
            </div>
          </div>

          <div className="mb-5 flex items-center justify-between rounded-lg border border-primary-100 bg-primary-50/70 px-4 py-3">
            <div>
              <p className="text-sm font-semibold text-gray-800">Your interests</p>
              <p className="mt-0.5 text-xs text-gray-500">Select cards below or add a custom hobby.</p>
            </div>
            <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold tabular-nums text-primary-700 ring-1 ring-primary-100">
              {selectedCount}/{MAX_SELECTED_HOBBIES} selected
            </span>
          </div>

          <div className="space-y-6">
            {HOBBY_CATEGORIES.map((category) => {
              const visibleHobbies = category.hobbies.filter(({ name }) =>
                name.toLocaleLowerCase().includes(normalizedSearch));
              if (!visibleHobbies.length) return null;

              const CategoryIcon = category.icon;
              return (
                <div key={category.name}>
                  <div className="mb-2.5 flex items-center gap-2">
                    <CategoryIcon size={15} aria-hidden="true" className="text-primary-600" />
                    <h4 className="text-xs font-semibold uppercase tracking-wide text-gray-600">{category.name}</h4>
                  </div>
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 xl:grid-cols-3">
                    {visibleHobbies.map(({ name, icon: HobbyIcon }) => {
                      const isSelected = selected.includes(name);
                      const isAtLimit = selectedCount >= MAX_SELECTED_HOBBIES && !isSelected;
                      return (
                        <button
                          key={name}
                          type="button"
                          aria-pressed={isSelected}
                          onClick={() => toggleHobby(name)}
                          disabled={isAtLimit}
                          className={`group flex min-h-[58px] items-center gap-3 rounded-lg border px-3.5 py-3 text-left transition duration-150 motion-reduce:transition-none
                            ${isSelected
                              ? 'border-primary-400 bg-primary-50/80 text-primary-800 shadow-sm'
                              : 'border-gray-200 bg-white text-gray-700 hover:-translate-y-0.5 hover:border-primary-200 hover:bg-gray-50 hover:shadow-sm'
                            }
                            ${isAtLimit ? 'cursor-not-allowed opacity-50 hover:translate-y-0 hover:shadow-none' : 'cursor-pointer'}
                            focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-300 focus-visible:ring-offset-1`}
                        >
                          <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg transition-colors
                            ${isSelected ? 'bg-white text-primary-700' : 'bg-gray-100 text-gray-500 group-hover:bg-primary-50 group-hover:text-primary-600'}`}
                          >
                            <HobbyIcon size={17} strokeWidth={1.8} aria-hidden="true" />
                          </span>
                          <span className="min-w-0 flex-1 text-sm font-medium">{name}</span>
                          <span className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-colors
                            ${isSelected ? 'border-primary-600 bg-primary-600 text-white' : 'border-gray-300 bg-white text-transparent group-hover:border-primary-300'}`}
                          >
                            <Check size={12} strokeWidth={3} aria-hidden="true" />
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
            {normalizedSearch && !PREDEFINED_HOBBIES.some((hobby) => hobby.toLocaleLowerCase().includes(normalizedSearch)) && (
              <p className="rounded-lg border border-dashed border-gray-200 px-4 py-6 text-center text-sm text-gray-500">
                No hobbies match “{search}”. Try another search or add it as a custom hobby below.
              </p>
            )}
          </div>
        </section>

        <section aria-labelledby="selected-hobbies-heading" className="border-t border-gray-100 pt-6">
          <div className="mb-3">
            <h3 id="selected-hobbies-heading" className="text-sm font-semibold text-gray-900">
              Selected hobbies
            </h3>
            <p className="mt-1 text-xs text-gray-500">Remove any interest by selecting its chip.</p>
          </div>
          {selectedCount === 0 ? (
            <div className="flex min-h-24 flex-col items-center justify-center rounded-lg border border-dashed border-gray-200 bg-gray-50/70 px-4 py-5 text-center">
              <Sparkles size={19} aria-hidden="true" className="mb-2 text-gray-400" />
              <p className="text-sm font-medium text-gray-600">No hobbies selected yet</p>
              <p className="mt-1 text-xs text-gray-400">Choose a card above to start building your interests.</p>
            </div>
          ) : (
            <div className="flex flex-wrap gap-2">
              {[...selected, ...customHobbies].map((hobby) => (
                <span
                  key={hobby}
                  className="inline-flex items-center gap-1.5 rounded-full border border-primary-100 bg-primary-50 px-3 py-1.5 text-xs font-medium text-primary-800"
                >
                  {hobby}
                  <button
                    type="button"
                    onClick={() => removeHobby(hobby)}
                    aria-label={`Remove ${hobby}`}
                    className="rounded-full p-0.5 text-primary-600 transition hover:bg-primary-100 hover:text-primary-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-400"
                  >
                    <X size={13} aria-hidden="true" />
                  </button>
                </span>
              ))}
            </div>
          )}
        </section>

        <section aria-labelledby="custom-hobby-heading" className="border-t border-gray-100 pt-6">
          <div className="mb-3">
            <h3 id="custom-hobby-heading" className="text-sm font-semibold text-gray-900">Add a custom hobby</h3>
            <p className="mt-1 text-xs text-gray-500">Can’t find an interest? Add your own.</p>
          </div>
          <div className="flex flex-col gap-2 sm:flex-row">
            <input
              id="custom-hobby"
              value={customHobby}
              onChange={(event) => setCustomHobby(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === 'Enter') {
                  event.preventDefault();
                  addCustomHobby();
                }
              }}
              maxLength={50}
              placeholder="e.g. Birdwatching"
              aria-label="Custom hobby name"
              className="min-w-0 flex-1 rounded-lg border border-gray-200 px-3.5 py-2.5 text-sm text-gray-800 shadow-sm transition placeholder:text-gray-400 focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-100"
            />
            <button
              type="button"
              onClick={addCustomHobby}
              disabled={!customHobby.trim() || selectedCount >= MAX_SELECTED_HOBBIES}
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-primary-200 bg-white px-4 py-2.5 text-sm font-semibold text-primary-700 shadow-sm transition hover:bg-primary-50 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Plus size={16} aria-hidden="true" />
              Add hobby
            </button>
          </div>
        </section>

        <section aria-labelledby="about-interests-heading" className="border-t border-gray-100 pt-6">
          <div className="mb-2 flex items-center justify-between gap-3">
            <div>
              <label id="about-interests-heading" htmlFor="hobbies-description" className="text-sm font-semibold text-gray-900">
                About Your Interests
              </label>
              <p className="mt-1 text-xs text-gray-500">Add context about what you enjoy or what you’re exploring.</p>
            </div>
            <span className="shrink-0 text-xs tabular-nums text-gray-400">
              {description.length}/{DESCRIPTION_MAX_LENGTH}
            </span>
          </div>
          <textarea
            id="hobbies-description"
            rows={4}
            maxLength={DESCRIPTION_MAX_LENGTH}
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            placeholder="For example: I enjoy exploring new places, experimenting with photography, and learning how technology can solve everyday problems."
            className="w-full resize-y rounded-lg border border-gray-200 px-3.5 py-3 text-sm leading-6 text-gray-800 shadow-sm transition placeholder:text-gray-400 focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-100"
          />
        </section>

        <div className="flex flex-col-reverse gap-3 border-t border-gray-100 pt-5 sm:flex-row sm:items-center sm:justify-between">
          <button
            type="button"
            onClick={resetChanges}
            disabled={!hasChanges}
            className="inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium text-gray-600 transition hover:bg-gray-100 hover:text-gray-900 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-transparent"
          >
            <RotateCcw size={15} aria-hidden="true" />
            Reset changes
          </button>
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-primary-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2"
          >
            <Save size={16} aria-hidden="true" />
            Save Changes
          </button>
        </div>
      </form>
    </div>
  );
}
