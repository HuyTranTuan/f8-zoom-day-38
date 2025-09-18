import PropTypes from "prop-types";

const withLoading = (WrappedComponent) => {
    return function withLoading({ props, isLoading = true }) {
        if (isLoading) return <div>Loading...</div>
        return (
            <WrappedComponent
                {...props}
            />
        );
    };
};

withLoading.proptypes = {
    WrappedComponent: PropTypes.node.isRequired,
    isLoading: PropTypes.bool
}

export default withLoading;