import PropTypes from "prop-types";
import styles from "./withLoading.module.scss";

const withLoading = (Component) => {
    const WrappedComponent = Component
    return function withLoading({ props, isLoading = true }) {
        if (isLoading) return (
            <div className={styles.container}>
                <div className={styles.loader}></div>
            </div>
        )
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