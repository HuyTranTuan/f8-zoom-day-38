import { forwardRef, useCallback, useImperativeHandle, useRef } from "react";
import PropTypes from "prop-types";

const CustomInput = forwardRef(({ label, placeholder, value, onChange }, ref) => {
    const divRef = useRef(null);

    const handleInputChange = useCallback((param) => {
        onChange(param)
    }, [onChange])

    useImperativeHandle(ref, () => {
        return {
            focus() {
                divRef.current.focus();
            },
            blur() {
                divRef.current.blur();
            },
            setValue() {
                handleInputChange(divRef.current.value)
            },
            getValue() {
                console.log(divRef.current.value);
            },
        }
    }, [divRef, handleInputChange])
    return (
        <>
            <label onClick={() => ref.current.focus()}>{label}</label>
            <input onChange={() => ref.current.setValue()} value={value} placeholder={placeholder} ref={divRef} />
        </>
    )
})

CustomInput.proptypes = {
    label: PropTypes.string.isRequired,
    placeholder: PropTypes.string,
    value: PropTypes.string.isRequired,
    onChange: PropTypes.func,
}

export default CustomInput;