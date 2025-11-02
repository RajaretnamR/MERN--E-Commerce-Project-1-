import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'


import { createBrowserRouter, RouterProvider } from "react-router-dom";
import ProductPage from './pages/productPage.jsx';
import Order from "./pages/Orders.jsx"
import Login from "./pages/Login.jsx"
import Signup from "./pages/Signup.jsx"

import { AuthProvider } from './context/AuthContext.jsx';

const router = createBrowserRouter([
  {path:"/" , element: <App/>},
  {path:"/product/:id" , element: <ProductPage/>},
  {path:"/orders" , element: <Order/>},
  {path:"/login" , element: <Login/>},
  {path:"/signup" , element: <Signup   />},
  
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider>
     <RouterProvider router={router}/>
    </AuthProvider>
  </StrictMode>,
)
  