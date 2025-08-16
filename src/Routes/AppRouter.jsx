import React from "react";
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import AuthLayout from "../layouts/AuthLayout";
import Login from "../Screens/AuthScreen/Login";
import Register from "../Screens/AuthScreen/Register";
import MainLayout from "../layouts/MainLayout";
import Home from "../Screens/MainScreen/Home";
import Cart from "../Screens/MainScreen/Cart";
import AdminLayout from "../layouts/AdminLayout"; 
import AdminHomeScreen from "../Screens/AdminScreen/AdminHomeScreen";

const AppRouter = () => {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <AuthLayout />,
      children: [
        {
          index: true,
          element: <Login />,
        },
        {
          path: "register",
          element: <Register />,
        },
      ],
    },
    {
      path: "/main",
      element: <MainLayout />,
      children: [
        {
          index: true,
          element: <Home />,
        },
        {
          path: "cart",
          element: <Cart />,
        },
      ],
    },
    {
      path: "admin",
      element: <AdminLayout />,
      children : [{
        index: true,
        element : <AdminHomeScreen />
      }]
    },
  ]);

  return <RouterProvider router={router} />;
};

export default AppRouter;
