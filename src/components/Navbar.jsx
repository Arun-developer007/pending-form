import { NavLink } from "react-router-dom";
const Navbar=()=>
{
    return(
        <nav>    
        <div className="btn">
            <button id="signup"><NavLink to="/">signup</NavLink></button>
            <button id="login"><NavLink to="/login">login</NavLink></button>
        </div>
        </nav>
    );
};
export default Navbar;
