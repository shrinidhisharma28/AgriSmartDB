import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { registerUser } from "../../services/auth.service";

import "./Register.css";

const Register = () => {

    const navigate = useNavigate();

    const [formData, setFormData] = useState({

        name: "",

        email: "",

        password: "",

        role: "ADMIN"

    });

    const [loading, setLoading] = useState(false);

    const [error, setError] = useState("");

    const [success, setSuccess] = useState("");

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

        setSuccess("");

        try {

            const response = await registerUser(formData);

            setSuccess(

                response.message ||

                "Registration successful."

            );

            setTimeout(() => {

                navigate("/login");

            },1500);

        }

        catch(error){

            console.error(error);

            setError(

                error.response?.data?.message ||

                "Registration failed."

            );

        }

        finally{

            setLoading(false);

        }

    };

    return(

        <div className="register-page">

            <div className="register-card">

                <h1>

                    Create Account

                </h1>

                <p>

                    Register to AgriSmartDB

                </p>

                {

                    error &&

                    <div className="register-error">

                        {error}

                    </div>

                }

                {

                    success &&

                    <div className="register-success">

                        {success}

                    </div>

                }

                <form

                    onSubmit={handleSubmit}

                >

                    <input

                        type="text"

                        name="name"

                        placeholder="Full Name"

                        value={formData.name}

                        onChange={handleChange}

                        required

                    />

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

                    <select

                        name="role"

                        value={formData.role}

                        onChange={handleChange}

                    >

                        <option value="ADMIN">

                            ADMIN

                        </option>

                        <option value="USER">

                            USER

                        </option>

                    </select>

                    <button

                        type="submit"

                        disabled={loading}

                    >

                        {

                            loading

                            ?

                            "Creating Account..."

                            :

                            "Register"

                        }

                    </button>

                </form>

                <div className="register-footer">

                    <span>

                        Already have an account?

                    </span>

                    <button

                        className="login-link"

                        onClick={()=>

                            navigate("/login")

                        }

                    >

                        Login

                    </button>

                </div>

            </div>

        </div>

    );

};

export default Register;