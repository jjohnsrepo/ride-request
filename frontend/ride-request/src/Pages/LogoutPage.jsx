import '../App.css';

export default function Logout() {
    return (
        <div className="logout-page">
            <div className="logout-box">
                <div className="logout-message">
                    <h1>You have been logged out.</h1>
                </div>

                <div className="logout-login-div">
                    <a href="/login" className="login-button">Log In</a>
                </div>
            </div>
        </div>
    );
}