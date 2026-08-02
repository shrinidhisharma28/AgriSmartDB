import { useEffect, useState } from "react";

import {
    queryIrrigations,
    deleteIrrigation
} from "../../services/irrigation.service";

import IrrigationList from "./IrrigationList";
import IrrigationForm from "./IrrigationForm";

import SearchBar from "../../components/common/SearchBar/SearchBar";
import Pagination from "../../components/common/Pagination/Pagination";
import Button from "../../components/common/Button/Button";

import "./Irrigation.css";

const IrrigationPage = () => {

    const [irrigations, setIrrigations] = useState([]);

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState("");

    const [search, setSearch] = useState("");

    const [page, setPage] = useState(1);

    const [pagination, setPagination] = useState(null);

    const [showForm, setShowForm] = useState(false);

    const [selectedIrrigation, setSelectedIrrigation] = useState(null);

    useEffect(() => {

        loadIrrigations();

    }, [page, search]);

    const loadIrrigations = async () => {

        try {

            setLoading(true);

            const response = await queryIrrigations({

                page,

                limit: 10,

                search

            });

            console.log("Complete Response:", response);
console.log("Response Data:", response.data);
console.log("Records:", response.data.records);
console.log("Irrigations:", response.data.irrigations);

            console.log(response);

            setIrrigations(response.data.records);

            setPagination(

                response.data.pagination

            );

        }

        catch (error) {

            console.error(error);

            setError(

                error.response?.data?.message ||

                "Unable to fetch irrigations."

            );

        }

        finally {

            setLoading(false);

        }

    };
    
    const handleDelete = async (irrigation) => {

        if (!window.confirm(`Delete irrigation record?`)) {

            return;

        }

        try {

            await deleteIrrigation(

                irrigation.irrigation_id

            );

            alert("Deleted successfully.");

            loadIrrigations();

        }

        catch (error) {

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

        <div className="irrigation-page">

            <div className="irrigation-header">

                <h1>Irrigation Management</h1>

            </div>

            <div className="irrigation-toolbar">

                <SearchBar

                    value={search}

                    placeholder="Search irrigation..."

                    onChange={(event) => {

                        setSearch(event.target.value);

                        setPage(1);

                    }}

                />

                <Button

                    onClick={() => {

                        setSelectedIrrigation(null);

                        setShowForm(true);

                    }}

                >

                    + Add Irrigation

                </Button>

            </div>

            <IrrigationList

                irrigations={irrigations}

                onEdit={(irrigation) => {

                    setSelectedIrrigation(irrigation);

                    setShowForm(true);

                }}

                onDelete={handleDelete}

            />

            <Pagination

                page={page}

                pagination={pagination}

                onPrevious={() => setPage(page - 1)}

                onNext={() => setPage(page + 1)}

            />

            {

                showForm && (

                    <IrrigationForm

                        irrigation={selectedIrrigation}

                        onClose={() => setShowForm(false)}

                        onSuccess={() => {

                            setShowForm(false);

                            loadIrrigations();

                        }}

                    />

                )

            }

        </div>

    );

};

export default IrrigationPage;