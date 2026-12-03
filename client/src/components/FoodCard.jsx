import { formatPrice } from "../api";

function FoodCard({ food, onAdd }){
    return(
        <article className="food-card">
            <div className="food-emoji">{food.emoji}</div>
            <h3>{food.name}</h3>
            <p className="food-desc">{food.description}</p>
            <div className="food-buttom">
                <strong>{formatPrice(food.price)}</strong>
                <button className="btn" onClick={() => onAdd(food)}>
                    Add
                </button>
            </div>
        </article>
    );
}
export default FoodCard;