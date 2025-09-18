import { memo } from "react"
import styles from "./CounterDisplay.module.scss"

const CounterDisplay = memo(({ counter }) => {
    console.log(counter);
    return (
        <h1 className={styles.container}> Current counter: {counter} </h1>
    )
})

export default CounterDisplay;