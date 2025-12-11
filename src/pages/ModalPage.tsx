import { useState } from 'react';
import Modal from '../components/ReactDesignPatterns/Modal';

const ModalPage = () => {
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  return (
    <div>
      <button
        className="px-4 py-2 bg-green-400 text-white rounded-md"
        onClick={openModal}
      >
        Open Modal
      </button>

      {isModalOpen && (
        <Modal>
          <Modal.Title>Modal Title</Modal.Title>
          <Modal.Body>This is Body</Modal.Body>
          <Modal.Footer>
            <button
              className="px-4 py-2 text-white bg-gray-500 rounded-md text-sm"
              onClick={closeModal}
            >
              Cancel
            </button>
            <button
             className="px-4 py-2 text-white bg-teal-500 ml-[0.3rem] rounded-md text-sm"
             onClick={closeModal}
            >
              Confirm
            </button>
          </Modal.Footer>
        </Modal>
      )}
    </div>
  );
};
export default ModalPage