// components/TodoFilters.jsx
import React from 'react';
import { List, CheckCircle, Clock } from 'lucide-react';

export default function TodoFilters({ filter, onFilterChange }) {
  const filters = [
    {
      key: 'all',
      label: 'Todas',
      icon: List,
      color: 'blue'
    },
    {
      key: 'pending',
      label: 'Pendientes', 
      icon: Clock,
      color: 'orange'
    },
    {
      key: 'completed',
      label: 'Completadas',
      icon: CheckCircle,
      color: 'green'
    }
  ];

  const getFilterClasses = (filterKey) => {
    const baseClasses = "px-6 py-3 rounded-lg font-medium transition-all duration-200 flex items-center gap-2 hover:scale-105 transform";
    
    if (filter === filterKey) {
      const filterConfig = filters.find(f => f.key === filterKey);
      switch (filterConfig.color) {
        case 'blue':
          return `${baseClasses} bg-blue-600 text-white shadow-lg`;
        case 'orange':
          return `${baseClasses} bg-orange-600 text-white shadow-lg`;
        case 'green':
          return `${baseClasses} bg-green-600 text-white shadow-lg`;
        default:
          return `${baseClasses} bg-gray-600 text-white shadow-lg`;
      }
    }
    
    return `${baseClasses} bg-white text-gray-700 hover:bg-gray-50 border border-gray-200 shadow-sm`;
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
      <h3 className="text-lg font-semibold text-gray-800 mb-4 text-center">
        Filtrar Tareas
      </h3>
      
      <div className="flex flex-wrap gap-3 justify-center">
        {filters.map(({ key, label, icon: Icon }) => (
          <button
            key={key}
            onClick={() => onFilterChange(key)}
            className={getFilterClasses(key)}
          >
            <Icon size={18} />
            {label}
          </button>
        ))}
      </div>
      
      {filter !== 'all' && (
        <div className="text-center mt-4">
          <button
            onClick={() => onFilterChange('all')}
            className="text-sm text-blue-600 hover:text-blue-800 underline"
          >
            Mostrar todas las tareas
          </button>
        </div>
      )}
    </div>
  );
}