import { useState, useEffect, useRef } from "react";
import styles from "./UserMenu.module.scss";
import { usermenu, userInfo } from "../Data";
import DropdownModal from "../../../../components/DropdownModal";
import DropdownItem from "../../../../components/DropdownItem";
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

export default function UserMenu() {
    const [isOpen, setIsOpen] = useState(false);
    const ref = useOutsideClick(() => {
        setIsOpen(false)
    })

    return (
        <div className={styles.container} ref={ref}>
            <div className={styles.content} onClick={() => setIsOpen(!isOpen)}>
                <div className={styles["img-container"]}>
                    <img src={Img} alt="" />
                </div>
                <span className={styles.title}>
                    {userInfo.name}
                </span>
            </div>
            <DropdownModal
                path="/notifications"
                isOpen={isOpen}
                className={styles.dropdown}
                content={
                    usermenu.map((usermenuItem) => {
                        return (
                            <DropdownItem
                                img={Img}
                                title={usermenuItem.title}
                                key={usermenuItem.title}
                                path={usermenuItem.path}
                            />
                        )
                    })
                }
            />
        </div>
    )
}