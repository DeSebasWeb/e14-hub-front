import { Link } from 'react-router-dom';
import { FileQuestion } from 'lucide-react';

export default function NotFoundPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gray-50 px-4">
      <div className="animate-fade-in-up text-center">
        <FileQuestion size={56} className="mx-auto mb-4 text-gray-300" />
        <h1 className="text-5xl font-bold text-gray-200">404</h1>
        <p className="mt-2 text-lg text-gray-500">Página no encontrada</p>
        <Link
          to="/dashboard"
          className="mt-6 inline-block rounded-lg bg-primary-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-primary-700 hover:shadow-md"
        >
          Ir al Dashboard
        </Link>
      </div>
    </div>
  );
}
