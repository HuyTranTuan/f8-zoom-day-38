import PropTypes from "prop-types";
import clsx from "clsx";
import { NavLink } from "react-router-dom";

import styles from "./DropdownModal.module.scss";

export default function DropdownModal({
    isOpen,
    content,
    path,
    className,
    ...passProps
}) {
    const classNames = clsx(styles.container, className, {
        [styles.active]: isOpen,
    })

    return (
        <div {...passProps} className={clsx(classNames)} >
            {content}
            {path ? <NavLink to={path} className={styles.more}>Xem thêm</NavLink> : ""}
        </div>
    )
}

DropdownModal.propTypes = {
    isOpen: PropTypes.bool.isRequired,
    content: PropTypes.any.isRequired,
    path: PropTypes.string,
}

