import DataFetcher from "../../components/DataFetcher";
import styles from "./RenderPropsDemo.module.scss";

function RenderPropsDemo() {
    return (
        <div className={styles.container}>
            <DataFetcher url="https://jsonplaceholder.typicode.com/posts?_limit=5">
                {({ data, loading, error }) => {
                    if (loading) return <div>Loading posts...</div>;
                    if (error) return <div>Error: {error}</div>;
                    return (
                        <div>
                            <h3 className={styles.title}>Posts</h3>
                            {data?.map(post => <div key={post.id} className={styles.item}>{post.title}</div>)}
                        </div>
                    );
                }}
            </DataFetcher>

            <DataFetcher url="https://jsonplaceholder.typicode.com/users?_limit=5">
                {({ data, loading, error }) => {
                    if (loading) return <div>Loading users...</div>;
                    if (error) return <div>Error: {error}</div>;
                    return (
                        <div>
                            <h3 className={styles.title}>Users</h3>
                            {data?.map(user => <div key={user.id} className={styles.item}>{user.name} - {user.email}</div>)}
                        </div>
                    );
                }}
            </DataFetcher>
        </div>
    )
}

export default RenderPropsDemo;