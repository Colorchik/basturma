import { Link, NavLink, Outlet, useNavigate} from "react-router-dom";
import "./Navbar.css";
import { useEffect, useState } from "react";
import { $api } from "../../../utils/axios.instance";

function Navbar({ user , setUser}) {
    
const  navigate = useNavigate()

    

    function logoutHandler() {
            $api("/users/logout")
                .then(response => {
                    if (response.status === 200) {
                        setUser(null)
                        navigate("/")
                    }
                })
        }
    
        
    
    return (
        <>
        <nav>
            <NavLink style={{fontSize:'40px'}} to="/">Basturma</NavLink>
            <br></br>
            <div>
                { 
                user?.role === 'Покупатель' ?  <>
                    <NavLink to="/basket">Корзина</NavLink>
                    <br></br>
                    
                    </> : null
                }
                { 
                user?.role === 'Продавец' ?  <>
                    <NavLink to="/CreateCard">создать карточку</NavLink>
                    <br></br>
                    
                    </> : null
                }
                
                <NavLink to="/document">Что такое Бастурма</NavLink>
                <br></br>

                { 
                user ?  <>
                    <button onClick={logoutHandler}>Выйти</button>
                    </> : <>
                    <NavLink to="/registration">Регистрация</NavLink>
                    <br></br>
                    <NavLink to="/login">Логин</NavLink>
                    <br></br>
                    </>
                }
                
            </div>
        </nav>
        
        </>
    )
}

export default Navbar;