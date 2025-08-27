import { NavLink } from 'react-router-dom';
import { useSelector } from 'react-redux';
import '../Style/Nav.css'

export const Nav = () => {

    const currentAdver = useSelector(s => s.currentAdvertiser)
    console.log(currentAdver);

    return (
        <nav className="navbar">
            <img src="/a.png"></img>
            <NavLink to="./Home" className="link" activeClassName="active">Home</NavLink>
            <NavLink to="./LogIn" className="link" activeClassName="active">LogIn</NavLink>
            <NavLink to="./AllApartments" className="link" activeClassName="active">All Apartments</NavLink>
            <NavLink to="./Cities" className="link" activeClassName="active">All Cities</NavLink>
            <NavLink to="./Categories" className="link" activeClassName="active">All Categories</NavLink>
            {currentAdver._id && <NavLink to="./AddApartment" className="link" activeClassName="active">Add Apartment</NavLink>}
        </nav>
    );
};