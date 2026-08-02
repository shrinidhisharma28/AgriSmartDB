import Sidebar from "../components/layout/Sidebar/Sidebar";

import Navbar from "../components/layout/Navbar/Navbar";

const MainLayout = ({ children }) => {

    return (

        <>

            <Sidebar />

            <div
                style={{

                    marginLeft:"250px",

                    minHeight:"100vh",

                    background:"var(--background-color)"

                }}
            >

                <Navbar />

                <main
                    style={{
                        padding:"30px"
                    }}
                >

                    {children}

                </main>

            </div>

        </>

    );

};

export default MainLayout;