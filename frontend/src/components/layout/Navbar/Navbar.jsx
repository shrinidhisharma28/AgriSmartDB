import "./Navbar.css";

import { useNavigate } from "react-router-dom";

import { useAuth } from "../../../context/AuthContext";

const Navbar = () => {

    const navigate = useNavigate();

    const {

        user,

        logout

    } = useAuth();

    const handleLogout = () => {

        logout();

        navigate("/login");

    };

    return (

        <header className="navbar">

            <div>

                Welcome,

                <strong>

                    {" "}
                    {user?.email}

                </strong>

            </div>

            <button
                className="logout-btn"
                onClick={handleLogout}
            >

                Logout

            </button>

        </header>

    );

};

export default Navbar;