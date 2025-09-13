import { img_URL } from "../utils/constant";
const RestaurentCard=({values})=>{
    const {name,cloudinaryImageId,avgRating,cuisines,costForTwo,sla}=values.info;
    return (
        <div className='res-card'>
            <div className='card-img'>
                <img className='food-img' src={img_URL+cloudinaryImageId} />
            </div>
            <div className='card-info'>
                <div className='name-rating'>
                    <h3 className='res-name'>{name}</h3>
                    <h4 className='res-rating'>{avgRating}⭐</h4>
                </div>
                <div className='cuisine-price'>
                    <h4 className='res-cuisine'>{cuisines.slice(0,2).join(", ")}</h4>
                    <h4 className='res-price'>{costForTwo.split(" ")[0]}</h4>
                </div>
                <h4 className='res-time'>{sla?.deliveryTime} mins</h4>
            </div>
        </div>
    )
}
export default RestaurentCard;