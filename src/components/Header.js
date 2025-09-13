import { useState } from "react";
import { LOGO_URL } from "../utils/constant";

const Header=()=>{ 
    const [isLoggedIn,setIsLoggedIn]=useState(false);
    return(
        <div className='header'>
            <div className='logo-container'>
                <img className='logo' src={LOGO_URL} />
            </div>
            <div className='nav-items'>
                <ul>
                    <li>Home</li>
                    <li>About Us</li>
                    <li>Contact Us</li>
                    <li>Cart</li>
                </ul>
                    <button className="login-logout" onClick={()=>setIsLoggedIn(prev=>!prev)}>{isLoggedIn?"Logout":"Login"}</button>
            </div>
        </div>
    )
}
export default Header;