import '../App.css';
import avatar from './noUserImage.jpg';
import logo from './rideShareAppLogo.png';

const navLinks = [
    { label: "Home", href: "/" },
];

export default function Navbar({ username = "Username", logoSrc = logo, avatarUrl = avatar, onLogout }) {
    return (
        <nav className="navbar">
            <a href="/" className="navbar-logo">
                <img src={logoSrc} alt="Logo"/>
            </a>

            <ul className="navbar-links">
                {navLinks.map((link) => (
                    <li key={link.label}>
                        <a href={link.href}>{link.label}</a>
                    </li>
                ))}
                <li>
                    <button type="button" onClick={onLogout}>
                        Logout
                    </button>
                </li>
            </ul>

            <div className="navbar-user">
                <span className="navbar-username">{username}</span>
                <span className="navbar-avatar">
          <img src={avatarUrl} alt=""/>
        </span>
            </div>
        </nav>
    );
}
