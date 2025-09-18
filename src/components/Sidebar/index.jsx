import { NavLink } from "react-router-dom";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faNewspaper, faIdBadge, faScroll, faJetFighterUp, faArrowsToEye, faEarthAmericas, faDatabase, faLink } from "@fortawesome/free-solid-svg-icons";
import styles from "./Sidebar.module.scss";

export default function Sidebar() {
    const routes = [
        { id: "1", name: "Profile", path: "/profile", icon: faNewspaper },
        { id: "2", name: "Modal Demo", path: "/modal-demo", icon: faIdBadge },
        { id: "3", name: "Scroll Demo", path: "/scroll-demo", icon: faScroll },
        { id: "4", name: "Performance Demo", path: "/performance-demo", icon: faJetFighterUp },
        { id: "5", name: "Focus Demo", path: "/focus-demo", icon: faArrowsToEye },
        { id: "6", name: "HOC Demo", path: "/hoc-demo", icon: faEarthAmericas },
        { id: "7", name: "Render Props", path: "/render-props-demo", icon: faDatabase },
        { id: "8", name: "Custom Hooks", path: "/custom-hooks-demo", icon: faLink },
    ]
    return (
        <nav className={styles.container}>
            {routes.map((route) => {
                return (
                    <NavLink to={route.path} key={route.id}>
                        {({ isActive }) => (
                            <>
                                <FontAwesomeIcon icon={route.icon} />
                                <span className={isActive ? styles.active : ""}>{route.name}</span>
                            </>
                        )}
                    </NavLink>
                )
            })}
        </nav>
    )
}