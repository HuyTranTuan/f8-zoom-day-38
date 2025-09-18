import clsx from "clsx";
import PropTypes from "prop-types";
import { useEffect, forwardRef, useImperativeHandle } from "react";
import styles from "./Modal.module.scss";

const Modal = forwardRef(({
    isOpen = false,
    children,
    onRequest,
    onRequestClose,
    onAfterOpen,
    onAfterClose,
    closeTimeoutMS = 0,
    shouldCloseOnOverlayClick = true,
    shouldCloseOnEsc = true,
    overlayClassName,
    className,
    bodyOpenClassName = "modal-open",
    htmlOpenClassName = "modal-open"
}, ref) => {

    useImperativeHandle(ref, () => {
        return {
            open() {
                onRequest(true);
                onAfterOpen()
            },
            close() {
                onRequest(false);
                onAfterClose()
            },
            toggle() {
                onRequest(!isOpen);
            }
        };
    }, [onRequest, onAfterClose, onAfterOpen, isOpen]);


    useEffect(() => {
        const handleEscClose = (e) => {
            if (shouldCloseOnEsc) {
                if (e.code === "Escape") {
                    onRequest(false);
                }
            }
        }

        // const settime = setTimeout(() => {
        //     onRequest(false);
        // }, closeTimeoutMS);

        document.addEventListener("keyup", (e) => handleEscClose(e));
        const htmlElement = document.documentElement;
        htmlElement.classList.add(htmlOpenClassName);

        document.body.classList.add(bodyOpenClassName);
        return () => {
            document.removeEventListener("keyup", (e) => handleEscClose(e));
            // clearTimeout(settime);
            htmlElement.classList.remove(htmlOpenClassName);
            document.body.classList.remove(bodyOpenClassName);
        }
    }, [onRequest, shouldCloseOnEsc, closeTimeoutMS, htmlOpenClassName, bodyOpenClassName, ref])

    if (!isOpen) return null;

    const overlayClassNames = clsx(styles.overlay, overlayClassName);
    const modalClassNames = clsx(styles.modal, className);
    return (
        <div className={clsx(modalClassNames)} ref={ref}>
            {/* Body */}
            <div className={styles.content}>
                {/* CloseBtn */}
                <button className={styles.closeBtn} onClick={ref.current.close}>
                    &times;
                </button>

                <div className={styles.inner}>{children}</div>
            </div>

            {/* Overlay */}
            <div className={clsx(overlayClassNames)} onClick={
                shouldCloseOnOverlayClick ? ref.current.close : console.log("No")
            }></div>
        </div>
    )
})

Modal.prototypes = {
    isOpen: PropTypes.bool,
    children: PropTypes.node.isRequired,
    onRequest: PropTypes.func,
    onRequestClose: PropTypes.func,
    onAfterOpen: PropTypes.func,
    onAfterClose: PropTypes.func,
    closeTimeoutMS: PropTypes.number,
    shouldCloseOnEsc: PropTypes.bool,
    shouldCloseOnOverlayClick: PropTypes.bool,
    className: PropTypes.string,
    overlayClassName: PropTypes.string,
    bodyOpenClassName: PropTypes.string,
    htmlOpenClassName: PropTypes.string
}

export default Modal;