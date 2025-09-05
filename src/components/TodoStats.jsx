// components/TodoStats.jsx
import React from 'react';
import { TrendingUp, CheckCircle, Clock } from 'lucide-react';

export default function TodoStats({ total, completed, pending }) {
  const completionPercentage = total > 0 ? Math.round((completed / total) * 100) : 0;
  
  const getMotivationalMessage = () => {
    if (total === 0) return "¡Comienza agregando tu primera tarea!";
    if (completionPercentage === 100) return "¡Increíble! Has completado todas tus tareas 🎉";
    if (completionPercentage >= 75) return "¡Excelente progreso! Ya casi terminas 💪";
    if (completionPercentage >= 50) return "¡Vas por buen camino! Sigue así 🚀";
    if (completionPercentage >= 25) return "¡Buen comienzo! Paso a paso llegarás 📈";
    return "¡Es hora de ponerse en marcha! 💫";
  };

  return (
    <div className="mt-6">
      {/* Estadísticas principales */}
      <div className="flex justify-center gap-4 mb-4">
        <div className="bg-white rounded-xl p-4 shadow-lg min-w-[100px] transform hover:scale-105 transition-transform">
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-600 mb-1">{total}</div>
            <div className="text-sm text-gray-600 flex items-center justify-center gap-1">
              <TrendingUp size={14} />
              Total
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-4 shadow-lg min-w-[100px] transform hover:scale-105 transition-transform">
          <div className="text-center">
            <div className="text-2xl font-bold text-green-600 mb-1">{completed}</div>
            <div className="text-sm text-gray-600 flex items-center justify-center gap-1">
              <CheckCircle size={14} />
              Completadas
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-4 shadow-lg min-w-[100px] transform hover:scale-105 transition-transform">
          <div className="text-center">
            <div className="text-2xl font-bold text-orange-600 mb-1">{pending}</div>
            <div className="text-sm text-gray-600 flex items-center justify-center gap-1">
              <Clock size={14} />
              Pendientes
            </div>
          </div>
        </div>
      </div>

      {/* Barra de progreso */}
      {total > 0 && (
        <div className="bg-white rounded-xl p-4 shadow-lg max-w-md mx-auto">
          <div className="text-center mb-3">
            <span className="text-lg font-semibold text-gray-800">
              {completionPercentage}% Completado
            </span>
          </div>
          
          <div className="w-full bg-gray-200 rounded-full h-3 mb-3 overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-blue-500 to-green-500 rounded-full transition-all duration-1000 ease-out"
              style={{ width: `${completionPercentage}%` }}
            ></div>
          </div>

          <p className="text-sm text-gray-600 text-center">
            {getMotivationalMessage()}
          </p>
        </div>
      )}
    </div>
  );
}