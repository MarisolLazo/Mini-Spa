// App.jsx
import React, { useState, useEffect } from 'react';
import TodoForm from './components/TodoForm';
import TodoList from './components/TodoList';
import TodoStats from './components/TodoStats';
import TodoFilters from './components/TodoFilters';
import { FirebaseAPI } from './services/firebaseAPI';

export default function App() {
  const [todos, setTodos] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [editingTodo, setEditingTodo] = useState(null);
  const [filter, setFilter] = useState('all');

  // Cargar todos al iniciar (GET endpoint)
  useEffect(() => {
    loadTodos();
  }, []);

  const loadTodos = async () => {
    try {
      setIsLoading(true);
      const data = await FirebaseAPI.getTodos();
      setTodos(data);
    } catch (error) {
      console.error('Error loading todos:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleAddTodo = async (todoData) => {
    try {
      const newTodo = await FirebaseAPI.addTodo(todoData);
      setTodos([...todos, newTodo]);
    } catch (error) {
      console.error('Error adding todo:', error);
    }
  };

  const handleUpdateTodo = async (id, updates) => {
    try {
      await FirebaseAPI.updateTodo(id, updates);
      setTodos(todos.map(todo => 
        todo.id === id ? { ...todo, ...updates } : todo
      ));
      setEditingTodo(null);
    } catch (error) {
      console.error('Error updating todo:', error);
    }
  };

  const handleDeleteTodo = async (id) => {
    try {
      await FirebaseAPI.deleteTodo(id);
      setTodos(todos.filter(todo => todo.id !== id));
    } catch (error) {
      console.error('Error deleting todo:', error);
    }
  };

  const handleToggleComplete = async (id) => {
    const todo = todos.find(t => t.id === id);
    await handleUpdateTodo(id, { completed: !todo.completed });
  };

  const handleEditTodo = (todo) => {
    setEditingTodo(todo);
  };

  const handleCancelEdit = () => {
    setEditingTodo(null);
  };

  const filteredTodos = todos.filter(todo => {
    switch (filter) {
      case 'completed': return todo.completed;
      case 'pending': return !todo.completed;
      default: return true;
    }
  });

  const completedCount = todos.filter(todo => todo.completed).length;
  const pendingCount = todos.length - completedCount;

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            📝 Mi Lista de Tareas
          </h1>
          <p className="text-gray-600">Organiza tu día de manera eficiente</p>
          
          <TodoStats 
            total={todos.length}
            completed={completedCount}
            pending={pendingCount}
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Formulario */}
          <div className="lg:col-span-1">
            <TodoForm
              onAddTodo={handleAddTodo}
              onUpdateTodo={handleUpdateTodo}
              editingTodo={editingTodo}
              onCancelEdit={handleCancelEdit}
            />
          </div>

          {/* Lista de Tareas */}
          <div className="lg:col-span-2">
            <TodoFilters 
              filter={filter}
              onFilterChange={setFilter}
            />
            
            <TodoList
              todos={filteredTodos}
              onToggleComplete={handleToggleComplete}
              onEditTodo={handleEditTodo}
              onDeleteTodo={handleDeleteTodo}
              filter={filter}
            />
          </div>
        </div>
      </div>
    </div>
  );
}