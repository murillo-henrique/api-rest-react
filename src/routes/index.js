import React from 'react';
import { createBrowserRouter, Outlet } from 'react-router';

import Header from '../components/Header';

import Home from '../pages/Home';
import Login from '../pages/Login';
import Page404 from '../pages/404';

function Layout() {
  return (
    <>
      <Header />
      <Outlet />
    </>
  );
}

const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: 'login',
        element: <Login />,
      },
      {
        path: '*',
        element: <Page404 />,
      },
    ],
  },
]);

export default router;
