import { memo, useCallback, useMemo } from "react";
import PropTypes from "prop-types";
import styles from "./ExpensiveChild.module.scss"


const ExpensiveChild = memo(({ items, onChangeItems }) => {
    const handleLongestName = useCallback(() => {
        console.log('Calculating longest name...');
        let longest = '';
        items.forEach(item => {
            // Thêm delay giả lập tính toán nặng
            for (let i = 0; i < 100000; i++) { continue }
            if (item.name.length > longest.length) {
                longest = item.name;
            }
            console.log(item.name)
        });
        return longest;
    }, [items])

    const expensiveCalculation = useMemo(() => handleLongestName(), [handleLongestName]);

    const handleItemsChange = useCallback(() => {
        onChangeItems();
    }, [onChangeItems])


    return (
        <div className={styles.container}>
            <div className={styles.longestname}>Longest name: {expensiveCalculation}</div>
            <div className={styles.longestname}>Longest name (No useMemo): {handleLongestName()}</div>
            <button onClick={handleItemsChange}>Change Items</button>
        </div>
    )
})

ExpensiveChild.proptypes = {
    items: PropTypes.array.isRequired,
    onChangeItems: PropTypes.func.isRequired
}

export default ExpensiveChild;