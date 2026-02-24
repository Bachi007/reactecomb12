import { useRef } from "react";
import { loginNow } from "./api";
import { useNavigate } from "react-router-dom";

function Login(){

        var usernameRef=useRef("");
        var passwordRef=useRef("");
        var navigate=useNavigate();
        var response;
        const checkLogin=(e)=>{
            e.preventDefault();
              loginNow({"username":usernameRef.current.value,"password":passwordRef.current.value})
              .then((res)=>{
                response=res.data;
                alert(response.status)
                if(response.role=="admin"){
                    localStorage.setItem("atoken",response.token)
                    navigate("/admin/add")
                }
                else if(response.role=="user"){

                }
              })
        }

    return(
        <>
        <h1>Login</h1>
        <div className="row">
            <div className="col-md-4">
                <form action="" onSubmit={checkLogin}>
                    <div className="form-group">
                        <label htmlFor="" className="form-label">username</label>
                        <input type="text" name="" id="" ref={usernameRef} className="form-control" />
                    </div>
                <div className="form-group">
                        <label htmlFor="" className="form-label">password</label>
                        <input type="password" name="" id="" ref={passwordRef} className="form-control" />
                    </div>
                        <div className="form-group">
                            <button type="submit" className="btn btn-primary">Login</button>
                        </div>

                </form>
            </div>
        </div>
        </>
    )

}
export default Login;