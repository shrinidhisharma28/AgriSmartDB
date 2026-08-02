import { useEffect, useState } from "react";

import "./Profile.css";

const ProfilePage = () => {

    const [user, setUser] = useState({

        fullName: "",

        email: "",

        role: ""

    });

    useEffect(() => {

        const storedUser = JSON.parse(

            localStorage.getItem("user")

        );

        if (storedUser) {

            setUser({

                fullName:

                    storedUser.fullName ||

                    storedUser.name ||

                    "Administrator",

                email:

                    storedUser.email ||

                    "Not Available",

                role:

                    storedUser.role ||

                    "User"

            });

        }

    }, []);

    return (

        <div className="profile-page">

            <div className="profile-card">

                <div className="profile-avatar">

                    {user.fullName.charAt(0).toUpperCase()}

                </div>

                <h2>

                    {user.fullName}

                </h2>

                <p>

                    {user.role}

                </p>

                <hr />

                <div className="profile-info">

                    <div>

                        <strong>

                            Email

                        </strong>

                        <span>

                            {user.email}

                        </span>

                    </div>

                    <div>

                        <strong>

                            Role

                        </strong>

                        <span>

                            {user.role}

                        </span>

                    </div>

                </div>

            </div>

        </div>

    );

};

export default ProfilePage;