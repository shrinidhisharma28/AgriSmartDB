import { useEffect, useState } from "react";

import {
    queryHarvests,
    deleteHarvest
} from "../../services/harvest.service";

import HarvestList from "./HarvestList";
import HarvestForm from "./HarvestForm";

import SearchBar from "../../components/common/SearchBar/SearchBar";
import Pagination from "../../components/common/Pagination/Pagination";
import Button from "../../components/common/Button/Button";

import "./Harvest.css";

const HarvestPage = () => {

    const [harvests, setHarvests] = useState([]);

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState("");

    const [search, setSearch] = useState("");

    const [page, setPage] = useState(1);

    const [pagination, setPagination] = useState(null);

    const [showForm, setShowForm] = useState(false);

    const [selectedHarvest, setSelectedHarvest] = useState(null);

    useEffect(() => {

        loadHarvests();

    }, [page, search]);

    const loadHarvests = async () => {

        try {

            setLoading(true);

            const response = await queryHarvests({

                page,

                limit: 10,

                search

            });

            console.log(response);

            setHarvests(

                response.data

            );

            setPagination(

                response.data.pagination

            );

        }

        catch (error) {

            console.error(error);

            setError(

                error.response?.data?.message ||

                "Unable to fetch harvests."

            );

        }

        finally {

            setLoading(false);

        }

    };

    const handleDelete = async (harvest) => {

        if (

            !window.confirm(

                "Delete harvest record?"

            )

        ) {

            return;

        }

        try {

            await deleteHarvest(

                harvest.harvest_id

            );

            alert(

                "Deleted successfully."

            );

            loadHarvests();

        }

        catch (error) {

            console.error(error);

            alert(

                error.response?.data?.message ||

                "Delete failed."

            );

        }

    };

    if (loading) {

        return <h2>Loading...</h2>;

    }

    if (error) {

        return <h2>{error}</h2>;

    }

    return (

        <div className="harvest-page">

            <div className="harvest-header">

                <h1>

                    Harvest Management

                </h1>

            </div>

            <div className="harvest-toolbar">

                <SearchBar

                    value={search}

                    placeholder="Search Harvest..."

                    onChange={(event) => {

                        setSearch(

                            event.target.value

                        );

                        setPage(1);

                    }}

                />

                <Button

                    onClick={() => {

                        setSelectedHarvest(null);

                        setShowForm(true);

                    }}

                >

                    + Add Harvest

                </Button>

            </div>

            <HarvestList

                harvests={harvests}

                onEdit={(harvest) => {

                    setSelectedHarvest(harvest);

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

                    <HarvestForm

                        harvest={selectedHarvest}

                        onClose={() =>

                            setShowForm(false)

                        }

                        onSuccess={() => {

                            setShowForm(false);

                            loadHarvests();

                        }}

                    />

                )

            }

        </div>

    );

};

export default HarvestPage;