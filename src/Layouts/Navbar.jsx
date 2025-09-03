import { Link, NavLink } from "react-router";


const Navbar = () => {
    return (
        <div className="flex">
            {/* <Link to="/">Home</Link>
            <Link to="/products">products</Link>
            <Link to="/about">about</Link> */}
            <div className="m-5">
                <NavLink to='/' className={({ isActive }) => isActive ? 'text-red-600 gap-4 text-2xl font-bold' : ''}>Home</NavLink>
            </div>
            <div className="m-5">
                <NavLink to='resources' className={({ isActive }) => isActive ? 'text-red-600 gap-4 text-2xl font-bold' : ''}>resources</NavLink>
            </div >
            <div className="m-5">
                <NavLink to='settings' className={({ isActive }) => isActive ? 'text-red-600 gap-4 text-2xl font-bold' : ''}>settings</NavLink>
            </div>
            <div className="m-5">
                <NavLink to='products' className={({ isActive }) => isActive ? 'text-red-600 gap-4 text-2xl font-bold' : ''}>Products</NavLink>
            </div>
            <div className="m-5">
                <NavLink to='about' className={({ isActive }) => isActive ? 'text-red-600 gap-4 text-2xl font-bold' : ''}>About</NavLink>
            </div>
            <button className="btn btn-accent">Accent</button>

        </div>
    );
};

export default Navbar;