import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';

function Breadcrumbs() {
  const location = useLocation();

  // Split the URL pathname into segments (e.g., "/motors/used-cars" -> ["motors", "used-cars"])
  const pathnames = location.pathname.split('/').filter((x) => x);

  // Helper to format URL slugs (e.g., "used-cars" -> "Used Cars")
  const formatText = (text) => {
    return decodeURIComponent(text)
      .replace(/-/g, ' ')
      .replace(/\b\w/g, (char) => char.toUpperCase());
  };

  return (
    <nav aria-label="Breadcrumb" className="w-[95%] mx-auto mb-6 py-10">
      <ol className="flex flex-wrap items-center gap-2 text-sm text-gray-600">
        {/* Home Link */}
        <li>
          <Link 
            to="/" 
            className="flex items-center gap-1 hover:text-red-700 transition-colors"
          >
            <Home className="w-4 h-4" />
            <span>Home</span>
          </Link>
        </li>

        {/* Dynamic Route Segments */}
        {pathnames.map((segment, index) => {
          const routeTo = `/${pathnames.slice(0, index + 1).join('/')}`;
          const isLast = index === pathnames.length - 1;

          return (
            <li key={routeTo} className="flex items-center gap-2">
              <ChevronRight className="w-4 h-4 text-gray-400" />
              {isLast ? (
                <span className="font-semibold text-gray-900">
                  {formatText(segment)}
                </span>
              ) : (
                <Link 
                  to={routeTo} 
                  className="hover:text-red-700 transition-colors"
                >
                  {formatText(segment)}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

export default Breadcrumbs;
