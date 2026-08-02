import { useEffect, useState } from "react";

import DashboardCard from "../../components/layout/DashboardCard/DashboardCard";


import "./Dashboard.css";

import CropStatusChart from "../../components/dashboard/CropStatusChart";

import {
    getCropStatus,
    getDashboardSummary
} from "../../services/dashboard.service";

const Dashboard = () => {

    const [summary, setSummary] = useState(null);

    const [loading, setLoading] = useState(true);

    const [cropStatus, setCropStatus] = useState([]);

    useEffect(() => {

        loadDashboard();

    }, []);

    const loadDashboard = async () => {

        try {

            const response = await getDashboardSummary();

            setSummary(response.data);

            const cropResponse =
                await getCropStatus();

                setCropStatus(cropResponse.data);

        }

        catch(error){

            console.error(error);

        }

        finally{

            setLoading(false);

        }

    };

    if(loading){

        return <h2>Loading Dashboard...</h2>;

    }
    console.log("Summary:", summary);
    console.log("Crop Status:", cropStatus);

    return(

        <div>

            <h1>

                Dashboard

            </h1>

            <div className="dashboard-grid">

                <DashboardCard

                    title="Total Farms"

                    value={summary.total_farms}

                />

                <DashboardCard

                    title="Total Crops"

                    value={summary.total_crops}

                />

                <DashboardCard

                    title="Total Irrigations"

                    value={summary.total_irrigations}

                />

                <DashboardCard

                    title="Fertilizer Applications"

                    value={summary.total_fertilizer_applications}

                />

                <DashboardCard

                    title="Harvests"

                    value={summary.total_harvests}

                />

                <DashboardCard

                    title="Predictions"

                    value={summary.total_predictions}

                />

            </div>

            <div
                style={{
                    marginTop: "40px"
                }}
            >

                <h2>

                    Crop Status

                </h2>

                <CropStatusChart
                    data={
                        cropStatus.map(item => ({
                            ...item,
                            count: Number(item.count)
                        }))
                    }
                />

            </div>

        </div>

    );

};

export default Dashboard;