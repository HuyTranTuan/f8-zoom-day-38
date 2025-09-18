import { useRef, useState } from "react";
import CustomInput from "../../components/CustomInput";

function FocusDemo() {
    const countRef = useRef(0);
    const inputRefFirst = useRef(null);
    const inputRefSecond = useRef(null);
    const [inputValueFirst, setInputValueFirst] = useState("");
    const [inputValueSecond, setInputValueSecond] = useState("");
    function handleInputChangeFirst(param) {
        setInputValueFirst(param);
    }
    function handleInputChangeSecond(param) {
        setInputValueSecond(param)
    }
    function focusFirst() {
        inputRefFirst.current.focus();
    }
    function focusSecond() {
        inputRefSecond.current.focus();
    }
    function clearBoth() {
        handleInputChangeFirst("");
        handleInputChangeSecond("");
    }
    function getValues() {
        inputRefFirst.current.getValue();
        inputRefSecond.current.getValue();
    }
    countRef.current += 1;
    console.log(countRef);

    return (
        <>
            <CustomInput label={"Handle Input 1: "} placeholder={"Input sth..."} value={inputValueFirst} ref={inputRefFirst} onChange={handleInputChangeFirst} />
            <CustomInput label={"Handle Input 2: "} placeholder={"Input sth..."} value={inputValueSecond} ref={inputRefSecond} onChange={handleInputChangeSecond} />
            <button onClick={focusFirst}>Focus 1</button>
            <button onClick={focusSecond}>Focus 2</button>
            <button onClick={clearBoth}>Clear Both</button>
            <button onClick={getValues}>Get Values</button>
        </>
    )
}

export default FocusDemo;