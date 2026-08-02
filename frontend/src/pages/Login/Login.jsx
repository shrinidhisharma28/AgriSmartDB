import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { loginUser } from "../../services/auth.service";
import { useAuth } from "../../context/AuthContext";

import "./Login.css";

const Login = () => {

    const navigate = useNavigate();

    const { login } = useAuth();

    const [formData, setFormData] = useState({

        email: "",

        password: ""

    });

    const [error, setError] = useState("");

    const [loading, setLoading] = useState(false);

    const handleChange = (event) => {

        setFormData({

            ...formData,

            [event.target.name]: event.target.value

        });

    };

    const handleSubmit = async (event) => {

        event.preventDefault();

        setLoading(true);

        setError("");

        try {

            const response = await loginUser(formData);

            const { token, user } = response.data;

            login(token);

            localStorage.setItem(

                "user",

                JSON.stringify(user)

            );

            navigate("/dashboard");

        }

        catch (error) {

            console.error(error);

            setError(

                error.response?.data?.message ||

                "Login failed."

            );

        }

        finally {

            setLoading(false);

        }

    };

    return (

        <div className="login-page">

            <div className="login-card">

                <h1>

                    AgriSmartDB

                </h1>

                <p>

                    Smart Crop Management System

                </p>

                {

                    error && (

                        <div className="login-error">

                            {error}

                        </div>

                    )

                }

                <form onSubmit={handleSubmit}>

                    <input

                        type="email"

                        name="email"

                        placeholder="Email"

                        value={formData.email}

                        onChange={handleChange}

                        required

                    />

                    <input

                        type="password"

                        name="password"

                        placeholder="Password"

                        value={formData.password}

                        onChange={handleChange}

                        required

                    />

                    <button

                        type="submit"

                        disabled={loading}

                    >

                        {

                            loading

                                ?

                                "Logging in..."

                                :

                                "Login"

                        }

                    </button>

                </form>

                <div className="login-footer">

                    <span>

                        New to AgriSmartDB?

                    </span>

                    <button

                        className="register-link"

                        onClick={() => navigate("/register")}

                    >

                        Register

                    </button>

                </div>

            </div>

        </div>

    );

};

export default Login;