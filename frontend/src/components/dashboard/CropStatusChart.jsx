import {
    ResponsiveContainer,
    PieChart,
    Pie,
    Cell,
    Tooltip,
    Legend
} from "recharts";

const COLORS = [
    "#2E7D32",
    "#FFC107",
    "#EF4444",
    "#3B82F6",
    "#8B5CF6"
];

const CropStatusChart = ({ data }) => {

    return (

        <ResponsiveContainer
            width="100%"
            height={350}
        >

            <PieChart>

                <Pie

                    data={data}

                    dataKey="count"

                    nameKey="status"

                    outerRadius={120}

                    label

                >

                    {

                        data.map((entry, index) => (

                            <Cell

                                key={index}

                                fill={
                                    COLORS[
                                        index % COLORS.length
                                    ]
                                }

                            />

                        ))

                    }

                </Pie>

                <Tooltip />

                <Legend />

            </PieChart>

        </ResponsiveContainer>

    );

};

export default CropStatusChart;