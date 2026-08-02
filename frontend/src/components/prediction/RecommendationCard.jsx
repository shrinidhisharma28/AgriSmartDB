const RecommendationCard = ({

    recommendations

}) => {

    if (

        !recommendations ||

        recommendations.length === 0

    ) {

        return null;

    }

    return (

        <div className="recommendation-card">

            <h3>

                AI Recommendations

            </h3>

            <ul>

                {

                    recommendations.map(

                        (

                            recommendation,

                            index

                        ) => (

                            <li

                                key={index}

                            >

                                {recommendation}

                            </li>

                        )

                    )

                }

            </ul>

        </div>

    );

};

export default RecommendationCard;