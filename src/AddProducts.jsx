import { useRef, useState } from "react";
import { addProduct } from "./api";

function AddProducts(){

    var productName=useRef("")
    var productDescription=useRef("")
    var productPrice=useRef("")
    var productImage=useRef("")
        var response;
        const addNow=(e)=>{
            e.preventDefault();
                addProduct({"productName":productName.current.value,
                            "productDescription":productDescription.current.value,
                            "productPrice":productPrice.current.value,
                            "productImage":productImage.current.value
                })
                .then((res)=>{
                    response=res.data;
                    alert(response.status)
                })
            }
    return(
        <>
            <div className="row">
                <div className="col-md-4">
                    <form action="" onSubmit={addNow}>
                        <div className="form-group">
                            <label htmlFor="" className="form-label">product name</label>
                            <input type="text" name="" id="" ref={productName} className="form-control" />
                        </div>
                         <div className="form-group">
                            <label htmlFor="" className="form-label">product desc</label>
                            <input type="text" name="" id="" ref={productDescription} className="form-control" />
                        </div>
                         <div className="form-group">
                            <label htmlFor="" className="form-label">product image</label>
                            <input type="text" name="" id="" ref={productImage} className="form-control" />
                        </div>
                         <div className="form-group">
                            <label htmlFor="" className="form-label">product price</label>
                            <input type="text" name="" id="" ref={productPrice} className="form-control" />
                        </div>
                        <div className="form-group">
                            <button className="btn btn-success" type="submit">Add Product</button>
                        </div>
                    </form>
                </div>
            </div>
        
        </>
    )

}
export default AddProducts;