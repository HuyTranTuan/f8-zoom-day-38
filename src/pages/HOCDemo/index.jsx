import { useCallback, useState } from "react";

import ProductList from "../../components/ProductList"
import UserProfile from "../../components/UserProfile"
import withLoading from "../../hoc/withLoading";
import styles from './HOCDemo.module.scss';

const UserProfileWithLoading = withLoading(UserProfile);
const ProductListWithLoading = withLoading(ProductList);

function HOCDemo() {
    const [userStatus, setUserStatus] = useState(false);
    const [productStatus, setProductStatus] = useState(false);

    const handleChangeUserProfileStatus = useCallback(() => {
        setUserStatus(!userStatus);
    }, [userStatus])
    const handleChangeProductListStatus = useCallback(() => {
        setProductStatus(!productStatus);
    }, [productStatus])

    return (
        <div className={styles.container}>
            <h2>HOC Demo</h2>
            <div className={styles.buttons}>
                <button
                    className={styles.btn}
                    onClick={handleChangeUserProfileStatus}
                >
                    UserProfileWithLoading
                </button>
                <button
                    className={styles.btn}
                    onClick={handleChangeProductListStatus}
                >
                    ProductListWithLoading
                </button>
            </div>

            <div className={styles.content}>
                <UserProfileWithLoading isLoading={userStatus} />
                <ProductListWithLoading isLoading={productStatus} />
            </div>

        </div>
    )
}

export default HOCDemo