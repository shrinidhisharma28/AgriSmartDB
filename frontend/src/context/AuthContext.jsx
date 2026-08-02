import { createContext, useContext, useEffect, useState } from "react";

import { jwtDecode } from "jwt-decode";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {

    const [user, setUser] = useState(null);

    const [token, setToken] = useState(
        localStorage.getItem("token")
    );

    const [loading, setLoading] = useState(true);

    useEffect(() => {

        if (token) {

            try {

                const decoded = jwtDecode(token);

                setUser(decoded);

            } catch (error) {

                console.error(error);

                logout();

            }

        }

        setLoading(false);

    }, [token]);

    const login = (jwtToken) => {

        localStorage.setItem(
            "token",
            jwtToken
        );

        setToken(jwtToken);

        setUser(jwtDecode(jwtToken));

    };

    const logout = () => {

        localStorage.removeItem("token");

        setToken(null);

        setUser(null);

    };

    return (

        <AuthContext.Provider

            value={{

                user,

                token,

                loading,

                login,

                logout,

                isAuthenticated: !!token

            }}

        >

            {children}

        </AuthContext.Provider>

    );

};

export const useAuth = () => {

    return useContext(AuthContext);

};