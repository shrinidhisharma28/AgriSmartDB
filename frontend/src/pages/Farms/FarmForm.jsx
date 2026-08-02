import { useEffect, useState } from "react";

import {
    createFarm,
    updateFarm
} from "../../services/farm.service";

const FarmForm = ({
    farm,
    onClose,
    onSuccess
}) => {
    console.log("Farm received:", farm);
    const [formData, setFormData] = useState({

        farm_name: "",

        owner_name: "",

        contact_number: "",

        email: "",

        location: "",

        total_area: "",

        soil_type: "LOAM"

    });

    useEffect(() => {

        if (farm) {

            setFormData({

                farm_name: farm.farm_name || "",

                owner_name: farm.owner_name || "",

                contact_number: farm.contact_number || "",

                email: farm.email || "",

                location: farm.location || "",

                total_area: farm.total_area || "",

                soil_type: farm.soil_type || "LOAM"

            });

        }

    }, [farm]);

    const handleChange = (event) => {

        setFormData({

            ...formData,

            [event.target.name]: event.target.value

        });

    };

    const handleSubmit = async (event) => {

        event.preventDefault();

        try {

            const payload = Object.fromEntries(

                Object.entries(formData).filter(

                    ([, value]) => value !== ""

                )

            );

            if (farm) {

                await updateFarm(

                    farm.farm_id,

                    payload

                );

                alert("Farm updated successfully.");

            }

            else {

                await createFarm(payload);

                alert("Farm created successfully.");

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

        <div className="farm-form">

            <h2>

                {

                    farm

                        ? "Edit Farm"

                        : "Add Farm"

                }

            </h2>

            <form onSubmit={handleSubmit}>

                <input
                    name="farm_name"
                    placeholder="Farm Name"
                    value={formData.farm_name}
                    onChange={handleChange}
                    required
                />

                <input
                    name="owner_name"
                    placeholder="Owner Name"
                    value={formData.owner_name}
                    onChange={handleChange}
                    required
                />

                <input
                    name="contact_number"
                    placeholder="Contact Number"
                    value={formData.contact_number}
                    onChange={handleChange}
                />

                <input
                    name="email"
                    placeholder="Email"
                    value={formData.email}
                    onChange={handleChange}
                />

                <input
                    name="location"
                    placeholder="Location"
                    value={formData.location}
                    onChange={handleChange}
                />

                <input
                    type="number"
                    name="total_area"
                    placeholder="Total Area"
                    value={formData.total_area}
                    onChange={handleChange}
                    required
                />

                <select
                    name="soil_type"
                    value={formData.soil_type}
                    onChange={handleChange}
                >

                    <option value="LOAM">LOAM</option>

                    <option value="CLAY">CLAY</option>

                    <option value="SANDY">SANDY</option>

                    <option value="SILT">SILT</option>

                    <option value="PEAT">PEAT</option>

                    <option value="CHALK">CHALK</option>

                </select>

                <div
                    style={{
                        marginTop: "20px"
                    }}
                >

                    <button
                        type="submit"
                    >

                        Save

                    </button>

                    <button
                        type="button"
                        onClick={onClose}
                        style={{
                            marginLeft: "10px"
                        }}
                    >

                        Cancel

                    </button>

                </div>

            </form>

        </div>

    );

};

export default FarmForm;