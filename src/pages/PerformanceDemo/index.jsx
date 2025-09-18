import { useCallback, useState } from "react";

import styles from "./PerformanceDemo.module.scss";
import { ActionButtons } from "./components/ActionButton";
import CounterDisplay from "./components/CounterDisplay";
import ExpensiveChild from "./components/ExpensiveChild";

export default function PerformanceDemo() {
    const [counter, setCounter] = useState(0);
    const [name, setName] = useState("Ok nha Huy");
    const [items, setItems] = useState([
        { id: generateMoreUniqueId(), name: "JS" },
        { id: generateMoreUniqueId(), name: "ReactJS" },
        { id: generateMoreUniqueId(), name: "NodeJS" },
    ]);

    const handleIncrement = useCallback(() => {
        setCounter(prev => prev + 1);
    }, [])
    const handleReset = useCallback(() => {
        setCounter(0);
    }, [])
    const handleChangeName = useCallback(() => {
        setName("Huy Dep Trai");
    }, [])

    const handleChangeItems = useCallback(() => {
        setItems(prev => [...prev, { id: generateMoreUniqueId(), name: "NodeJS" }]);
    }, [])

    return (
        <div className={styles.container}>
            <CounterDisplay counter={counter} className={styles.counter} />
            <ActionButtons className={styles.actionbuttons} onIncrement={handleIncrement} onReset={handleReset} onChangeName={handleChangeName} />
            <ExpensiveChild className={styles.expensivechild} items={items} onChangeItems={handleChangeItems} />
        </div>
    )
}

function generateMoreUniqueId() {
    const timestamp = Date.now().toString();
    const randomness = Math.random().toString(36).substring(2, 9); // Random alphanumeric string
    return timestamp + randomness;
}