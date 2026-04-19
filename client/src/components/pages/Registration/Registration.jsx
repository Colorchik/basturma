import { $api, setAccessToken } from "../../../utils/axios.instance";
import { Link, useNavigate, useOutletContext } from "react-router-dom"
import './Registration.css'

function Registration() {
    const {setUser}= useOutletContext()
    const navigate = useNavigate()

    function submitHandler(event) {
        event.preventDefault()

        console.log("EVENT: ", event.target);
        const { login, email, password, role } = event.target

        console.log("ELEMENTS: ", { login, email, password, });
        
        if(role.value === 'Покупатель'){
        const data = {
            login: login.value,
            email: email.value,
            password: password.value
        }

        $api.post("/users/register", data)
            .then(response => {
                console.log("DATA: ", response);
                if (response.status === 200) {
                    setAccessToken(response.data.accessToken)
                    setUser(response.data.user)
                    navigate("/")
                }
            })
        }
        if(role.value === 'Продавец'){
        const data = {
            login: login.value,
            email: email.value,
            password: password.value
        }

    

        $api.post("/salesman/register", data)
            .then(response => {
                console.log("DATA: ", response);
                if (response.status === 200) {
                    setAccessToken(response.data.accessToken)
                    setUser(response.data.user)
                    navigate("/")
                }
            })
        }
    }
    



    return (
        // <div>
        //     <h2>REGISTRATION</h2>
        //     <form 
        //         onSubmit={submitHandler}
        //         style={{ display: "flex", flexDirection: "column" }}>
        //         <label htmlFor="login">Login</label>
        //         <input type="text" id="login" />
        //         <label htmlFor="email">Email</label>
        //         <input type="text" id="email" />
        //         <label htmlFor="password">Password</label>
        //         <input type="text" id="password" />
        //         <select id="role" >
        //             <option value="Покупатель">Покупатель</option>
        //             <option value="Продавец">Продавец</option>
        //         </select>
        //         <input type="submit" />
        //     </form>
        // </div>
        <div className="registration-container">
            <h2 className="registration-title">Регистрация</h2>
            <p className="registration-subtitle">Создайте новый аккаунт</p>
            
            <form onSubmit={submitHandler} className="registration-form">
                <div className="form-group">
                    <label htmlFor="login" className="form-label">Логин</label>
                    <input 
                        type="text" 
                        id="login" 
                        className="form-input" 
                        placeholder="Придумайте логин"
                        required
                    
                    />
                    <span className="field-hint">Минимум 3 символа</span>
                </div>
                
                <div className="form-group">
                    <label htmlFor="email" className="form-label">Email</label>
                    <input 
                        type="text" 
                        id="email" 
                        className="form-input" 
                        placeholder="Введите ваш email"
                        required
                    />
                    <span className="field-hint">На этот email придет подтверждение</span>
                </div>
                
                <div className="form-group">
                    <label htmlFor="password" className="form-label">Пароль</label>
                    <input 
                        type="text" 
                        id="password" 
                        className="form-input" 
                        placeholder="Придумайте пароль"
                        required
                        
                    />
                    <span className="field-hint">Минимум 6 символов</span>
                </div>
                
                <div className="form-group">
                    <label htmlFor="role" className="form-label">Роль</label>
                    <select id="role" className="role-select">
                        <option value="Покупатель">Покупатель</option>
                        <option value="Продавец">Продавец</option>
                    </select>
                </div>
                
                <button type="submit" className="submit-button">
                    Зарегистрироваться
                </button>
            </form>
            
            <div className="login-link">
                <span>Уже есть аккаунт? </span>
                <Link to="/login">Войти</Link>
            </div>
        </div>
    );
}

export default Registration;