import clsx from "clsx";
import PropTypes from "prop-types";
import styles from "./GoToTop.module.scss";

export default function GoToTop({
    position,
    children,
    scrollToTop
}) {
    const handleScrollToTop = () => {
        scrollToTop()
    }
    const scrollBtnClassName = clsx(styles.scrollBtn, position >= 300 ? styles.active : "")
    return (
        <button className={clsx(scrollBtnClassName)} onClick={() => handleScrollToTop()}>{children}</button>
    )
}

GoToTop.prototype = {
    position: PropTypes.number.isRequired,
    children: PropTypes.node.isRequired,
    handleScrollToTop: PropTypes.func,
}