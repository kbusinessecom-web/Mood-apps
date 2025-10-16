// main.tsx: Entrée app web, routes et store
import React from 'react';
import ReactDOM from 'react-dom/client';
import { Provider } from 'react-redux';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import './index.css';
import { store } from './store';
import App from './routes/App';
import Onboarding from './routes/Onboarding';
import Dashboard from './routes/Dashboard';
import Mood from './routes/Mood';
import Plan from './routes/Plan';
import Profile from './routes/Profile';
import Subscribe from './routes/Subscribe';
import Admin from './routes/Admin';

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      { index: true, element: <Dashboard /> },
      { path: 'onboarding', element: <Onboarding /> },
      { path: 'mood', element: <Mood /> },
      { path: 'plan', element: <Plan /> },
      { path: 'profile', element: <Profile /> },
      { path: 'subscribe', element: <Subscribe /> },
      { path: 'admin', element: <Admin /> },
    ],
  },
]);

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <Provider store={store}>
      <RouterProvider router={router} />
    </Provider>
  </React.StrictMode>,
);
