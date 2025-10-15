import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import axios from 'axios'

import TodoApp from './Components/TodoApp'

function App() {
 // Encadenamiento de peticiones
async function fetchUserDetails(postId: number): Promise<void> {
      try {
          // Petición 1: Obtener la publicación
          await axios.get(`https://jsonplaceholder.typicode.com/posts/${postId}`);
          console.log(`Paso 1: Post ID obtenido: ${postId}`);
         
          // Petición 2: Usar el resultado anterior para obtener los comentarios
          const commentsResponse = await axios.get(`https://jsonplaceholder.typicode.com/posts/${postId}/comments`);
          const commentsCount = commentsResponse.data.length;
         
          console.log(`Paso 2: Se encontraron ${commentsCount} comentarios para el Post ID ${postId}.`);
      } catch (error) {
          console.error('Error en el encadenamiento:', error);
      }
  }
  fetchUserDetails(1);
 
  return (
    <>
      <TodoApp />
    </>
  )
}

export default App
