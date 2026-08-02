import "./Farm.css";

const FarmList = ({
    farms = [],
    onEdit = () => {},
    onDelete = () => {}
}) => {

    if (!Array.isArray(farms) || farms.length === 0) {

        return (

            <div className="empty-state">

                <h3>No farms found.</h3>

            </div>

        );

    }

    return (

        <table className="farm-table">

            <thead>

                <tr>

                    <th>Farm Name</th>

                    <th>Owner</th>

                    <th>Area (Acres)</th>

                    <th>Soil Type</th>

                    <th>Location</th>

                    <th>Actions</th>

                </tr>

            </thead>

            <tbody>

                {

                    farms.map((farm) => (

                        <tr key={farm.farm_id}>

                            <td>{farm.farm_name}</td>

                            <td>{farm.owner_name}</td>

                            <td>{farm.total_area}</td>

                            <td>{farm.soil_type}</td>

                            <td>{farm.location}</td>

                            <td>

                                <button
                                    className="edit-btn"
                                    onClick={() => onEdit(farm)}
                                >
                                    Edit
                                </button>

                                <button
                                    className="delete-btn"
                                    onClick={() => onDelete(farm)}
                                >
                                    Delete
                                </button>

                            </td>

                        </tr>

                    ))

                }

            </tbody>

        </table>

    );

};

export default FarmList;