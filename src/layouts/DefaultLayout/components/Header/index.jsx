import AppLogo from "../AppLogo";
import MyCourses from "../MyCourses";
import Notification from "../Notification";
import SearchForm from "../SearchForm";
import UserMenu from "../UserMenu";
import styles from "./Header.module.scss";

export default function Header() {
    return (
        <header className={styles.container}>
            <div className={styles.logo}>
                <AppLogo />
            </div>
            <div className={styles.searchform}>
                <SearchForm />
            </div>
            <div className={styles.functions}>
                <MyCourses />
                <Notification />
                <UserMenu />
            </div>
        </header>
    )
}