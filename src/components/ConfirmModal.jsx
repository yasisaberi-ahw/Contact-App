import React, { useContext } from "react";
import ContactContext from "../context/ContactContext.jsx";
import "../styles/modal.css";

export default function ConfirmModal() {
  const { modal, closeConfirm } = useContext(ContactContext);
  if (!modal || !modal.open) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-box">
        <h3 className="modal-title">{modal.title}</h3>
        <p className="modal-message">{modal.message}</p>

        <div className="modal-actions">
          <button
            className="modal-btn cancel"
            onClick={() => {
              if (modal.onCancel) modal.onCancel();
              closeConfirm();
            }}
          >
            لغو
          </button>

          <button
            className="modal-btn confirm"
            onClick={() => {
              if (modal.onConfirm) modal.onConfirm();
              closeConfirm();
            }}
          >
            تایید
          </button>
        </div>
      </div>
    </div>
  );
}
