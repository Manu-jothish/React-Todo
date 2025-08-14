import logo from "../assets/logo.svg";

export const Header = () => {
    return (
        <header>
            <span className="logo">
                <img src={logo} alt="logo" />
                <span>Taskmate</span>
            </span>
            
        </header>
    )
}