import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import App from "./App";
import reportWebVitals from "./reportWebVitals";
import { createBrowserRouter, RouterProvider } from "react-router-dom";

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

//just to create url and on which url which page should render/displayed => createBrowserRouter which takes array
const routerVariables = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        path: "/login",
        element: <Login></Login>,
      },
      {
        path: "/register",
        element: <Register></Register>,
      },
      {
        path: "/",
        element: <Dashboard></Dashboard>,
      },
      {
        path: "/myrequests",
        element: <MyRequests></MyRequests>,
      },
      {
        path: "/createrequest",
        element: <CreateRequest></CreateRequest>,
      },
      {
        path: "/request/:id",
        element: <RequestDetails></RequestDetails>,
      },
      {
        path: "/editrequest/:id",
        element: <EditRequest></EditRequest>,
      },
      {
        path: "/admindashboard",
        element: <AdminDashboard></AdminDashboard>,
      },
      {
        path: "/updaterequest/:id",
        element: <UpdateRequest></UpdateRequest>,
      },
      {
        path: "/profile",
        element: <Profile></Profile>,
      },
      {
        path: "*",
        element: <h1>Page not found Please check your URL</h1>,
      },
    ],
  },
]);

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <RouterProvider router={routerVariables}></RouterProvider>
  </React.StrictMode>
);

reportWebVitals();
