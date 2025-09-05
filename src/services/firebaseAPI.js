// services/firebaseAPI.js

// Simulación de Firebase API (reemplaza con tu configuración real de Firebase)
export const FirebaseAPI = {
  // Simulación del endpoint GET
  getTodos: async () => {
    try {
      const stored = localStorage.getItem('todos');
      const todos = stored ? JSON.parse(stored) : [];
      // Simular delay de red
      await new Promise(resolve => setTimeout(resolve, 500));
      return todos;
    } catch (error) {
      console.error('Error getting todos:', error);
      throw error;
    }
  },
  
  // Simulación del endpoint POST
  addTodo: async (todoData) => {
    try {
      const todos = await FirebaseAPI.getTodos();
      const newTodo = {
        id: Date.now().toString(),
        ...todoData,
        createdAt: new Date().toISOString(),
        completed: false
      };
      const updated = [...todos, newTodo];
      localStorage.setItem('todos', JSON.stringify(updated));
      
      // Simular delay de red
      await new Promise(resolve => setTimeout(resolve, 300));
      return newTodo;
    } catch (error) {
      console.error('Error adding todo:', error);
      throw error;
    }
  },
  
  // Simulación del endpoint PUT/PATCH
  updateTodo: async (id, updates) => {
    try {
      const todos = JSON.parse(localStorage.getItem('todos') || '[]');
      const updatedTodos = todos.map(todo => 
        todo.id === id ? { ...todo, ...updates, updatedAt: new Date().toISOString() } : todo
      );
      localStorage.setItem('todos', JSON.stringify(updatedTodos));
      
      // Simular delay de red
      await new Promise(resolve => setTimeout(resolve, 300));
      return updatedTodos.find(todo => todo.id === id);
    } catch (error) {
      console.error('Error updating todo:', error);
      throw error;
    }
  },
  
  // Simulación del endpoint DELETE
  deleteTodo: async (id) => {
    try {
      const todos = JSON.parse(localStorage.getItem('todos') || '[]');
      const updated = todos.filter(todo => todo.id !== id);
      localStorage.setItem('todos', JSON.stringify(updated));
      
      // Simular delay de red
      await new Promise(resolve => setTimeout(resolve, 300));
      return { success: true };
    } catch (error) {
      console.error('Error deleting todo:', error);
      throw error;
    }
  }
};

/* 
CONFIGURACIÓN REAL DE FIREBASE:
Reemplaza el código anterior con esto cuando uses Firebase real:

import { initializeApp } from 'firebase/app';
import { 
  getFirestore, 
  collection, 
  addDoc, 
  getDocs, 
  doc, 
  updateDoc, 
  deleteDoc,
  orderBy,
  query 
} from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "tu-api-key",
  authDomain: "tu-proyecto.firebaseapp.com",
  projectId: "tu-proyecto-id",
  storageBucket: "tu-proyecto.appspot.com",
  messagingSenderId: "123456789",
  appId: "tu-app-id"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export const FirebaseAPI = {
  getTodos: async () => {
    const q = query(collection(db, 'todos'), orderBy('createdAt', 'desc'));
    const querySnapshot = await getDocs(q);
    const todos = [];
    querySnapshot.forEach((doc) => {
      todos.push({ id: doc.id, ...doc.data() });
    });
    return todos;
  },

  addTodo: async (todoData) => {
    const docRef = await addDoc(collection(db, 'todos'), {
      ...todoData,
      createdAt: new Date().toISOString(),
      completed: false
    });
    return { id: docRef.id, ...todoData, createdAt: new Date().toISOString(), completed: false };
  },

  updateTodo: async (id, updates) => {
    const todoRef = doc(db, 'todos', id);
    await updateDoc(todoRef, {
      ...updates,
      updatedAt: new Date().toISOString()
    });
    return { id, ...updates };
  },

  deleteTodo: async (id) => {
    await deleteDoc(doc(db, 'todos', id));
    return { success: true };
  }
};
*/