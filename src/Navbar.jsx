import { Link, Outlet } from "react-router-dom";

function Navbar() {

    return (
        <>
            <nav className="navbar navbar-expand-md navbar-dark bg-dark">

                <ul className="navbar-nav">
                    <li className="nav-item">
                        <Link className="nav-link" to={"/admin/view"}>View Products</Link>                    </li>
                    <li className="nav-item">                        
                        <Link className="nav-link" to={"/admin/add"}>Add Products</Link>
                    </li>
                    <li className="nav-item">
                        <Link className="nav-link" to={"/admin/manage"}>Manage Products</Link>
                    </li>
                </ul>

            </nav>
            <Outlet></Outlet>
        </>
    )

}
export default Navbar;