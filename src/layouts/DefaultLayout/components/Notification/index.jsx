import { useState, useEffect, useRef } from "react";
import DropdownItem from "../../../../components/DropdownItem";
import DropdownModal from "../../../../components/DropdownModal";
import { notifications } from "../Data";
import styles from "./Notification.module.scss";
import Img from "../../../../assets/images/f8-logo.png";

const useOutsideClick = (callback) => {
    const ref = useRef(null);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (ref.current && !ref.current.contains(event.target)) {
                callback();
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [callback]);

    return ref;
};

export default function Notification() {
    const [isOpen, setIsOpen] = useState(false)
    const notificationLength = notifications.length;
    const ref = useOutsideClick(() => {
        setIsOpen(false);
    })

    return (
        <div className={styles.container} ref={ref}>
            <h2 className={styles.title}
                onClick={() => setIsOpen(!isOpen)}
            >
                🔔
                <span className={styles.badge}>{notificationLength}</span>
            </h2>
            <DropdownModal
                className={styles.dropdown}
                path="/notifications"
                isOpen={isOpen}
                content={
                    notifications.map((notification) => {
                        return (
                            <DropdownItem
                                img={Img}
                                title={notification.title}
                                key={notification.title}
                                path={notification.path}
                            />
                        )
                    })
                }
            />
        </div>
    )
}