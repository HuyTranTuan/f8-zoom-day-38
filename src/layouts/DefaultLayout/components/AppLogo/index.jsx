import { NavLink } from "react-router-dom";
import styles from "./AppLogo.module.scss";
import Img from "../../../../assets/images/f8-logo.png";

export default function AppLogo() {
    return (
        <div className={styles.container}>
            <NavLink to="/" >
                <div className={styles["img-container"]}>
                    <img src={Img} alt="" srcSet="" className={styles.img} />
                </div>
                <span className={styles.text}>Học Lập Trình Để Đi Làm</span>
            </NavLink>
        </div>
    )
}