import { useEffect, useState } from "react";
import { useLocation, useNavigate, useOutletContext, useParams } from "react-router-dom";
import { $api } from "../../../utils/axios.instance";



function TransformPage() {
    // useState
    const {meat,id} = useParams()
    const {user} = useOutletContext()
    let location = useLocation()
    const [ card , setCard] = useState()
    const navigate = useNavigate()
    
    function upHandler(event) {
        event.preventDefault();
        const { name, meat_type, image_url, price_per_kg, description } = event.target;

        const data = {
            name: name.value,
            meat_type: meat_type.value,
            image_url: image_url.value,
            price_per_kg: price_per_kg.value,
            description: description.value,
        }
        console.log('data',data)
        $api.put(`/products/${meat}`, data)
        .then(data => {
            console.log("DATA: ", data);

        setExer(data.data)
        onCancel(false)    
        })
        .catch(err => console.log({ message: err }))
        navigate({
            pathname: `/`,
            search: `${true}`,
            hash: "#hash",
            })
    }

    console.log(location)
    // console.log(setExer)

    useEffect(()=>{
        $api.get(`/products/${meat}`)
            .then(data => {
                setCard(data.data)
            })
            .catch(error => {
                    console.error('Error fetching categories:', error);
                });
        },[])

console.log(card)
    return (
    <>
    <div>
        <h2>Редактирование Карточки</h2>
        <form onSubmit={upHandler} >
            <p></p>
            <label htmlFor="name">Название:     </label>
            <input defaultValue={card?.name} type="text" id="name" />
            <p></p>
            <label htmlFor="meat_type">Тип мяса: </label>
            <select defaultValue={card?.meat_type} id="meat_type">
                <option value='Говядина'>Говядина</option>
                <option value='Курица'>Курица</option>
                <option value='Конина'>Конина</option>
                <option value='Баранина'>Баранина</option>
            </select>
            <p></p>
            <label htmlFor="image_url">Картинка юрла:     </label>
            <input defaultValue={card?.image_url} type="text" id="image_url" />
            <p></p>
            <label htmlFor="price_per_kg">Вес продукта: </label>
            <input defaultValue={card?.price_per_kg} type="text" id="price_per_kg" />цена за kg
            <p></p>
            <label htmlFor="description ">Описание:     </label>
            <input defaultValue={card?.description} type="text" id="description" />
            <p></p>        
            <input type="submit" />
        </form> 
    </div>
    </>
    );
}

export default TransformPage;