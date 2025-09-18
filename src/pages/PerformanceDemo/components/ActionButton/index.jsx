import { memo, useCallback } from "react"
import styles from "./ActionButtons.module.scss"

const ActionButtons = memo(({ onIncrement, onReset, onChangeName }) => {
    const handleIncrement = useCallback(() => {
        onIncrement();
        console.log("Btn Increase");
    }, [onIncrement])
    const handleReset = useCallback(() => {
        onReset();
        console.log("Btn Reset");
    }, [onReset])
    const handleChangeName = useCallback(() => {
        onChangeName();
        console.log("Btn Change name");
    }, [onChangeName])


    return (
        <div className={styles.container}>
            <button className={styles.btn} onClick={() => handleIncrement()}>Increase</button>
            <button className={styles.btn} onClick={() => handleReset()}>Reset</button>
            <button className={styles.btn} onClick={() => handleChangeName()}>Change name</button>
        </div>
    )
})

export { ActionButtons }