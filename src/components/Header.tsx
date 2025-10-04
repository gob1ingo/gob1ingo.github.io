import { Link } from "react-router-dom";

function Header() {
    return (
        <header>
            <h1>
                <Link to="/">Matthew Sikorski</Link>
            </h1>
            <nav>
                <a href="#namecard">Intro.</a>
                <a href="#credentials">Credentials</a>
                <a href="#software-experience">Software Exp.</a>
            </nav>
        </header>
    );
}

export default Header;