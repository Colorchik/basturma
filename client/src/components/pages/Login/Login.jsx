import { $api, setAccessToken } from "../../../utils/axios.instance";
import { Link, useNavigate, useOutletContext } from "react-router-dom"
import './Login.css'

function Login() {
    const {setUser}= useOutletContext()
    const navigate = useNavigate()

    function submitHandler(event) {
        event.preventDefault()
        const { login, password ,role} = event.target
        const data = {
            login: login.value,
            password: password.value
        }
        if(role.value === 'Покупатель'){
        $api.post("/users/login", data)
            .then(data => {
                console.log("DATA: ", data);
                setAccessToken(data.data.accessToken)
                setUser(data.data.user)
                navigate("/")
            })
            .catch(err => {
                console.log("ERR: ", err);
            })
        }
        if(role.value === 'Продавец'){
        $api.post("/salesman/login", data)
            .then(data => {
                console.log("DATA: ", data);
                setAccessToken(data.data.accessToken)
                setUser(data.data.user)
                navigate("/")
            })
            .catch(err => {
                console.log("ERR: ", err);
            })
        }
    }

    return (
        // <div>
        //     <h2>LOGIN</h2>
        //     <form onSubmit={submitHandler}>
        //         <label htmlFor="login">Login</label>
        //         <input type="text" id="login" />
        //         <label htmlFor="password">Password</label>
        //         <input type="text" id="password" />
        //         <select id="role" >
        //             <option value="Покупатель">Покупатель</option>
        //             <option value="Продавец">Продавец</option>
        //         </select>
        //         <input type="submit" />
        //     </form>
        // </div>
         <div className="login-container">
            <h2 className="login-title">Вход в систему</h2>
            <p className="login-subtitle">Введите ваши данные для входа</p>
            
            <form onSubmit={submitHandler} className="login-form">
                <div className="form-group">
                    <label htmlFor="login" className="form-label">Логин</label>
                    <input 
                        type="text" 
                        id="login" 
                        className="form-input" 
                        placeholder="Введите ваш логин"
                        required
                    />
                </div>
                
                <div className="form-group">
                    <label htmlFor="password" className="form-label">Пароль</label>
                    <input 
                        type="password" 
                        id="password" 
                        className="form-input" 
                        placeholder="Введите ваш пароль"
                        required
                    />
                </div>
                
                <div className="form-group">
                    <label htmlFor="role" className="form-label">Роль</label>
                    <select id="role" className="role-select">
                        <option value="Покупатель">Покупатель</option>
                        <option value="Продавец">Продавец</option>
                    </select>
                </div>
                
                <button type="submit" className="submit-button">
                    Войти в систему
                </button>
            </form>
            
            <div className="register-link">
                <span>Нет аккаунта? </span>
                <Link to="/registration">Зарегистрироваться</Link>
            </div>
        </div>
    );
}

export default Login;