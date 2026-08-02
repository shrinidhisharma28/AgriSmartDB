import { useEffect, useState } from "react";

import {
    createIrrigation,
    updateIrrigation
} from "../../services/irrigation.service";

import {
    queryCrops
} from "../../services/crop.service";

import Modal from "../../components/common/Modal/Modal";
import Input from "../../components/common/Input/Input";
import Button from "../../components/common/Button/Button";

const IrrigationForm = ({
    irrigation,
    onClose,
    onSuccess
}) => {

    const [crops, setCrops] = useState([]);

    const [formData, setFormData] = useState({

        crop_id: "",

        irrigation_date: "",

        irrigation_method: "",

        water_quantity: "",

        remarks: ""

    });

    useEffect(() => {

        loadCrops();

    }, []);

    useEffect(() => {

        if (irrigation) {

            setFormData({

                crop_id: irrigation.crop_id || "",

                irrigation_date: irrigation.irrigation_date?.split("T")[0] || "",

                irrigation_method: irrigation.irrigation_method || "",

                water_quantity: irrigation.water_quantity || "",

                remarks: irrigation.remarks || ""

            });

        }

    }, [irrigation]);

    const loadCrops = async () => {

        try {

            const response = await queryCrops({

                page: 1,
                limit: 100

            });

            console.log("Crop Response:", response);
            console.log("Response Data:", response.data);

            setCrops(response.data.records);

        }

        catch (error) {

            console.error(error);

        }

    };

    const handleChange = (event) => {

        setFormData({

            ...formData,

            [event.target.name]: event.target.value

        });

    };

    const handleSubmit = async (event) => {

        event.preventDefault();

        try {

            if (irrigation) {

                await updateIrrigation(

                    irrigation.irrigation_id,

                    formData

                );

                alert("Irrigation updated successfully.");

            }

            else {

                await createIrrigation(formData);

                alert("Irrigation created successfully.");

            }

            onSuccess();

        }

        catch (error) {

            console.error(error);

            alert(

                error.response?.data?.message ||

                "Unable to save irrigation."

            );

        }

    };

    return (

        <Modal onClose={onClose}>

            <h2>

                {

                    irrigation

                        ? "Edit Irrigation"

                        : "Add Irrigation"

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

                        (crops || []).map((crop) => (
                            
                            <option

                                key={crop.crop_id}

                                value={crop.crop_id}

                            >

                                {crop.crop_name}

                            </option>

                        ))

                    }

                </select>

                <Input

                    label="Irrigation Date"

                    type="date"

                    name="irrigation_date"

                    value={formData.irrigation_date}

                    onChange={handleChange}

                    required

                />

                <Input

                    label="Irrigation Method"

                    name="irrigation_method"

                    value={formData.irrigation_method}

                    onChange={handleChange}

                />

                <Input

                    label="Water Quantity (Litres)"

                    type="number"

                    name="water_quantity"

                    value={formData.water_quantity}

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

export default IrrigationForm;