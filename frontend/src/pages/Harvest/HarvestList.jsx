import Table from "../../components/common/Table/Table";

import Button from "../../components/common/Button/Button";

const HarvestList = ({
    harvests = [],
    onEdit,
    onDelete
}) => {

    const columns = [

        {
            key:"crop_name",
            label:"Crop"
        },

        {
            key:"harvest_date",
            label:"Harvest Date"
        },

        {
            key:"yield_quantity",
            label:"Yield"
        },

        {
            key:"market_price",
            label:"Market Price"
        },

        {
            key:"remarks",
            label:"Remarks"
        }

    ];

    return(

        <Table

            columns={columns}

            data={harvests}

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

export default HarvestList;