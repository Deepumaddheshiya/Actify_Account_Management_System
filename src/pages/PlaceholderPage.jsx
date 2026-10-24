import { Construction } from 'lucide-react';

export default function PlaceholderPage({ title, description }) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4">
      <div className="w-16 h-16 rounded-2xl bg-gray-100 flex items-center justify-center mb-4">
        <Construction size={32} className="text-gray-400" />
      </div>
      <h1 className="text-lg font-bold text-gray-800">{title}</h1>
      <p className="text-sm text-gray-400 mt-2 max-w-sm">
        {description || 'This module is coming soon. The Accounts section is the primary functional module for this assignment.'}
      </p>
    </div>
  );
}
