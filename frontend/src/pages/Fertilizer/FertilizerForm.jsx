import {

    useEffect,

    useState

} from "react";

import {

    createFertilizerApplication,

    updateFertilizerApplication

} from "../../services/fertilizer.service";

import {

    queryCrops

} from "../../services/crop.service";

import {

    getAllFertilizerMasters

} from "../../services/fertilizerMaster.service";

import Modal from "../../components/common/Modal/Modal";
import Input from "../../components/common/Input/Input";
import Button from "../../components/common/Button/Button";

const FertilizerForm = ({
    application,
    onClose,
    onSuccess
}) => {

    const [crops,setCrops]=useState([]);

    const [fertilizers,setFertilizers]=useState([]);

    const [formData,setFormData]=useState({

        crop_id:"",

        fertilizer_master_id:"",

        quantity:"",

        application_date:"",

        remarks:""

    });

    useEffect(()=>{

        loadDropdowns();

    },[]);

    useEffect(()=>{

        if(application){

            setFormData({

                crop_id:

                    application.crop_id||"",

                fertilizer_master_id:

                    application.fertilizer_master_id||"",

                quantity:

                    application.quantity||"",

                application_date:

                    application.application_date?.split("T")[0]||"",

                remarks:

                    application.remarks||""

            });

        }

    },[application]);

    const loadDropdowns=async()=>{

        try{

            const cropResponse=

                await queryCrops({

                    page:1,

                    limit:100

                });

            setCrops(

                cropResponse.data.records

            );

            const fertilizerResponse=

                await getAllFertilizerMasters();

            console.log(fertilizerResponse);

            setFertilizers(

                fertilizerResponse.data

            );

        }

        catch(error){

            console.error(error);

        }

    };

    const handleChange=(event)=>{

        setFormData({

            ...formData,

            [event.target.name]:

            event.target.value

        });

    };

    const handleSubmit=async(event)=>{

        event.preventDefault();

        try{

            if(application){

                await updateFertilizerApplication(

                    application.application_id,

                    formData

                );

                alert(

                    "Updated successfully."

                );

            }

            else{

                console.log(formData);

                await createFertilizerApplication(

                    formData

                );

                alert(

                    "Created successfully."

                );

            }

            onSuccess();

        }

        catch(error){

            console.error(error);

            alert(

                error.response?.data?.message||

                "Operation failed."

            );

        }

    };

    return(

        <Modal onClose={onClose}>

            <h2>

                {

                    application

                    ?

                    "Edit Fertilizer Application"

                    :

                    "Add Fertilizer Application"

                }

            </h2>

            <form

                onSubmit={handleSubmit}

                className="farm-form"

            >

                <label>

                    Crop

                </label>

                <select

                    name="crop_id"

                    value={formData.crop_id}

                    onChange={handleChange}

                    required

                >

                    <option value="">

                        Select Crop

                    </option>

                    {

                        (crops||[]).map(crop=>(

                            <option

                                key={crop.crop_id}

                                value={crop.crop_id}

                            >

                                {crop.crop_name}

                            </option>

                        ))

                    }

                </select>

                <label>

                    Fertilizer

                </label>

                <select

                    name="fertilizer_master_id"

                    value={formData.fertilizer_master_id}

                    onChange={handleChange}

                    required

                >

                    <option value="">

                        Select Fertilizer

                    </option>

                    {

                        (fertilizers||[]).map(fertilizer=>(

                            <option

                                key={

                                    fertilizer.fertilizer_master_id

                                }

                                value={

                                    fertilizer.fertilizer_master_id

                                }

                            >

                                {

                                    fertilizer.fertilizer_name

                                }

                            </option>

                        ))

                    }

                </select>

                <Input

                    label="Quantity"

                    type="number"

                    name="quantity"

                    value={formData.quantity}

                    onChange={handleChange}

                    required

                />

                <Input

                    label="Application Date"

                    type="date"

                    name="application_date"

                    value={formData.application_date}

                    onChange={handleChange}

                    required

                />

                <Input

                    label="Remarks"

                    name="remarks"

                    value={formData.remarks}

                    onChange={handleChange}

                />

                <div

                    style={{

                        display:"flex",

                        gap:"10px",

                        marginTop:"20px"

                    }}

                >

                    <Button type="submit">

                        Save

                    </Button>

                    <Button

                        variant="danger"

                        onClick={onClose}

                    >

                        Cancel

                    </Button>

                </div>

            </form>

        </Modal>

    );

};

export default FertilizerForm;