import { Outlet } from "react-router-dom";
import Header from "./components/Header";
import styles from "./DefaultLayout.module.scss";
import Sidebar from "../../components/Sidebar";

export default function DefaultLayout() {
    return (
        <div className={styles.container}>

            <div className={styles.header}>
                <Header />
            </div>
            <div className={styles.navigator}>
                <Sidebar />
            </div>
            <article className={styles.content}>
                <Outlet />
            </article>
        </div>
    )
}