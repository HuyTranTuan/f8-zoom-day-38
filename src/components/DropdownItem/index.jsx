import PropTypes from "prop-types";
import { NavLink } from "react-router-dom";
import clsx from "clsx";

import styles from "./DropdownItem.module.scss";

export default function DropdownItem({
    img,
    title,
    description,
    path,
    className,
    ...passProps
}) {

    const classNames = clsx(styles.container, className)

    return (
        <div {...passProps} className={clsx(classNames)}>
            <NavLink to={path} className={styles.more}>
                <div className={styles["img-container"]}>
                    <img src={img} alt="" />
                </div>
                <div className={styles.content}>
                    <h2 className={styles.title}>{title}</h2>
                    <span className={styles.description}>{description}</span>
                </div>
            </NavLink>
        </div>
    )
}

DropdownItem.propTypes = {
    img: PropTypes.string.isRequired,
    title: PropTypes.string.isRequired,
    description: PropTypes.string,
    path: PropTypes.string.isRequired
}

