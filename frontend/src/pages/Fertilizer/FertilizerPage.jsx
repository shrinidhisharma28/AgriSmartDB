import { useEffect, useState } from "react";

import {
    queryFertilizerApplications,
    deleteFertilizerApplication
} from "../../services/fertilizer.service";

import FertilizerList from "./FertilizerList";
import FertilizerForm from "./FertilizerForm";

import SearchBar from "../../components/common/SearchBar/SearchBar";
import Pagination from "../../components/common/Pagination/Pagination";
import Button from "../../components/common/Button/Button";

import "./Fertilizer.css";

const FertilizerPage = () => {

    const [applications, setApplications] = useState([]);

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState("");

    const [search, setSearch] = useState("");

    const [page, setPage] = useState(1);

    const [pagination, setPagination] = useState(null);

    const [showForm, setShowForm] = useState(false);

    const [selectedApplication, setSelectedApplication] = useState(null);

    useEffect(() => {

        loadApplications();

    }, [page, search]);

    const loadApplications = async () => {

        try {

            setLoading(true);

            const response =
                await queryFertilizerApplications({

                    page,

                    limit: 10,

                    search

                });

            console.log(response);

            setApplications(

                response.data.records

            );

            setPagination(

                response.data.pagination

            );

        }

        catch(error){

            console.error(error);

            setError(

                error.response?.data?.message ||

                "Unable to fetch fertilizer applications."

            );

        }

        finally{

            setLoading(false);

        }

    };

    const handleDelete = async(application)=>{

        if(!window.confirm(

            "Delete fertilizer application?"

        )){

            return;

        }

        try{

            await deleteFertilizerApplication(

                application.application_id

            );

            alert(

                "Deleted successfully."

            );

            loadApplications();

        }

        catch(error){

            console.error(error);

            alert(

                error.response?.data?.message ||

                "Delete failed."

            );

        }

    };

    if(loading){

        return <h2>Loading...</h2>;

    }

    if(error){

        return <h2>{error}</h2>;

    }

    return(

        <div className="fertilizer-page">

            <div className="fertilizer-header">

                <h1>

                    Fertilizer Applications

                </h1>

            </div>

            <div className="fertilizer-toolbar">

                <SearchBar

                    value={search}

                    placeholder="Search..."

                    onChange={(event)=>{

                        setSearch(

                            event.target.value

                        );

                        setPage(1);

                    }}

                />

                <Button

                    onClick={()=>{

                        setSelectedApplication(null);

                        setShowForm(true);

                    }}

                >

                    + Add Application

                </Button>

            </div>

            <FertilizerList

                applications={applications}

                onEdit={(application)=>{

                    setSelectedApplication(

                        application

                    );

                    setShowForm(true);

                }}

                onDelete={handleDelete}

            />

            <Pagination

                page={page}

                pagination={pagination}

                onPrevious={()=>setPage(page-1)}

                onNext={()=>setPage(page+1)}

            />

            {

                showForm && (

                    <FertilizerForm

                        application={selectedApplication}

                        onClose={()=>{

                            setShowForm(false);

                        }}

                        onSuccess={()=>{

                            setShowForm(false);

                            loadApplications();

                        }}

                    />

                )

            }

        </div>

    );

};

export default FertilizerPage;