import {

    useEffect,

    useState

} from "react";

import {

    createHarvest,

    updateHarvest

} from "../../services/harvest.service";

import {

    queryCrops

} from "../../services/crop.service";

import Modal from "../../components/common/Modal/Modal";
import Input from "../../components/common/Input/Input";
import Button from "../../components/common/Button/Button";

const HarvestForm = ({
    harvest,
    onClose,
    onSuccess
}) => {

    const [crops, setCrops] = useState([]);

    const [formData, setFormData] = useState({

        crop_id: "",

        harvest_date: "",

        yield_quantity: "",

        market_price: "",

        remarks: ""

    });

    useEffect(() => {

        loadCrops();

    }, []);

    useEffect(() => {

        if (harvest) {

            setFormData({

                crop_id:

                    harvest.crop_id || "",

                harvest_date:

                    harvest.harvest_date?.split("T")[0] || "",

                yield_quantity:

                    harvest.yield_quantity || "",

                market_price:

                    harvest.market_price || "",

                remarks:

                    harvest.remarks || ""

            });

        }

    }, [harvest]);

    const loadCrops = async () => {

        try {

            const response = await queryCrops({

                page: 1,

                limit: 100

            });

            setCrops(

                response.data.records

            );

        }

        catch (error) {

            console.error(error);

        }

    };

    const handleChange = (event) => {

        setFormData({

            ...formData,

            [event.target.name]:

                event.target.value

        });

    };

    const handleSubmit = async (event) => {

        event.preventDefault();

        try {

            if (harvest) {

                await updateHarvest(

                    harvest.harvest_id,

                    formData

                );

                alert(

                    "Harvest updated."

                );

            }

            else {

                await createHarvest(

                    formData

                );

                alert(

                    "Harvest created."

                );

            }

            onSuccess();

        }

        catch (error) {

            console.error(error);

            alert(

                error.response?.data?.message ||

                "Operation failed."

            );

        }

    };

    return (

        <Modal onClose={onClose}>

            <h2>

                {

                    harvest

                        ?

                        "Edit Harvest"

                        :

                        "Add Harvest"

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

                        (crops || []).map(

                            crop => (

                                <option

                                    key={crop.crop_id}

                                    value={crop.crop_id}

                                >

                                    {crop.crop_name}

                                </option>

                            )

                        )

                    }

                </select>

                <Input

                    label="Harvest Date"

                    type="date"

                    name="harvest_date"

                    value={formData.harvest_date}

                    onChange={handleChange}

                />

                <Input

                    label="Yield Quantity"

                    type="number"

                    name="yield_quantity"

                    value={formData.yield_quantity}

                    onChange={handleChange}

                />

                <Input

                    label="Market Price"

                    type="number"

                    name="market_price"

                    value={formData.market_price}

                    onChange={handleChange}

                />

                <Input

                    label="Remarks"

                    name="remarks"

                    value={formData.remarks}

                    onChange={handleChange}

                />

                <div

                    style={{

                        display: "flex",

                        gap: "10px",

                        marginTop: "20px"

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

export default HarvestForm;