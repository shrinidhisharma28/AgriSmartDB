import Table from "../../components/common/Table/Table";

import Button from "../../components/common/Button/Button";

const IrrigationList = ({
    irrigations = [],
    onEdit,
    onDelete
}) => {

    const columns = [

        {

            key: "farm_name",

            label: "Farm"

        },

        {

            key: "crop_name",

            label: "Crop"

        },

        {

            key: "irrigation_date",

            label: "Date"

        },

        {

            key: "method",

            label: "Method"

        },

        {

            key: "water_quantity",

            label: "Water (L)"

        },

        {

            key: "duration_minutes",

            label: "Duration"

        }

    ];

    return (

        <Table

            columns={columns}

            data={irrigations}

            renderActions={(row) => (

                <>

                    <Button

                        variant="secondary"

                        onClick={() => onEdit(row)}

                    >

                        Edit

                    </Button>

                    <Button

                        variant="danger"

                        onClick={() => onDelete(row)}

                    >

                        Delete

                    </Button>

                </>

            )}

        />

    );

};

export default IrrigationList;