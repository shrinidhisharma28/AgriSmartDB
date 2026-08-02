import Button from "../../components/common/Button/Button";
import Table from "../../components/common/Table/Table";

const CropList = ({
    crops = [],
    onEdit = () => {},
    onDelete = () => {}
}) => {

    const columns = [

        {
            key: "crop_name",
            label: "Crop"
        },

        {
            key: "farm_name",
            label: "Farm"
        },

        {
            key: "season",
            label: "Season"
        },

        {
            key: "field_area",
            label: "Area"
        },

        {
            key: "status",
            label: "Status"
        },

        {
            key: "sowing_date",
            label: "Sowing Date"
        },

        {
            key: "expected_harvest_date",
            label: "Expected Harvest"
        }

    ];

    return (

        <Table

            columns={columns}

            data={crops}

            renderActions={(crop)=>(

                <>

                    <Button

                        variant="secondary"

                        onClick={()=>

                            onEdit(crop)

                        }

                    >

                        Edit

                    </Button>

                    <Button

                        variant="danger"

                        onClick={()=>

                            onDelete(crop)

                        }

                    >

                        Delete

                    </Button>

                </>

            )}

        />

    );

};

export default CropList;