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
            <div className={styles["img-container"]} onClick={() => setIsOpen(!isOpen)}>
                <img src={Img} alt="" />
            </div>
            <DropdownModal
                path="/notifications"
                isOpen={isOpen}
                className={styles.dropdown}
                content={
                    <>
                        <div className={styles.content}>
                            <div className={styles["img-content"]}>
                                <img src={Img} alt="" />
                            </div>
                            <div className={styles.info}>
                                <span className={styles.name}>
                                    Huy Trần Tuấn
                                </span>
                                <span className={styles.email}>
                                    @trantuanhuy1
                                </span>
                            </div>
                        </div>
                        {usermenu.map((usermenuItem) => {
                            return (
                                <DropdownItem
                                    img={Img}
                                    title={usermenuItem.title}
                                    key={usermenuItem.title}
                                    path={usermenuItem.path}
                                />
                            )
                        })}
                    </>
                }
            />
        </div>
    )
}