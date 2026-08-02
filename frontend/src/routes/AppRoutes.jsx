import {

    Routes,
    Route,
    Navigate

} from "react-router-dom";

import Login from "../pages/Login/Login";

import Dashboard from "../pages/Dashboard/Dashboard";

import NotFound from "../pages/NotFound/NotFound";

import ProtectedRoute from "./ProtectedRoute";

import MainLayout from "../layouts/MainLayout";

import AuthLayout from "../layouts/AuthLayout";

import FarmPage from "../pages/Farms/FarmPage";

import CropPage from "../pages/Crops/CropPage";

import IrrigationPage from "../pages/Irrigation/IrrigationPage";

import FertilizerPage from "../pages/Fertilizer/FertilizerPage";

import HarvestPage from "../pages/Harvest/HarvestPage";

import YieldPredictionPage from "../pages/YieldPrediction/YieldPredictionPage";

import ProfilePage from "../pages/Profile/ProfilePage";

import Register from "../pages/Register/Register";

const AppRoutes = () => {

    return (

        <Routes>

            <Route

                path="/"

                element={<Navigate to="/login" replace />}

            />

            <Route

                path="/login"

                element={

                    <AuthLayout>

                        <Login />

                    </AuthLayout>

                }

            />

            <Route

                path="/dashboard"

                element={

                    <ProtectedRoute>

                        <MainLayout>

                            <Dashboard />

                        </MainLayout>

                    </ProtectedRoute>

                }

            />

            <Route

                path="*"

                element={<NotFound />}

            />

            <Route
                path="/farms"
                element={
                    <ProtectedRoute>
                        <MainLayout>
                            <FarmPage />
                        </MainLayout>
                    </ProtectedRoute>
                }
            />

            <Route
                path="/crops"
                element={
                    <ProtectedRoute>
                        <MainLayout>
                            <CropPage />
                        </MainLayout>
                    </ProtectedRoute>
                }
            />

            <Route
                path="/irrigations"
                element={
                    <ProtectedRoute>
                        <MainLayout>
                            <IrrigationPage />
                        </MainLayout>
                    </ProtectedRoute>
                }
            />


            <Route
                path="/fertilizers"
                element={
                    <ProtectedRoute>
                        <MainLayout>
                            <FertilizerPage />
                        </MainLayout>
                    </ProtectedRoute>
                }
            />

            <Route
                path="/harvests"
                element={
                    <ProtectedRoute>
                        <MainLayout>
                            <HarvestPage />
                        </MainLayout>
                    </ProtectedRoute>
                }
            />

            <Route
                path="/yield-predictions"
                element={
                    <ProtectedRoute>
                        <MainLayout>
                            <YieldPredictionPage />
                        </MainLayout>
                    </ProtectedRoute>
                }
            />

            <Route
                path="/profile"
                element={
                    <ProtectedRoute>
                        <MainLayout>
                            <ProfilePage />
                        </MainLayout>
                    </ProtectedRoute>
                }
            />

            <Route
                path="/register"
                element={
                    <AuthLayout>
                        <Register />
                    </AuthLayout>
                }
            />

        </Routes>

    );

};



export default AppRoutes;