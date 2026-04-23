import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import UserList from "./components/UserList.jsx"
import AddUser from "./components/AddUser.jsx"

const routes = createBrowserRouter([
    {
        path: "",
        element: <App/>
    },
    {
        path: "/users",
        element: <UserList/>
    },
    {
        path: "/add-user",
        element: <AddUser/>
    }
])

createRoot(document.getElementById('root')).render(
    <RouterProvider router={routes}>
        <App />
    </RouterProvider>
)