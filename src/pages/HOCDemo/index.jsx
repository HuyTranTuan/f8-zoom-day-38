import ProductList from "../../components/ProductList"
import UserProfile from "../../components/UserProfile"
import withLoading from "../../hoc/withLoading";
import styles from './HOCDemo.module.scss';

const UserProfileWithLoading = withLoading(UserProfile);
const ProductListWithLoading = withLoading(ProductList);

function HOCDemo() {

    return (
        <div className={styles.container}>
            <h2>HOC Demo</h2>

            <div className={styles.content}>
                <UserProfileWithLoading isLoading={true} />
                <ProductListWithLoading isLoading={false} />
            </div>
        </div>
    )
}

export default HOCDemo