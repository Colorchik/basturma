import { use, useEffect, useState } from "react";
import { useLocation, useOutletContext } from "react-router-dom";
import { $api } from "../../../utils/axios.instance";
import './BasketPage.css'


function BasketPage(){
    const [card , setCard] = useState({})
    const [hoop , setHoop] = useState([])
    const location = useLocation()
    let id = location.hash.substring(1)
    console.log(id)
    const {user} = useOutletContext()
    
    
    useEffect(()=>{
        $api.get(`/basket`)
            .then((data)=> setCard(data.data.shop))
    },[])
    // const pop = hoop.filter(el => el.user_id == user.id)
    // const cards = 
    
    console.log(card)
    
    
    return(
        // <div >
        //     {card.length > 0 ? (
        //         <div >
        //             {card.map(cat => (
        //                 <div key={cat.id} >
        //                     <h3 >Название товара: {cat.name}</h3>
        //                     <img 
        //                         src={cat.image_url} 
        //                         alt={cat.name}
        //                     />
        //                     <p> Описание:{cat.description}</p>
        //                     <h3> Сумма товара: {cat.basket.total_amount} р</h3>
        //                     <h3> Количество: {cat.basket.cuantity}</h3>
        //                 </div>
        //             ))}
        //         </div>
        //     ) : (
        //         <div className="empty-state">Категории не найдены</div>
        //     )}
        // </div>
         <div className="basket-container">
            {card.length > 0 ? (
                <div className="basket-items-container">
                    {card.map(cat => (
                        <div key={cat.id} className="basket-item-card">
                            <img 
                                src={cat.image_url} 
                                alt={cat.name}
                                className="basket-item-image"
                            />
                            <div className="basket-item-info">
                                <h3 className="basket-item-title">Название товара: {cat.name}</h3>
                                <p className="basket-item-description">Описание: {cat.description}</p>
                                <div className="basket-item-details">
                                    <h3 className="basket-item-amount">Сумма товара: {cat.basket.total_amount} р</h3>
                                    <h3 className="basket-item-quantity">Количество: {cat.basket.cuantity}</h3>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="empty-state">Категории не найдены</div>
            )}
        </div>
    )
}

export default BasketPage;