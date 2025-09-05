// components/TodoItem.jsx
import React from 'react';
import { Trash2, Edit3, Check, Calendar, Clock } from 'lucide-react';

export default function TodoItem({ todo, onToggleComplete, onEdit, onDelete }) {
  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'bg-red-100 border-red-300 text-red-800';
      case 'medium': return 'bg-yellow-100 border-yellow-300 text-yellow-800';
      case 'low': return 'bg-green-100 border-green-300 text-green-800';
      default: return 'bg-gray-100 border-gray-300 text-gray-800';
    }
  };

  const getPriorityIcon = (priority) => {
    switch (priority) {
      case 'high': return '🔴';
      case 'medium': return '🟡';
      case 'low': return '🟢';
      default: return '⚪';
    }
  };

  const isOverdue = todo.dueDate && new Date(todo.dueDate) < new Date() && !todo.completed;
  
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('es-ES', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    });
  };

  const formatDateTime = (dateString) => {
    return new Date(dateString).toLocaleDateString('es-ES', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div
      className={`bg-white rounded-xl shadow-lg p-6 transition-all duration-200 hover:shadow-xl border-l-4 ${
        todo.completed 
          ? 'opacity-75 border-green-500' 
          : isOverdue 
          ? 'border-red-500' 
          : 'border-blue-500'
      }`}
    >
      <div className="flex items-start gap-4">
        {/* Checkbox */}
        <button
          onClick={() => onToggleComplete(todo.id)}
          className={`mt-1 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all duration-200 hover:scale-110 ${
            todo.completed
              ? 'bg-green-500 border-green-500 text-white shadow-lg'
              : 'border-gray-300 hover:border-green-500 hover:bg-green-50'
          }`}
          title={todo.completed ? 'Marcar como pendiente' : 'Marcar como completada'}
        >
          {todo.completed && <Check size={14} />}
        </button>

        {/* Contenido */}
        <div className="flex-1">
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1">
              {/* Título */}
              <h3 className={`text-lg font-medium transition-all duration-200 ${
                todo.completed 
                  ? 'text-gray-500 line-through' 
                  : isOverdue 
                  ? 'text-red-700' 
                  : 'text-gray-800'
              }`}>
                {todo.title}
              </h3>
              
              {/* Descripción */}
              {todo.description && (
                <p className={`text-sm mt-2 leading-relaxed ${
                  todo.completed ? 'text-gray-400' : 'text-gray-600'
                }`}>
                  {todo.description}
                </p>
              )}

              {/* Metadata */}
              <div className="flex items-center flex-wrap gap-4 mt-3">
                {/* Prioridad */}
                <span className={`px-3 py-1 text-xs font-medium rounded-full border ${getPriorityColor(todo.priority)}`}>
                  {getPriorityIcon(todo.priority)} {
                    todo.priority === 'high' ? 'Alta' :
                    todo.priority === 'medium' ? 'Media' : 'Baja'
                  }
                </span>

                {/* Fecha límite */}
                {todo.dueDate && (
                  <div className={`flex items-center gap-1 text-sm px-2 py-1 rounded-lg ${
                    isOverdue 
                      ? 'text-red-600 bg-red-50' 
                      : todo.completed 
                      ? 'text-gray-400' 
                      : 'text-blue-600 bg-blue-50'
                  }`}>
                    <Calendar size={14} />
                    <span>
                      {formatDate(todo.dueDate)}
                      {isOverdue && ' (Vencida)'}
                    </span>
                  </div>
                )}

                {/* Fecha de creación */}
                <div className="flex items-center gap-1 text-sm text-gray-400">
                  <Clock size={14} />
                  <span>Creada: {formatDateTime(todo.createdAt)}</span>
                </div>

                {/* Fecha de actualización */}
                {todo.updatedAt && todo.updatedAt !== todo.createdAt && (
                  <div className="flex items-center gap-1 text-sm text-gray-400">
                    <Edit3 size={12} />
                    <span>Editada: {formatDateTime(todo.updatedAt)}</span>
                  </div>
                )}
              </div>
            </div>

            {/* Botones de acción */}
            <div className="flex gap-2">
              <button
                onClick={() => onEdit(todo)}
                className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors group"
                title="Editar tarea"
              >
                <Edit3 size={18} className="group-hover:scale-110 transition-transform" />
              </button>
              <button
                onClick={() => onDelete(todo.id)}
                className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors group"
                title="Eliminar tarea"
              >
                <Trash2 size={18} className="group-hover:scale-110 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}