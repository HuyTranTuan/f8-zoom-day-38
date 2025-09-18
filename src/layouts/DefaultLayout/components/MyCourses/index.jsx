import { useState, useRef, useEffect } from "react";
import { NavLink } from "react-router-dom";

import styles from "./MyCourses.module.scss";
import DropdownItem from "../../../../components/DropdownItem";
import DropdownModal from "../../../../components/DropdownModal";
import { myCourseList } from "../Data";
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

export default function MyCourses() {
    const [isOpen, setIsOpen] = useState(false);
    const ref = useOutsideClick(() => {
        setIsOpen(false);
    })

    return (
        <div className={styles.container} ref={ref}>
            <h2 className={styles.title} onClick={() => setIsOpen(!isOpen)}>Khóa học của tôi</h2>
            <DropdownModal
                isOpen={isOpen}
                className={styles.dropdown}
                content={
                    <>
                        <div className={styles.subtitle}>
                            <span>Khóa học của tôi</span>
                            <NavLink to="/my-courses" className={styles.more}>Xem thêm</NavLink>
                        </div>
                        {myCourseList.map((course) => {
                            return (
                                <DropdownItem
                                    img={Img}
                                    title={course.title}
                                    description={course.description}
                                    path={course.path}
                                    key={course.title}
                                />
                            )
                        })}
                    </>
                }
            />
        </div>
    )
}