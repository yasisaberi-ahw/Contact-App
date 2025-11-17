import React, { useContext } from "react";
import ContactContext from "../context/ContactContext.jsx";
import "../styles/item.css";

export default function ContactItem({ contact, selectedMap, toggleSelect }) {
  const { setEditing, openConfirm, deleteContact } = useContext(ContactContext);

  return (
    <div className="item-box">
      <div className="item-left">
        <input type="checkbox" checked={!!selectedMap[contact.id]} onChange={() => toggleSelect(contact.id)} />
        <div className="item-info">
          <h4>{contact.firstName} {contact.lastName}</h4>
          <p className="muted">{contact.email} - {contact.job}</p>
          <p className="muted">{contact.phone}</p>
        </div>
      </div>

      <div className="item-actions">
        <button className="edit-btn" onClick={() => setEditing(contact)}>Edit</button>

        <button
          className="delete-btn"
          onClick={() =>
            openConfirm({
              title: "حذف مخاطب",
              message: `آیا از حذف ${contact.firstName} ${contact.lastName} مطمئن هستید؟`,
              onConfirm: async () => { await deleteContact(contact.id); },
            })
          }
        >
          Delete
        </button>
      </div>
    </div>
  );
}
