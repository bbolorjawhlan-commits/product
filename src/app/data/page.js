"use client";
 
import { Bitcount_Grid_Double_Ink } from "next/font/google";
import { useEffect, useState } from "react";    
import { useStyleRegistry } from "styled-jsx";
 
export default function Home() {
    const [products, setProducts] = useState([]);
    const [type, setType] = useState("all");
    const [inputValue, setInputValue] = useState("");
 
    useEffect(() => {
        fetch("https://dummyjson.com/products")
        .then((response) => response.json())
        .then((data) => setProducts(data.products));
    }, []);
    const newproducts = products.filter((product) => {
        if(type === "cheap"){
            return product.price < 50;
        }else if(type === "medium"){
            return product.price >= 50 && product.price < 200;
        }else if(type === "expensive") {
            return product.price > 200;
        }else if(type === "all"){
            return product;
        }else if(type === "S"){
            return product.title.toLowerCase().includes(inputValue.toLowerCase());
        }
    })
 
 
 
 
    return(
    <div className="body">
           <input
    style={{backgroundColor:"yellow" , borderRadius: "3px", marginLeft:"80px"}}
    onChange={(event) =>{
      setInputValue(event.target.value);
 
 
 
      console.log("hi")
    }}
    type="text"
    />
        <button onClick={() => setType("S")}>search</button>
        <button onClick={() => setType("cheap")}>-$50</button>
        <button onClick={() => setType("medium")}>$50 - $200</button>
        <button onClick={() => setType("expensive")}>+$200</button>
        <button onClick={() => setType("all")}>All</button>
          {newproducts.map((product , index) =>{
      return <div key={index} style={{border: "2px , solid , black" , width:"300px", borderRadius: "20px" , padding: "10px"}}>
        <img src={product.thumbnail} style={{borderRadius: "20px"}}/>
        <p style={{fontSize: "20px" , fontWeight: 700}} >{product.title}</p>
        <div style={{display: "flex", justifyContent: "space-between"}}>
        <p>{product.price} $</p>
        <p>{product.rating}</p>        
        </div>
      </div>
    })}
 
    </div>
    )
}
 