import { useEffect, useState } from "react";
import { getProducts } from "./api";

function ViewProducts(){

    var [products,setProducts]=useState([])   
    useEffect(()=>{
      getProducts()
      .then((response)=>setProducts(response.data))
    },[])
    
    return(
        <>
        {console.log(products)}
       <div className="container">
        <div className="row">
            {
                products.map((p)=>(
                    <div className="col-md-4 mt-5">
                        <div className="card">
                            <div className="card-header">
                                <img src={p.productImage} height={200} width={200} className="card-img-top" alt="" />
                            </div>  
                            <div className="card-body">
                                <h1 className="card-title">{p.productName}</h1>
                            </div>

                        </div>

                    </div>
                ))
            }
        </div>
       </div>
        </>
    )




}
export default ViewProducts;