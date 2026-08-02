import { NavLink } from "react-router-dom";

import {
    FaHome,
    FaTractor,
    FaSeedling,
    FaTint,
    FaFlask,
    FaWarehouse,
    FaChartLine,
    FaChartBar,
    FaUser
} from "react-icons/fa";

import "./Sidebar.css";

const Sidebar = () => {

    const menuItems = [

        {
            name: "Dashboard",
            path: "/dashboard",
            icon: <FaHome />
        },

        {
            name: "Farms",
            path: "/farms",
            icon: <FaTractor />
        },

        {
            name: "Crops",
            path: "/crops",
            icon: <FaSeedling />
        },

        {
            name: "Irrigation",
            path: "/irrigations",
            icon: <FaTint />
        },

        {
            name: "Fertilizers",
            path: "/fertilizers",
            icon: <FaFlask />
        },

        {
            name: "Harvest",
            path: "/harvests",
            icon: <FaWarehouse />
        },

        {
            name: "Yield Prediction",
            path: "/yield-predictions",
            icon: <FaChartLine />
        },

        {
            name: "Profile",
            path: "/profile",
            icon: <FaUser />
        }

    ];

    return (

        <aside className="sidebar">

            <h2 className="logo">

                🌱 AgriSmartDB

            </h2>

            <nav>

                {

                    menuItems.map((item) => (

                        <NavLink
                            key={item.path}
                            to={item.path}
                            className={({ isActive }) =>
                                isActive
                                    ? "sidebar-link active"
                                    : "sidebar-link"
                            }
                        >

                            <span className="sidebar-icon">

                                {item.icon}

                            </span>

                            <span>

                                {item.name}

                            </span>

                        </NavLink>

                    ))

                }

            </nav>

        </aside>

    );

};

export default Sidebar;