import './DocumentPage.css'
function DocumentPage() {
    return (
        <div className="basturma-info">
            <div className="basturma-header">
                <h1>Бастурма - Восточная Сладость из Мяса</h1>
                <div className="basturma-image">
                    <img src="https://cdn1.youla.io/files/images/360_360/67/1d/671d6de89d1d353f23070a26-2.jpg" alt="Бастурма - вяленое мясо" />
                </div>
            </div>

            <div className="basturma-content">
                <section className="basturma-history">
                    <h2>История происхождения</h2>
                    <p>
                        Бастурма — это традиционный продукт восточной кухни, который имеет многовековую историю. 
                        Родиной бастурмы считаются страны Ближнего Востока и Кавказа. Технология приготовления 
                        была разработана кочевыми народами, которым необходимо было сохранять мясо во время 
                        длительных переходов.
                    </p>
                </section>

                <section className="basturma-preparation">
                    <h2>Технология приготовления</h2>
                    <div className="preparation-steps">
                        <div className="step">
                            <h3>1. Выбор мяса</h3>
                            <p>Используется только качественная говяжья вырезка или кострец</p>
                        </div>
                        <div className="step">
                            <h3>2. Засолка</h3>
                            <p>Мясо тщательно натирается смесью соли и специй</p>
                        </div>
                        <div className="step">
                            <h3>3. Прессование</h3>
                            <p>Под гнетом в течение 2-3 недель</p>
                        </div>
                        <div className="step">
                            <h3>4. Вяление</h3>
                            <p>Естественная сушка в специальных условиях 3-4 недели</p>
                        </div>
                    </div>
                </section>

                <section className="basturma-characteristics">
                    <h2>Характеристики</h2>
                    <div className="characteristics-grid">
                        <div className="characteristic">
                            <span className="char-title">Внешний вид:</span>
                            <span className="char-value">Темно-красный цвет, плотная текстура</span>
                        </div>
                        <div className="characteristic">
                            <span className="char-title">Вкус:</span>
                            <span className="char-value">Пряный, насыщенный, с нотками чеснока и паприки</span>
                        </div>
                        <div className="characteristic">
                            <span className="char-title">Аромат:</span>
                            <span className="char-value">Яркий, пряный, с выраженными нотами специй</span>
                        </div>
                        <div className="characteristic">
                            <span className="char-title">Питательность:</span>
                            <span className="char-value">Высокое содержание белка, низкое - углеводов</span>
                        </div>
                    </div>
                </section>

                <section className="basturma-serving">
                    <h2>Как подавать и с чем сочетать</h2>
                    <div className="serving-options">
                        <div className="option">
                            <h3>Классическая нарезка</h3>
                            <p>Тонкими ломтиками в качестве закуски</p>
                        </div>
                        <div className="option">
                            <h3>С сыром и оливками</h3>
                            <p>В составе мясной тарелки</p>
                        </div>
                        <div className="option">
                            <h3>С красным вином</h3>
                            <p>Идеальное сочетание с каберне или мерло</p>
                        </div>
                        <div className="option">
                            <h3>В салатах</h3>
                            <p>Добавляет пикантность овощным блюдам</p>
                        </div>
                    </div>
                </section>

                <section className="basturma-benefits">
                    <h2>Полезные свойства</h2>
                    <ul className="benefits-list">
                        <li>Богатый источник белка</li>
                        <li>Содержит железо и витамины группы B</li>
                        <li>Не содержит углеводов</li>
                        <li>Длительный срок хранения</li>
                        <li>Отличный источник энергии</li>
                    </ul>
                </section>

                <section className="basturma-storage">
                    <h2>Условия хранения</h2>
                    <div className="storage-info">
                        <p><strong>Температура:</strong> от 0°C до +8°C</p>
                        <p><strong>Влажность:</strong> не более 75%</p>
                        <p><strong>Срок годности:</strong> до 6 месяцев в вакуумной упаковке</p>
                        <p><strong>После вскрытия:</strong> употребить в течение 2 недель</p>
                    </div>
                </section>
            </div>

            <div className="basturma-nutrition">
                <h2>Пищевая ценность на 100г</h2>
                <div className="nutrition-table">
                    <div className="nutrient">
                        <span>Белки</span>
                        <span>25-30 г</span>
                    </div>
                    <div className="nutrient">
                        <span>Жиры</span>
                        <span>10-15 г</span>
                    </div>
                    <div className="nutrient">
                        <span>Углеводы</span>
                        <span>0 г</span>
                    </div>
                    <div className="nutrient">
                        <span>Калорийность</span>
                        <span>200-250 ккал</span>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default DocumentPage;