import {

    useEffect,

    useState

} from "react";

import {

    createCrop,

    updateCrop

} from "../../services/crop.service";

import Button from "../../components/common/Button/Button";

import Input from "../../components/common/Input/Input";

import Modal from "../../components/common/Modal/Modal";

import {getAllFarms} from "../../services/farm.service";
import {
    getAllCropMasters
} from "../../services/cropMaster.service";

const CropForm = ({
    crop,
    onClose,
    onSuccess
}) => {

    const [farms,setFarms]=useState([]);

    const [cropMasters, setCropMasters] = useState([]);

    const [formData,setFormData]=useState({

        farm_id:"",

        crop_master_id:"",

        season:"",

        field_area:"",

        sowing_date:"",

        expected_harvest_date:"",

        status:"GROWING",

        notes:""

    });

    useEffect(() => {

        loadFarms();

        loadCropMasters();

    }, []);

    useEffect(()=>{

        if(crop){

            setFormData({

                farm_id:crop.farm_id||"",

                crop_master_id:crop.crop_master_id||"",

                season:crop.season||"",

                field_area:crop.field_area||"",

                sowing_date:crop.sowing_date||"",

                expected_harvest_date:crop.expected_harvest_date||"",

                status:crop.status||"GROWING",

                notes:crop.notes||""

            });

        }

    },[crop]);

    const loadFarms=async()=>{

        
        try{

            const response=

                await getAllFarms();

                console.log(response);
                console.log(response.data);
                console.log(response.data.farms);


            setFarms(

                response.data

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

            if(crop){

                await updateCrop(

                    crop.crop_id,

                    formData

                );

                alert(

                    "Crop updated."

                );

            }

            else{

                await createCrop(

                    formData

                );

                alert(

                    "Crop created."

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

    const loadCropMasters = async () => {

        try {

            const response = await getAllCropMasters();

            setCropMasters(response.data);

        }

        catch (error) {

            console.error(error);

        }

    };

    return(

        <Modal

            onClose={onClose}

        >

            <h2>

                {

                    crop

                    ?

                    "Edit Crop"

                    :

                    "Add Crop"

                }

            </h2>

            <form

                onSubmit={handleSubmit}

                className="farm-form"

            >

                <label>

                    Farm

                </label>

                <select

                    name="farm_id"

                    value={formData.farm_id}

                    onChange={handleChange}

                    required

                >

                    <option value="">

                        Select Farm

                    </option>

                    {

                        farms.map(farm=>(

                            <option

                                key={farm.farm_id}

                                value={farm.farm_id}

                            >

                                {farm.farm_name}

                            </option>

                        ))

                    }

                </select>

                <label>

                    Crop

                </label>

                <select

                    name="crop_master_id"

                    value={formData.crop_master_id}

                    onChange={handleChange}

                    required

                >

                    <option value="">

                        Select Crop

                    </option>

                    {

                        cropMasters.map((cropMaster) => (

                            <option

                                key={cropMaster.crop_master_id}

                                value={cropMaster.crop_master_id}

                            >

                                {cropMaster.crop_name}

                                {

                                    cropMaster.crop_variety

                                        ? ` (${cropMaster.crop_variety})`

                                        : ""

                                }

                            </option>

                        ))

                    }

                </select>

                <Input

                    label="Season"

                    name="season"

                    value={formData.season}

                    onChange={handleChange}

                    required

                />

                <Input

                    label="Field Area"

                    type="number"

                    name="field_area"

                    value={formData.field_area}

                    onChange={handleChange}

                    required

                />

                <Input

                    label="Sowing Date"

                    type="date"

                    name="sowing_date"

                    value={formData.sowing_date}

                    onChange={handleChange}

                    required

                />

                <Input

                    label="Expected Harvest"

                    type="date"

                    name="expected_harvest_date"

                    value={formData.expected_harvest_date}

                    onChange={handleChange}

                    required

                />

                <label>

                    Status

                </label>

                <select

                    name="status"

                    value={formData.status}

                    onChange={handleChange}

                >

                    <option>

                        GROWING

                    </option>

                    <option>

                        HARVESTED

                    </option>

                    <option>

                        FAILED

                    </option>

                </select>

                <Input

                    label="Notes"

                    name="notes"

                    value={formData.notes}

                    onChange={handleChange}

                />

                <div

                    style={{

                        display:"flex",

                        gap:"10px",

                        marginTop:"20px"

                    }}

                >

                    <Button

                        type="submit"

                    >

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

export default CropForm;