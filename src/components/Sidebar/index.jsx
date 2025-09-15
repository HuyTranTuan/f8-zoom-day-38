import { NavLink } from "react-router-dom";
import styles from "./Sidebar.module.scss";

export default function Sidebar() {
    const routes = [
        { id: "1", name: "Profile", path: "/profile" },
        { id: "2", name: "Modal Demo", path: "/modal-demo" },
        { id: "3", name: "Scroll Demo", path: "/scroll-demo" },
    ]
    return (
        <nav className={styles.container}>
            {routes.map((route) => {
                return (
                    <NavLink to={route.path} key={route.id}>
                        {({ isActive }) => (
                            <span className={isActive ? styles.active : ""}>{route.name}</span>
                        )}
                    </NavLink>
                )
            })}
        </nav>
    )
}