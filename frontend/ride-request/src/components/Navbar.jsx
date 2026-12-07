import './navBar.css';
import avatar from './noUserImage.jpg';
import logo from './rideShareAppLogo.png';


const navLinks = [
    { label: "Home", href: "/" },
];

export default function Navbar({ username = "Username", logoSrc = logo, avatarUrl = avatar, onLogout }) {
    return (
        <nav className="navbar">
            <img className={'navLogo'} src={logoSrc} alt="Logo"/>

            <ul className="navbar-links">
                {navLinks.map((link) => (
                    <li key={link.label}>
                        <a href={link.href}>{link.label}</a>
                    </li>
                ))}
            </ul>

            <div className="navbar-user">
                <span className="navbar-username">{username}</span>
                <span className="navbar-avatar">
                    <img src={avatarUrl} alt=""/>
                </span>
            </div>

            <button className={'navOut'} type="button" onClick={onLogout}>
                Logout
            </button>
        </nav>
    );
}
