import { useEffect, useState } from "react";

import { queryCrops } from "../../services/crop.service";
import { predictYield } from "../../services/smartPrediction.service";

import Button from "../../components/common/Button/Button";

import "./YieldPrediction.css";
import PredictionCard from "../../components/prediction/PredictionCard";
import AnalysisCard from "../../components/prediction/AnalysisCard";
import RecommendationCard from "../../components/prediction/RecommendationCard";

const YieldPredictionPage = () => {

    const [crops, setCrops] = useState([]);

    const [selectedCrop, setSelectedCrop] = useState("");

    const [prediction, setPrediction] = useState(null);

    const [loading, setLoading] = useState(false);

    useEffect(() => {

        loadCrops();

    }, []);

    const loadCrops = async () => {

        try {

            const response = await queryCrops({

                page: 1,

                limit: 100

            });

            setCrops(

                response.data.records || []

            );

        }

        catch (error) {

            console.error(error);

        }

    };

    const handlePredict = async () => {

        if (!selectedCrop) {

            alert("Please select a crop.");

            return;

        }

        try {

            setLoading(true);

            const response = await predictYield(

                selectedCrop

            );

            setPrediction(

                response.data

            );

        }

        catch (error) {

            console.error(error);

            alert(

                error.response?.data?.message ||

                "Prediction failed."

            );

        }

        finally {

            setLoading(false);

        }

    };

    return (

        <div className="yieldPrediction-page">

            <div className="yieldPrediction-header">

                <h2>

                    Smart Yield Prediction

                </h2>

            </div>

            <div className="prediction-panel">

                <label>

                    Select Crop

                </label>

                <select

                    value={selectedCrop}

                    onChange={(event)=>

                        setSelectedCrop(

                            event.target.value

                        )

                    }

                >

                    <option value="">

                        Select Crop

                    </option>

                    {

                        crops.map((crop)=>(

                            <option

                                key={crop.crop_id}

                                value={crop.crop_id}

                            >

                                {crop.crop_name}

                            </option>

                        ))

                    }

                </select>

                <Button

                    onClick={handlePredict}

                    disabled={loading}

                >

                    {

                        loading

                        ?

                        "Predicting..."

                        :

                        "Predict Yield"

                    }

                </Button>

            </div>

            {

                prediction && (

                    <div className="prediction-result">

                        <h3>

                            Prediction Result

                        </h3>

                    <PredictionCard

                        prediction={

                            prediction.prediction

                        }

                    />

                    <AnalysisCard

                        analysis={

                            prediction.analysis

                        }

                    />

                    <RecommendationCard

                        recommendations={

                            prediction.recommendations

                        }

                    />

                    </div>

                )

            }

        </div>

    );

};

export default YieldPredictionPage;