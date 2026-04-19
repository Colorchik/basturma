import ReactDOM from 'react-dom/client';
import { createBrowserRouter, RouterProvider } from "react-router-dom"
import Main from './components/pages/Main/Main';
import Login from './components/pages/Login/Login';
import Registration from './components/pages/Registration/Registration';
import ProtectedRoute from './components/common/ProtectedRoute/ProtectedRoute';
// import Layout from './components/layouts/Layout/Layout';
import App from './App';
import BasturmaPage from './components/pages/BasturmaPage/BasturmaPage';
import DocumentPage from './components/pages/DocumentPage/DocumentPage';
import SelectionPage from './components/pages/SelectionPage/SelectionPage';
import CheckRoute from './components/common/CheckRoute';
import CreateCard from './components/pages/CreateCard/CreateCard';
import TransformPage from './components/pages/TransformPage/TransformPage';
import BasketPage from './components/pages/BasketPage/BasketPage';


const router = createBrowserRouter([
  
  {
    path: "/",
    element:<CheckRoute>
    <App/>
    </CheckRoute>,
    children: [
      {
        index: true,
        element: <BasturmaPage  />
      },
      {
        path: "/:id",
        element: <SelectionPage />
      },
      {
        path: "/document",
      element: <DocumentPage />
      },
      {
      path: "/login",
      element: <Login />
      },
      {
      path: "/registration",
      element: <Registration />
      },
      {
        path: "/CreateCard",
      element: <CreateCard />
      },
      {
        path: "/:id/:meat",
      element: <TransformPage />
      },
      {
        path: "/basket",
      element: <BasketPage />
      },
      {
      path: "/shop",
      element:
      <ProtectedRoute>
        <Main />
      </ProtectedRoute>,
      },
    ]
  },
  
])

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <RouterProvider router={router} />
);
