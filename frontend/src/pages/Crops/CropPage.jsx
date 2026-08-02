import { useEffect, useState } from "react";

import {

    queryCrops,

    deleteCrop

} from "../../services/crop.service";

import CropList from "./CropList";

import CropForm from "./CropForm";

import SearchBar from "../../components/common/SearchBar/SearchBar";

import Pagination from "../../components/common/Pagination/Pagination";

import Button from "../../components/common/Button/Button";

import "./Crop.css";

const CropPage = () => {

    const [crops,setCrops]=useState([]);

    const [loading,setLoading]=useState(true);

    const [error,setError]=useState("");

    const [search,setSearch]=useState("");

    const [page,setPage]=useState(1);

    const [pagination,setPagination]=useState(null);

    const [showForm,setShowForm]=useState(false);

    const [selectedCrop,setSelectedCrop]=useState(null);

    useEffect(()=>{

        loadCrops();

    },[page,search]);

    const loadCrops=async()=>{

        try{

            setLoading(true);

            const response=await queryCrops({

                page,

                limit:10,

                search

            });

            console.log(response);
            setCrops(response.data.records);

            setPagination(response.data.pagination);

        }

        catch(error){

            console.error(error);

            setError(

                error.response?.data?.message||

                "Unable to fetch crops."

            );

        }

        finally{

            setLoading(false);

        }

    };

    const handleDelete=async(crop)=>{

        if(

            !window.confirm(

                `Delete ${crop.crop_name}?`

            )

        ){

            return;

        }

        try{

            await deleteCrop(

                crop.crop_id

            );

            alert(

                "Crop deleted successfully."

            );

            loadCrops();

        }

        catch(error){

            console.error(error);

            alert(

                error.response?.data?.message||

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

        <div className="crop-page">

            <div className="crop-header">

                <h1>

                    Crop Management

                </h1>

            </div>

            <div className="crop-toolbar">

                <SearchBar

                    value={search}

                    placeholder="Search crops..."

                    onChange={(event)=>{

                        setSearch(

                            event.target.value

                        );

                        setPage(1);

                    }}

                />

                <Button

                    onClick={()=>{

                        setSelectedCrop(null);

                        setShowForm(true);

                    }}

                >

                    + Add Crop

                </Button>

            </div>

            <CropList

                crops={crops}

                onEdit={(crop)=>{

                    setSelectedCrop(crop);

                    setShowForm(true);

                }}

                onDelete={handleDelete}

            />

            <Pagination

                page={page}

                pagination={pagination}

                onPrevious={()=>

                    setPage(page-1)

                }

                onNext={()=>

                    setPage(page+1)

                }

            />

            {

                showForm&&(

                    <CropForm

                        crop={selectedCrop}

                        onClose={()=>{

                            setShowForm(false);

                        }}

                        onSuccess={()=>{

                            setShowForm(false);

                            loadCrops();

                        }}

                    />

                )

            }

        </div>

    );

};

export default CropPage;