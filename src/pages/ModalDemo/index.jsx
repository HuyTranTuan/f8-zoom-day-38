import { useState } from "react";
import Modal from "../../components/Modal";

export default function ModalDemo() {
    const [isModalOpen, setIsModalOpen] = useState(false);

    return (
        <>
            <button onClick={() => setIsModalOpen(true)}>Open</button>
            <Modal
                isOpen={isModalOpen}
                onAfterOpen={() => console.log('Modal đã mở')}
                onAfterClose={() => console.log('Modal đã đóng')}
                onRequestClose={() => setIsModalOpen(false)}
                closeTimeoutMS={3000}
                overlayClassName="custom-overlay"
                className="custom-modal"
                bodyOpenClassName="modal-open"
                htmlOpenClassName="modal-open"
                shouldCloseOnOverlayClick={true}
                shouldCloseOnEsc={true}
            >
                <h2>Modal Content</h2>
                <p>Đây là nội dung modal</p>
                <button onClick={() => setIsModalOpen(false)}>Đóng</button>
            </Modal>
        </>
    )
}