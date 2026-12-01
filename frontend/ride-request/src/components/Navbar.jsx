import '../App.css';
const navLinks = [
    { label: "Home", href: "/" },
    { label: "Logout", href: "/logout" },
];

export default function Navbar() {
  return (
    <>
    <nav className="navbar">
      <ul className="navbar-list">
        {navLinks.map((link) => (
          <li key={link.href}>
            <a href={link.href}>{link.label}</a>
          </li>
        ))}
      </ul>
    </nav>
  );

    </>
  )
}
