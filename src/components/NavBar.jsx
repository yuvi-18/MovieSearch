import "../css/NavBar.css"
import {Link} from 'react-router-dom';

export default function NavBar(){
    return (
        <nav className="navbar">
            <div className="navbar-brand">
                <Link to="/" style={{ color: "#f5f5dc" }}>Movie App</Link>
            </div>
            <div className='navbar-links'>
                <Link to="/" className="nav-link">Home</Link>
                <Link to="/favorites" className="nav-link">Favorites</Link>
            </div>
        </nav>
    )
}