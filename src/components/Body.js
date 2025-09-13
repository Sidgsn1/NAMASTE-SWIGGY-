import RestaurentCard from "./RestaurentCard";
// import restaurentData from "../utils/mockData";
import { useEffect, useState } from "react";
import Shimmer from "./Shimmer";



const Body=()=>{
    const [listOfRestaurents,setListOfRestaurents]=useState([]);
    const [searchText,setSearchText]=useState("")
    const [filteredRestaurents,setFilteredRestaurents]=useState([]);

    useEffect(()=>{
        fetchData();
    },[])

    const fetchData=async ()=>{
       const data= await fetch('https://www.swiggy.com/dapi/restaurants/list/v5?lat=28.6261923&lng=77.321772&is-seo-homepage-enabled=true&page_type=DESKTOP_WEB_LISTING');

       const json=await data.json();

       console.log(json);

       setListOfRestaurents(json?.data.cards[4]?.card?.card?.gridElements?.infoWithStyle?.restaurants)
       setFilteredRestaurents(json?.data.cards[4]?.card?.card?.gridElements?.infoWithStyle?.restaurants)
       
    }


    return listOfRestaurents.length === 0 ? <Shimmer /> : (
        <div className='body'>
            <div className='filter-search'>
                <button className="filter-btn" onClick={()=>{

                    const filteredList=listOfRestaurents.filter(d=>parseFloat(d?.info?.avgRating)>4);

                    setFilteredRestaurents(filteredList)
                }} >Top Rated Restaurants</button>
                <div className="search">
                    <input className="search-box" type="text" placeholder="name" value={searchText} onChange={(e)=>setSearchText(e.target.value)}></input>
                    
                    <button className="search-btn" 
                        onClick={()=>{
                            console.log(searchText)
                            const filteredResData=listOfRestaurents.filter((res)=>(res?.info?.name.toLowerCase().includes(searchText.toLowerCase())))
                            setFilteredRestaurents(filteredResData);
                        }}>Search</button>
                </div>
            </div>
            <div className='res-container'>
                {filteredRestaurents.map((item)=>{
                    return (<RestaurentCard values={item} key={item.info.id} />)
                })}
            </div>
        </div>
    )
}
export default Body;