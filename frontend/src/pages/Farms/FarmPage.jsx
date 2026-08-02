import { useEffect, useState } from "react";

import {
    queryFarms,
    deleteFarm
} from "../../services/farm.service";

import FarmList from "./FarmList";
import FarmForm from "./FarmForm";

import SearchBar from "../../components/common/SearchBar/SearchBar";
import Pagination from "../../components/common/Pagination/Pagination";
import Button from "../../components/common/Button/Button";

import "./Farm.css";

const FarmPage = () => {

    const [farms, setFarms] = useState([]);

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState("");

    const [search, setSearch] = useState("");

    const [page, setPage] = useState(1);

    const [pagination, setPagination] = useState(null);

    const [showForm, setShowForm] = useState(false);

    const [selectedFarm, setSelectedFarm] = useState(null);

    useEffect(() => {

        loadFarms();

    }, [page, search]);

    const loadFarms = async () => {

        try {

            setLoading(true);

            const response = await queryFarms({

                page,

                limit: 10,

                search

            });

            setFarms(response.data.farms);

            setPagination(response.data.pagination);

        }

        catch (error) {

            console.error(error);

            setError(

                error.response?.data?.message ||

                "Unable to fetch farms."

            );

        }

        finally {

            setLoading(false);

        }

    };

    const handleDelete = async (farm) => {

        const confirmed = window.confirm(

            `Delete "${farm.farm_name}"?`

        );

        if (!confirmed) {

            return;

        }

        try {

            await deleteFarm(

                farm.farm_id

            );

            alert(

                "Farm deleted successfully."

            );

            loadFarms();

        }

        catch (error) {

            console.error(error);

            alert(

                error.response?.data?.message ||

                "Unable to delete farm."

            );

        }

    };

    if (loading) {

        return <h2>Loading Farms...</h2>;

    }

    if (error) {

        return <h2>{error}</h2>;

    }

    return (

        <div className="farm-page">

            <div className="farm-header">

                <h1>

                    Farm Management

                </h1>

            </div>

            <div className="farm-toolbar">

                <SearchBar

                    value={search}

                    placeholder="Search farms..."

                    onChange={(event) => {

                        setSearch(

                            event.target.value

                        );

                        setPage(1);

                    }}

                />

                <Button

                    onClick={() => {

                        setSelectedFarm(null);

                        setShowForm(true);

                    }}

                >

                    + Add Farm

                </Button>

            </div>

            <FarmList

                farms={farms}

                onEdit={(farm) => {

                    setSelectedFarm(farm);

                    setShowForm(true);

                }}

                onDelete={handleDelete}

            />

            <Pagination

                page={page}

                pagination={pagination}

                onPrevious={() =>

                    setPage(page - 1)

                }

                onNext={() =>

                    setPage(page + 1)

                }

            />

            {

                showForm && (

                    <FarmForm

                        farm={selectedFarm}

                        onClose={() => {

                            setShowForm(false);

                        }}

                        onSuccess={() => {

                            setShowForm(false);

                            loadFarms();

                        }}

                    />

                )

            }

        </div>

    );

};

export default FarmPage;