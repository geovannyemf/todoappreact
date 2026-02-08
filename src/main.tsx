import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './index.css'
import App from './App.tsx'
import { TodoApp } from './pages/TodoApp'
import { BasicUse } from './components/useEffectsExamples/basic/basicUse'

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      {
        path: '/',
        element: <TodoApp />,
      },
      {
        path: '/useState/todoApp',
        element: <TodoApp />,
      },
      {
        path: '/useEffect/basicUse',
        element: <BasicUse />,
      },
    ],
  },
]);

createRoot(document.getElementById('root')!).render(
  <RouterProvider router={router} />
)
