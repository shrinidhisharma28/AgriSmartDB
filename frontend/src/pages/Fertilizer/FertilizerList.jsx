import Table from "../../components/common/Table/Table";

import Button from "../../components/common/Button/Button";

const FertilizerList = ({
    applications = [],
    onEdit,
    onDelete
}) => {

    const columns = [

        {
            key: "crop_name",
            label: "Crop"
        },

        {
            key: "fertilizer_name",
            label: "Fertilizer"
        },

        {
            key: "quantity",
            label: "Quantity"
        },

        {
            key: "application_date",
            label: "Application Date"
        },

        {
            key: "remarks",
            label: "Remarks"
        }

    ];

    return (

        <Table

            columns={columns}

            data={applications}

            renderActions={(row)=>(

                <>

                    <Button

                        variant="secondary"

                        onClick={()=>onEdit(row)}

                    >

                        Edit

                    </Button>

                    <Button

                        variant="danger"

                        onClick={()=>onDelete(row)}

                    >

                        Delete

                    </Button>

                </>

            )}

        />

    );

};

export default FertilizerList;