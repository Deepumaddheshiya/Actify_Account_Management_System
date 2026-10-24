import { Link } from 'react-router-dom';
import { Home, AlertTriangle } from 'lucide-react';

export default function NotFoundPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] text-center px-4">
      <div className="w-16 h-16 rounded-2xl bg-red-50 flex items-center justify-center mb-4">
        <AlertTriangle size={30} className="text-red-400" />
      </div>
      <h1 className="text-4xl font-extrabold text-gray-800">404</h1>
      <p className="text-base font-medium text-gray-600 mt-2">Page not found</p>
      <p className="text-sm text-gray-400 mt-1 max-w-xs">
        The page you are looking for does not exist or has been moved.
      </p>
      <Link
        to="/"
        className="mt-6 flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-primary-600 rounded-lg hover:bg-primary-700 transition-colors"
      >
        <Home size={16} />
        Go to Dashboard
      </Link>
    </div>
  );
}
