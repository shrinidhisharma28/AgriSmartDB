const PredictionCard = ({ prediction }) => {

    if (!prediction) {

        return null;

    }

    return (

        <div className="prediction-card">

            <h3>

                Prediction Summary

            </h3>

            <div className="prediction-grid">

                <div className="prediction-item">

                    <span>

                        Predicted Yield

                    </span>

                    <strong>

                        {

                            prediction.predictedYield

                        }

                        {" "}Quintals

                    </strong>

                </div>

                <div className="prediction-item">

                    <span>

                        Confidence

                    </span>

                    <strong>

                        {

                            prediction.confidence

                        }

                        %

                    </strong>

                </div>

                <div className="prediction-item">

                    <span>

                        Expected Revenue

                    </span>

                    <strong>

                        ₹

                        {

                            Number(

                                prediction.expectedRevenue

                            ).toLocaleString()

                        }

                    </strong>

                </div>

            </div>

        </div>

    );

};

export default PredictionCard;