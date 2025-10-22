import { createBrowserRouter } from "react-router";
import HomeLayout from "../Layouts/HomeLayout";
import Home from "../Pages/Home";
import MyProfile from "../Pages/MyProfile";
import PlantDetails from "../Pages/PlantDetails";
import Login from "../Pages/Login";
import Signup from "../Pages/Signup";
import Plants from "../Pages/Plants";

const router = createBrowserRouter([
  {
    path: "/",
    element:<HomeLayout></HomeLayout>,
    children:[
          {
    path: "/",
    element: <Home/>,
  },
          {
    path: "/Plants",
    element: <Plants/>,
  },
   {
    path: "/My-profile",
    element: <MyProfile/>,
  },
   {
    path: "/PlantDetails",
    element: <PlantDetails/>,
  },
  {
    path: "/Login",
    element: <Login/>,
  },
  
  {
    path: "/Signup",
    element: <Signup/>,
  },
  {
    path: "/*",
    element: <Error/>,
    
  },
    ]
  
  },
  
 
 
  
  
]);


export default router