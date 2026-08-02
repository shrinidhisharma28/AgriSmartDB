const AnalysisCard = ({ analysis }) => {

    if (!analysis) {

        return null;

    }

    return (

        <div className="analysis-card">

            <h3>

                Crop Analysis

            </h3>

            <div className="analysis-grid">

                <div>

                    <span>

                        Irrigation Records

                    </span>

                    <strong>

                        {

                            analysis.irrigationRecords

                        }

                    </strong>

                </div>

                <div>

                    <span>

                        Fertilizer Applications

                    </span>

                    <strong>

                        {

                            analysis.fertilizerApplications

                        }

                    </strong>

                </div>

                <div>

                    <span>

                        Previous Harvests

                    </span>

                    <strong>

                        {

                            analysis.previousHarvests

                        }

                    </strong>

                </div>

                <div>

                    <span>

                        Average Yield

                    </span>

                    <strong>

                        {

                            analysis.averageHistoricalYield

                        }

                    </strong>

                </div>

            </div>

        </div>

    );

};

export default AnalysisCard;