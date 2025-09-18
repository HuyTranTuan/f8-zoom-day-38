import { useCallback, useState } from "react";

import useApi from "../../hooks/useApi";
import useToggle from "../../hooks/useToggle";
import styles from './CustomHooksDemo.module.scss'

function MyComponentUseApi({ url = "", type = "posts" }) {
    const { data, loading, error, refetch } = useApi(url);

    if (loading) return <div>Loading...</div>;
    if (error) return <div>Error: {error}</div>;
    return (
        <div>
            <button onClick={refetch}>Refetch Data</button>
            {type === "posts"
                ? data?.map(item => <div key={item.id} className={styles.item}>{item.title}</div>)
                : data?.map(item => <div key={item.id} className={styles.item}>{item.name} - {item.email}</div>)
            }
        </div>
    );
}

function MyComponentUseToggle() {
    const [isVisible, toggleVisible, setVisible] = useToggle(false);

    return (
        <div>
            <button onClick={toggleVisible}>
                {isVisible ? 'Hide' : 'Show'} Content
            </button>
            <button onClick={() => setVisible(true)}>Force Show</button>

            {isVisible && <div>This content can be toggled!</div>}
        </div>
    );
}

export default function CustomHooksDemo() {
    const [url, setUrl] = useState("https://jsonplaceholder.typicode.com/posts?_limit=20")
    const [type, setType] = useState("posts")

    const handleApiUrl = useCallback((url, type) => {
        setUrl(url);
        setType(type);
    }, [])
    return (
        <div className={styles.container}>
            <div className={styles.buttons}>
                <button className={styles.btn} onClick={() => handleApiUrl("https://jsonplaceholder.typicode.com/posts?_limit=20", "posts")}>Refetch Posts</button>
                <button className={styles.btn} onClick={() => handleApiUrl("https://jsonplaceholder.typicode.com/users?_limit=20", "users")}>Refetch Users</button>
            </div>
            <MyComponentUseApi url={url} type={type} />
            <MyComponentUseToggle />
        </div>
    )
}