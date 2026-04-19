import { useEffect, useState } from "react";
import { $api } from "../../../utils/axios.instance";
import { useNavigate, useOutletContext, useParams } from "react-router-dom";
import './SelectionPage.css'




function SelectionPage() {
    const {id} = useParams()
    const [prod, setProd] = useState([]);
    const [loading, setLoading] = useState(true);
    const [cartId , setCartId] =useState('')
    const navigate = useNavigate()
    const {user} = useOutletContext()
    const[meatARR , setMeatARR] = useState([])
    
    
    
    function shopHangler(event,id,amount){
            console.log("id",id,amount)

            const data = {
            user_id: user.id,
            total_amount: amount,
            products_id: Number(id) 
        }
            $api.post(`/basket`, data)
            .then((data) => console.log(data.data))
            navigate({
            pathname: "/basket",
            search: `${event.target.id}`,
            hash: `${event.target.id}`,
            
            })
    }


    function categHandler(event){
        setCartId(event.target.id),
        // <TransformPage Data={prod} setExer={setProd} />
        navigate({
            pathname: `/${id}/${event.target.id}`,
            search: `${event.target.id}`,
            hash: `${event.target.id}`,
            state:{ some: `${event.target.id}` },
            
            })
    }
    console.log(cartId)
    function deleteHangler(id){
        if(window.confirm("Точно удалить?")) {
        $api.delete(`/products/${id}`)
        .then((data) => {
            
            setProd(meat => meat.filter(el => el.id !== Number(id)));
            
        })
        .catch(error => console.error('Ошибка при удалении:', error));
    }
    }


    useEffect(()=>{
    $api.get('/products')
        .then(data => {
            setProd(data.data)
            setLoading(false);
        })
        .catch(error => {
                console.error('Error fetching categories:', error);
                setLoading(false);
            });
    },[])


if (loading) {
        return <div className="loading-state">Загрузка продуктов...</div>;
    }
    const meat = prod.filter((el)=>el.meat_type === id)
    
    console.log(meat)
    console.log("userId",user)
    
    return (
    // <>
    //     <div >
    //         {meat.length > 0 ? (
    //             <div >
    //                 {meat.map(el => (
    //                     <div id = {el.id} key={el.id} >
    //                         <img  id = {el.id} src={el.image_url} alt={el.name}/>
    //                         <h3  id = {el.id}>{el.name}</h3>
    //                         <p id = {el.id} >{el.price_per_kg}</p>
    //                         {((el?.salesman_id === user?.id)&&(user?.role === 'Продавец' ) ) ? (
    //                         <button onClick={(event)=>{event.preventDefault() 
    //                             categHandler(event)}} id = {el.id} >Редактировать</button>
    //                         ) : null }
    //                         {((el?.salesman_id === user?.id)&&(user?.role === 'Продавец' ) ) ? (
    //                         <button id = {el.id} el={el.id} onClick={ (event)=>{  
    //                             deleteHangler(event.target.id)}}>Удалить </button>
    //                         ) : null }
    //                         {(user?.role === 'Покупатель') ? (
    //                         <button id = {el.id} el={el.id} meat_type={el.meat_type} onClick={ (event)=>{  
    //                             shopHangler(event,el.id,el.price_per_kg)}}>Купить</button>
    //                         ) : null }
    //                     </div>
    //                 ))}
    //             </div>
    //         ) : (
    //             <div className="empty-state">Категории не найдены</div>
    //         )}
            
    //     </div>
    // </>
    <>
        <div className="selection-page-container">
            {meat.length > 0 ? (
                <div className="products-grid">
                    {meat.map(el => (
                        <div id={el.id} key={el.id} className="product-card">
                            {/* Бейдж для товаров продавца */}
                            {((el?.salesman_id === user?.id)&&(user?.role === 'Продавец')) && (
                                <div className="seller-badge">Ваш товар</div>
                            )}
                            
                            <img 
                                id={el.id} 
                                src={el.image_url} 
                                alt={el.name}
                                className="product-image"
                            />
                            <h3 id={el.id} className="product-title">{el.name}</h3>
                            <p id={el.id} className="product-price">{el.price_per_kg} ₽/кг</p>
                            
                            <div className="product-actions">
                                {((el?.salesman_id === user?.id)&&(user?.role === 'Продавец')) ? (
                                    <button 
                                        onClick={(event)=>{event.preventDefault(); categHandler(event)}} 
                                        id={el.id} 
                                        className="action-button edit-button"
                                    >
                                        Редактировать
                                    </button>
                                ) : null }
                                
                                {((el?.salesman_id === user?.id)&&(user?.role === 'Продавец')) ? (
                                    <button 
                                        id={el.id} 
                                        onClick={(event)=>{deleteHangler(event.target.id)}} 
                                        className="action-button delete-button"
                                    >
                                        Удалить
                                    </button>
                                ) : null }
                                
                                {(user?.role === 'Покупатель') ? (
                                    <button 
                                        id={el.id} 
                                        onClick={(event)=>{shopHangler(event,el.id,el.price_per_kg)}} 
                                        className="action-button buy-button"
                                    >
                                        Купить
                                    </button>
                                ) : null }
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="empty-state">Категории не найдены</div>
            )}
        </div>
    </>
    );
}

export default SelectionPage;