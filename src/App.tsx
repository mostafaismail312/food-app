import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import "@fortawesome/fontawesome-free/css/all.min.css";
import AuthLayout from "./Shared/components/AuthLayout/AuthLayout";
import NotFound from "./Shared/components/NotFound/NotFound";
import Login from "./AuthModule/components/Login/Login";
import Register from "./AuthModule/components/Register/Register";
import Reset from "./AuthModule/components/Reset/Reset";
import ChangePass from "./AuthModule/components/ChangePass/ChangePass";
import ForgetPass from "./AuthModule/components/ForgetPass/ForgetPass";
import VerifyAcount from "./AuthModule/components/VerifyAcount/VerifyAcount";
import MasterLayout from "./Shared/components/MasterLayout/MasterLayout";
import Dashbord from "./DashbordModuel/components/Dashbord/Dashbord";
import RecipesList from "./RecipeModule/RecipesList/RecipesList";
import RecipeData from "./RecipeModule/components/RecipeData/RecipeData";
import CatergeriesList from "./CatergeriesModule/components/CatergeriesList/CatergeriesList";
import CatergeyData from "./CatergeriesModule/components/CatergeyData/CatergeyData";
import UsersData from "./UsersModule/compoents/UsersData/UsersData";
import { ToastContainer, toast } from "react-toastify";

function App() {
  const routes = createBrowserRouter([
    {
      path: "",
      element: <AuthLayout />,
      errorElement: <NotFound />,
      children: [
        { index: true, element: <Login /> },
        { path: "login", element: <Login /> },
        { path: "register", element: <Register /> },
        { path: "reset-pass", element: <Reset /> },
        { path: "Change-pass", element: <ChangePass /> },
        { path: "forget-pass", element: <ForgetPass /> },
        { path: "verify-acount", element: <VerifyAcount /> },
      ],
    },
    {
      path: "",
      element: <MasterLayout />,
      errorElement: <NotFound />,
      children: [
        { index: true, element: <Dashbord /> },
        { path: "recipes", element: <RecipesList /> },
        { path: "recipe-data", element: <RecipeData /> },
        { path: "reset-pass", element: <Reset /> },
        { path: "categories", element: <CatergeriesList /> },
        { path: "categor-data", element: <CatergeyData /> },
        { path: "Users", element: <UsersData /> },
      ],
    },
  ]);

  return (
    <>
      <RouterProvider router={routes}></RouterProvider>
      <ToastContainer />
    </>
  );
}

export default App;
