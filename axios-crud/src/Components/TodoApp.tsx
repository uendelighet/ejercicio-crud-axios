// Importamos React y dos hooks: useEffect y useState
// - useState: para manejar estados (variables que cambian y hacen que el componente se re-renderice)
// - useEffect: para ejecutar código al montar o actualizar el componente (similar a componentDidMount en clases)
import React, { useEffect, useState } from 'react';

// Importamos la librería axios, que permite hacer peticiones HTTP (GET, POST, DELETE, etc.) de forma más simple
import axios from 'axios';

// Definimos una interfaz TypeScript llamada "Todo"
// Esto sirve para tipar (dar forma) a los objetos que representan una tarea (todo)
interface Todo {
    id: number;        // identificador único de la tarea
    title: string;     // texto o título de la tarea
    completed: boolean;// indica si la tarea está completada o no
}

// Definimos el componente principal llamado TodoApp, que es un componente funcional de React (React.FC)
const TodoApp: React.FC = () => {

    // Estado que almacena la lista de tareas (un array de objetos Todo)
    // useState<Todo[]>([]) => el estado inicial es un array vacío de tipo Todo
    const [todos, setTodos] = useState<Todo[]>([]);

    // Estado para manejar el texto del nuevo todo que se está escribiendo en el input
    const [newTodo, setNewTodo] = useState('');

    // -------------------------- FUNCIONES CRUD --------------------------

    // Función para obtener (READ) las tareas desde la API
    // Se declara como asíncrona porque usa "await" dentro
    const fetchTodos = async () => {

        // Hacemos una petición GET a la API usando axios
        // axios.get<Todo[]>: le decimos que la respuesta será un arreglo de objetos tipo Todo
        // _limit=5: significa que solo queremos las primeras 5 tareas
        const res = await axios.get<Todo[]>('https://jsonplaceholder.typicode.com/todos?_limit=5');

        // res.data contiene el cuerpo de la respuesta (el array de todos)
        // setTodos actualiza el estado con esos datos, y React re-renderiza el componente
        setTodos(res.data);
    };

    // Función para crear (CREATE) una nueva tarea
    const addTodo = async () => {

        // Hacemos una petición POST para crear una nueva tarea en la API
        // Enviamos un objeto con title (el texto del input) y completed (false)
        const res = await axios.post<Todo>('https://jsonplaceholder.typicode.com/todos', {
            title: newTodo,     // título que viene del input controlado
            completed: false,   // siempre falso al crear una nueva tarea
        });

        // res.data contiene el nuevo objeto que la API devuelve con un id generado
        // Lo agregamos al inicio del array de todos existentes usando spread (...)
        setTodos([res.data, ...todos]);

        // Limpiamos el input para que quede vacío después de agregar
        setNewTodo('');
    };

    // Función para eliminar (DELETE) una tarea específica por id
    const deleteTodo = async (id: number) => {

        // Hacemos una petición DELETE a la API para borrar la tarea con el id dado
        await axios.delete(`https://jsonplaceholder.typicode.com/todos/${id}`);

        // Luego, filtramos el array de todos y quitamos la tarea que tenga ese id
        // Esto actualiza el estado y React re-renderiza la lista sin ese elemento
        setTodos(todos.filter(t => t.id !== id));
    };

    // -------------------------- EFECTO AL MONTAR --------------------------

    // useEffect se ejecuta una vez al montar el componente (porque el array [] está vacío)
    // Dentro, llamamos a fetchTodos() para cargar las tareas iniciales desde la API
    useEffect(() => {
        fetchTodos();
    }, []); // [] = sin dependencias → solo se ejecuta una vez

    // -------------------------- RENDERIZADO --------------------------

    // Lo que se retorna aquí es el JSX (la interfaz del componente)
    // Muestra el título, un input controlado, un botón para agregar, y la lista de tareas
    return (
        <div>
            {/* Título principal */}
            <h2>Lista de Tareas</h2>

            {/* Input controlado: su valor viene del estado newTodo, y cada cambio lo actualiza */}
            <input
                value={newTodo}
                onChange={(e) => setNewTodo(e.target.value)} // cada vez que se escribe, se actualiza el estado
            />

            {/* Botón para ejecutar la función addTodo al hacer clic */}
            <button onClick={addTodo}>Agregar</button>

            {/* Lista de tareas */}
            <ul>
                {/* Recorremos el array de todos con map() para mostrar cada tarea */}
                {todos.map(todo => (
                    // Cada <li> debe tener una key única (usamos todo.id)
                    <li key={todo.id}>
                        {/* Mostramos el título de la tarea */}
                        {todo.title}

                        {/* Botón para eliminar la tarea, llama a deleteTodo con el id correspondiente */}
                        <button onClick={() => deleteTodo(todo.id)}>Eliminar</button>
                    </li>
                ))}
            </ul>
        </div>
    );
};

// Exportamos el componente para poder usarlo en otros archivos
export default TodoApp;
