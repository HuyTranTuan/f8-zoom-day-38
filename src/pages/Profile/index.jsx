import styles from "./Profile.module.scss";
import Img from "../../assets/images/userplaceholder.jpg";
import { useState } from "react";

export default function Profile() {
    const [previewUrl, setPreviewUrl] = useState(null);

    const handleChange = (e) => {
        const image = e.target.files[0];
        const previewUrl = URL.createObjectURL(image);
        setPreviewUrl(previewUrl)

    }

    return (
        <label className={styles.container} htmlFor="profile-img">
            <input type="file" accept="image/*" id="profile-img" hidden onChange={handleChange} />
            <img src={previewUrl || Img} alt="" />
        </label>
    )
}