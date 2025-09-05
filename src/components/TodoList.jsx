// components/TodoList.jsx
import React from 'react';
import TodoItem from './TodoItem';

export default function TodoList({ todos, onToggleComplete, onEditTodo, onDeleteTodo, filter }) {
  if (todos.length === 0) {
    return (
      <div className="bg-white rounded-xl shadow-lg p-8 text-center">
        <div className="text-6xl mb-4">
          {filter === 'completed' ? '✅' : filter === 'pending' ? '📋' : '📝'}
        </div>
        <h3 className="text-lg font-medium text-gray-800 mb-2">
          {filter === 'completed' ? 'No hay tareas completadas' :
           filter === 'pending' ? 'No hay tareas pendientes' :
           'No hay tareas aún'}
        </h3>
        <p className="text-gray-600">
          {filter === 'all' ? '¡Agrega tu primera tarea para comenzar!' : 
           filter === 'pending' ? '¡Excelente trabajo! No tienes tareas pendientes.' :
           'Las tareas completadas aparecerán aquí.'}
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {todos.map(todo => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggleComplete={onToggleComplete}
          onEdit={onEditTodo}
          onDelete={onDeleteTodo}
        />
      ))}
    </div>
  );
}