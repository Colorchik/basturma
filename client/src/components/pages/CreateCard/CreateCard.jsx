
import { useEffect } from "react";
import { $api } from "../../../utils/axios.instance";
import { useNavigate, useOutletContext } from "react-router-dom";
import './CreateCard.css'

function CreateCard() {
    
    const {user} = useOutletContext()
    const navigate = useNavigate()
    // console.log("prodyct user", user)
    

    function newHandler(event) {
        event.preventDefault()
        const { name, meat_type, image_url, price_per_kg, description } = event.target

        const data = {
            name: name.value,
            meat_type: meat_type.value,
            image_url: image_url.value,
            price_per_kg: price_per_kg.value,
            description: description.value,
            salesman_id: user.id
        }
        

        $api.post('/products', data)
        .then(data => {
            console.log("DATA: ", data.data);
            navigate('/')
        })
        .catch(err => console.log({ message: err }))
        navigate(`/`)
    }

    return (
        <>
        <div>
        <h2>Создание новой карточки</h2>
        <form onSubmit={newHandler}>
            <p></p>
            <label htmlFor="name">Название: </label>
            <input type="text" id="name" />
            <p></p>
            <label htmlFor="meat_type">Тип мяса:     </label>
            <select id="meat_type">
                <option value='Говядина'>Говядина</option>
                <option value='Курица'>Курица</option>
                <option value='Конина'>Конина</option>
                <option value='Баранина'>Баранина</option>
            </select>
            <p></p>
            <label htmlFor="image_url">Картинка URL: </label>
            <input type="text" id="image_url" />
            <p></p>
            <label htmlFor="price_per_kg">Вес продукта: </label>
            <input type="text" id="price_per_kg" />цена за kg
            <p></p>
            <label htmlFor="description ">Описание: </label>
            <input type="text" id="description" />
            <p></p>      
            <input type="submit" />
        </form> 
    </div>
    </>
    //  <>
    //     <div className="create-card-container">
    //         <h2 className="form-title">Создание новой карточки</h2>
    //         <form onSubmit={newHandler} className="create-form">
    //             <div className="form-group">
    //                 <label htmlFor="name" className="form-label">Название:</label>
    //                 <input type="text" id="name" className="form-input" placeholder="Введите название продукта" />
    //             </div>
                
    //             <div className="form-group">
    //                 <label htmlFor="meat_type" className="form-label">Тип мяса:</label>
    //                 <select id="meat_type" className="form-select">
    //                     <option value='Говядина'>Говядина</option>
    //                     <option value='Курица'>Курица</option>
    //                     <option value='Конина'>Конина</option>
    //                     <option value='Баранина'>Баранина</option>
    //                 </select>
    //             </div>
                
    //             <div className="form-group">
    //                 <label htmlFor="image_url" className="form-label">Картинка URL:</label>
    //                 <input type="text" id="image_url" className="form-input" placeholder="https://example.com/image.jpg" />
    //             </div>
                
    //             <div className="form-group">
    //                 <label htmlFor="price_per_kg" className="form-label">Цена за кг:</label>
    //                 <input type="text" id="price_per_kg" className="form-input" placeholder="1000" />
    //                 <span className="price-hint">Укажите цену в рублях за килограмм</span>
    //             </div>
                
    //             <div className="form-group">
    //                 <label htmlFor="description" className="form-label">Описание:</label>
    //                 <input type="text" id="description" className="form-input" placeholder="Подробное описание продукта" />
    //             </div>
                
    //             <button type="submit" className="submit-button">Создать карточку</button>
    //         </form> 
    //     </div>
    //     </>
    );
}

export default CreateCard;