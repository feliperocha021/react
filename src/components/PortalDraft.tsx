import { useEffect } from "react";
import { createPortal } from "react-dom";

// Estilos inline só para exemplo
const overlayStyle: React.CSSProperties = {
  position: "fixed",
  top: 0, left: 0, right: 0, bottom: 0,
  backgroundColor: "rgba(0,0,0,0.5)",
  display: "flex",
  justifyContent: "center",
  alignItems: "center"
};

const modalStyle: React.CSSProperties = {
  background: "#fff",
  padding: "2rem",
  borderRadius: "8px",
  minWidth: "300px"
};

const buttonStyle: React.CSSProperties = {
  marginTop: "1rem"
};

type ModalProps = {
  children: React.ReactNode;
  onClose: () => void;
};

const PortalDraft = ({ children, onClose }: ModalProps) => {
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleEsc);
    return () => document.removeEventListener("keydown", handleEsc);
  }, [onClose]);
  return createPortal(
    <div style={overlayStyle}>
      <div style={modalStyle}>
        {children}
        <button onClick={onClose} style={buttonStyle}>Fechar</button>
      </div>
    </div>,
    document.getElementById("modal-root")!
  );
};

export default PortalDraft