import { useState, useRef, useCallback } from "react";
import Modal from "../../components/Modal";

export default function ModalDemo() {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const modalRef = useRef(null);

    const handleClickOpen = useCallback(() => modalRef.current.open(), [])
    const handleClickClose = useCallback(() => modalRef.current.close(), [])
    const handleClickToggle = useCallback(() => modalRef.current.toggle(), [])
    const handleClick = useCallback((value = false) => {
        setIsModalOpen(value);
    }, [])

    return (
        <>
            <button onClick={handleClickOpen}>Open</button>
            <button onClick={handleClickToggle}>Toggle</button>
            <Modal
                isOpen={isModalOpen}
                shouldCloseOnEsc={true}
                shouldCloseOnOverlayClick={true}
                closeTimeoutMS={2000}
                onAfterOpen={() => console.log('Modal đã mở')}
                onAfterClose={() => console.log('Modal đã đóng')}
                onRequest={handleClick}
                onRequestClose={handleClickClose}
                overlayClassName="custom-overlay"
                className="custom-modal"
                bodyOpenClassName="modal-open"
                htmlOpenClassName="modal-open"
                ref={modalRef}
            >
                <h2>Modal Content</h2>
                <p>Đây là nội dung modal</p>
                <p>Đây là nội dung modal</p>
                <p>Đây là nội dung modal</p>
                <p>Đây là nội dung modal</p>
                <p>Đây là nội dung modal</p>
                <p>Đây là nội dung modal</p>
            </Modal>
        </>
    )
}