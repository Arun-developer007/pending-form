import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";
const Layout=()=>
{
    return(
        <>
        <Outlet>
            <Navbar/>
        </Outlet>               
        </>
    )
}
export default Layout;
