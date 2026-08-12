"use client"
 
import { useState } from "react";
 
export default function page() {
  const [inputValue, setInputValue] = useState("");
  const [inputValue1, setInputValue1] = useState("");
  const [inputValue2, setInputValue2] = useState("");
  const [inputValue3, setInputValue3] = useState("");
  const [tasks, setTasks] = useState();
 
  const [product , setProduct] = useState([])
 
 
 
    function handleAdd (){
   const newObject = {
    name: inputValue,
    price: inputValue1,
    quantily: inputValue2,
    imgUrl: inputValue3
   };
   const newProduct = [...product, newObject];
   setProduct(newProduct)
  }
  return (
    <div>
    <input
    style={{backgroundColor:"yellow" , borderRadius: "10px", marginLeft:"80px"}}
    onChange={(event) =>{
      setInputValue(event.target.value);
    }}
    type="text"
    />
        <input
    style={{backgroundColor:"blue" , borderRadius: "10px", marginLeft:"80px"}}
    onChange={(event) =>{
      setInputValue1(event.target.value);
    }}
    type="number"
    />
        <input
    style={{backgroundColor:"red" , borderRadius: "10px", marginLeft:"80px"}}
    onChange={(event) =>{
      setInputValue2(event.target.value);
    }}
    type="number"
    />
        <input
    style={{backgroundColor:"green" , borderRadius: "10px", marginLeft:"80px"}}
    onChange={(event) =>{
      setInputValue3(event.target.value);
    }}
    />
    <button onClick={handleAdd}>Add</button>
    <div>
          {product.map((product , index) =>{
      return <div key={index} style={{border: "2px , solid , black" , width:"300px", borderRadius: "20px" , padding: "10px"}}>
        <img src={product.imgUrl} style={{borderRadius: "20px"}}/>
        <p style={{fontSize: "20px" , fontWeight: 700}} >{product.name}</p>
        <div style={{display: "flex", justifyContent: "space-between"}}>
        <p>{product.price} $</p>
        <p>{product.quantily}</p>

        
        </div>
      </div>
    })}
 
    </div>
    </div>
    
  );
}