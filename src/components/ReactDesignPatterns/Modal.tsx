import ModalTitle from "./ModalTitle"
import ModalBody from "./ModalBody"
import ModalFooter from "./ModalFooter"

const Modal = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">
      <div className="bg-white p-6 rounded-lg w-80">{children}</div>
    </div>
  )
}

Modal.Title = ModalTitle;
Modal.Body = ModalBody;
Modal.Footer = ModalFooter;

export default Modal