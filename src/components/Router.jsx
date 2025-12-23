import { Suspense,lazy } from "react";
import {createBrowserRouter,RouterProvider} from 'react-router-dom';
import Layout from "./Layout";
const Login=lazy(()=>import("./Login"));
const Signup=lazy(()=>import("./Signup"));
const bundels=createBrowserRouter([
    {
        path:"/",
        element:<Layout/>,
        children:[
        {
            index:true,
            element:<Signup/>
        },
        {
            path:"login",
            element:<Login/>
        }]
    }])

const Router=()=>
{
    return(
        <Suspense fallback={<h2>Loading.....</h2>}>
        <RouterProvider router={bundels}/>        
        </Suspense>
    );
};
export default Router;
