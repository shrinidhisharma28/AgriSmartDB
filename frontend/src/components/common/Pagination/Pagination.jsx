import Button from "../Button/Button";

import "./Pagination.css";

const Pagination = ({
    page,
    pagination,
    onPrevious,
    onNext
}) => {

    if (!pagination) {

        return null;

    }

    return (

        <div className="pagination">

            <Button
                onClick={onPrevious}
                disabled={page === 1}
            >

                Previous

            </Button>

            <span>

                Page {pagination.page} of {pagination.totalPages}

            </span>

            <Button
                onClick={onNext}
                disabled={page === pagination.totalPages}
            >

                Next

            </Button>

        </div>

    );

};

export default Pagination;