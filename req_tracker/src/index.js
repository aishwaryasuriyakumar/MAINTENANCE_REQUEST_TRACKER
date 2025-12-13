import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import App from "./App";
import reportWebVitals from "./reportWebVitals";
import { createBrowserRouter, RouterProvider } from "react-router-dom";

import Home from "./Pages/Home";
import Login from "./Pages/Login";
import Register from "./Pages/Register";
import Dashboard from "./Pages/Dashboard";
import MyRequests from "./Pages/MyRequests";
import CreateRequest from "./Pages/CreateRequest";
import RequestDetails from "./Pages/RequestDetails";
import EditRequest from "./Pages/EditRequest";
import AdminDashboard from "./Pages/AdminDashboard";
import UpdateRequest from "./Pages/UpdateRequest";
import Profile from "./Pages/Profile";

const routerVariables = createBrowserRouter([
  
  {
    path: "/",
    element: <Home />,
  },
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/register",
    element: <Register />,
  },

  {
    path: "/",
    element: <App />,
    children: [
      { path: "dashboard", element: <Dashboard /> },
      { path: "admindashboard", element: <AdminDashboard /> },
      { path: "myrequests", element: <MyRequests /> },
      { path: "createrequest", element: <CreateRequest /> },
      { path: "request/:id", element: <RequestDetails /> },
      { path: "editrequest/:id", element: <EditRequest /> },
      { path: "updaterequest/:id", element: <UpdateRequest /> },
      { path: "profile", element: <Profile /> },
    ],
  },
]);

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <RouterProvider router={routerVariables} />
  </React.StrictMode>
);

reportWebVitals();
