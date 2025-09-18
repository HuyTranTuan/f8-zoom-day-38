import { useState } from "react";
import { NavLink } from "react-router-dom";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faMagnifyingGlass } from '@fortawesome/free-solid-svg-icons';

import { articleList, courseList, videoList } from "../Data";
import styles from "./SearchForm.module.scss";
import DropdownModal from "../../../../components/DropdownModal";
import DropdownItem from "../../../../components/DropdownItem";
import Img from "../../../../assets/images/f8-logo.png";

export default function SearchForm() {
    const [isOpen, setIsOpen] = useState(false);
    const [textInput, setTextInput] = useState("");
    const handleInputChange = (e) => {
        setTextInput(e.target.value);
    }

    return (
        <div className={styles.container}>
            <form>
                <div className={styles["form-group"]}>
                    <label htmlFor="header-search" className={styles.icon}>
                        <FontAwesomeIcon icon={faMagnifyingGlass} size="10px" />
                    </label>
                    <input
                        type="text"
                        id="header-search"
                        onChange={(e) => handleInputChange(e)}
                        onFocus={() => setIsOpen(true)}
                        onBlur={() => setIsOpen(false)}
                        className={styles.input}
                        value={textInput}
                    />
                </div>
            </form>
            <DropdownModal
                className={styles.dropdown}
                isOpen={isOpen}
                content={
                    <>
                        <div className={styles["search-result"]}>
                            <FontAwesomeIcon icon={faMagnifyingGlass} size="10px" />
                            <span>Kết quả cho 'html'</span>
                        </div>
                        <div className={styles.list}>
                            <div className={styles.title}>
                                <span>KHÓA HỌC</span>
                                <NavLink to="/courses" className={styles.more}>Xem thêm</NavLink>
                            </div>
                            {courseList.map((course) => {
                                return (
                                    <DropdownItem
                                        className={styles["list-item"]}
                                        img={Img}
                                        title={course.title}
                                        description={course.description}
                                        path={course.path}
                                        key={course.title}
                                    />
                                )
                            })}
                        </div>
                        <div className={styles.list}>
                            <div className={styles.title}>
                                <span>BÀI VIẾT</span>
                                <NavLink to="/articles" className={styles.more}>Xem thêm</NavLink>
                            </div>
                            {articleList.map((article) => {
                                return (
                                    <DropdownItem
                                        className={styles["list-item"]}
                                        img={Img}
                                        title={article.title}
                                        description={article.description}
                                        path={article.path}
                                        key={article.title}
                                    />
                                )
                            })}
                        </div>
                        <div className={styles.list}>
                            <div className={styles.title}>
                                <span>VIDEO</span>
                                <NavLink to="/videos" className={styles.more}>Xem thêm</NavLink>
                            </div>
                            {videoList.map((video) => {
                                return (
                                    <DropdownItem
                                        className={styles["list-item"]}
                                        img={Img}
                                        title={video.title}
                                        description={video.description}
                                        path={video.path}
                                        key={video.title}
                                    />
                                )
                            })}
                        </div>
                    </>
                } />
        </div>
    )
}