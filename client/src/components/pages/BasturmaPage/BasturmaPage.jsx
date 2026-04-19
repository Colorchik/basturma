import { useEffect, useState } from "react";
import { $api } from "../../../utils/axios.instance";
import './BasturmaPage.css'; 
import { useNavigate } from "react-router-dom";
import { useOutletContext } from "react-router-dom";

function BasturmaPage() {
    const [categ, setCateg] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate()
    const {user} = useOutletContext()

    console.log("user",user)
    console.log(categ)
    function categHandler(event){
    console.log(event.target.alt)
        navigate(`/${event.target.alt}`)
    }

    useEffect(() => {
        $api.get('/category/cat')
            .then(data => {
                setCateg(data.data);
                setLoading(false);
            })
            .catch(error => {
                console.error('Error fetching categories:', error);
                setLoading(false);
            });
    }, []);

    if (loading) {
        return <div className="loading-state">Загрузка категорий...</div>;
    }

    return (
        <div onClick={(event)=>{
            event.preventDefault() 
            categHandler(event)
        }} className="basturma-container">
            {categ.length > 0 ? (
                <div className="category-grid">
                    {categ.map(cat => (
                        <div key={cat.id} className="category-card">
                            <img 
                                src={cat.image_url} 
                                alt={cat.name}
                                className="category-image"
                            />
                            <h3 className="category-name">{cat.name}</h3>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="empty-state">Категории не найдены</div>
            )}
        </div>
    );
}

export default BasturmaPage;