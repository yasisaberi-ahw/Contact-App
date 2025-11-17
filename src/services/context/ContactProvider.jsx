import React, { useReducer, useEffect, useState, useCallback } from "react";
import ContactContext from "./ContactContext.jsx";
import { contactReducer } from "./contactReducer.jsx";
import {
  getContactsAPI,
  addContactAPI,
  updateContactAPI,
  deleteContactAPI,
  deleteMultipleAPI,
} from "../services/api.jsx";
import { loadLocal, saveLocal } from "../services/storage.jsx";

export default function ContactProvider({ children }) {
  const initialState = { contacts: [], editingContact: null };
  const [state, dispatch] = useReducer(contactReducer, initialState);
  const [useAPI, setUseAPI] = useState(false);

  // modal: { open, title, message, onConfirm, onCancel }
  const [modal, setModal] = useState({ open: false, title: "", message: "", onConfirm: null, onCancel: null });

  const openConfirm = ({ title, message, onConfirm, onCancel }) => {
    setModal({ open: true, title, message, onConfirm, onCancel });
  };
  const closeConfirm = () => setModal({ open: false, title: "", message: "", onConfirm: null, onCancel: null });

  const loadContacts = useCallback(async () => {
    try {
      if (useAPI) {
        const data = await getContactsAPI();
        dispatch({ type: "SET_CONTACTS", payload: data });
      } else {
        dispatch({ type: "SET_CONTACTS", payload: loadLocal() });
      }
    } catch (err) {
      console.error("loadContacts:", err);
      dispatch({ type: "SET_CONTACTS", payload: [] });
    }
  }, [useAPI]);

  useEffect(() => {
    loadContacts();
  }, [loadContacts]);

  useEffect(() => {
    if (!useAPI) saveLocal(state.contacts);
  }, [state.contacts, useAPI]);

  const addContact = async (contact) => {
    if (useAPI) {
      const created = await addContactAPI(contact);
      await loadContacts();
      return created;
    } else {
      dispatch({ type: "ADD_CONTACT", payload: contact });
      return contact;
    }
  };

  const updateContact = async (contact) => {
    if (useAPI) {
      const updated = await updateContactAPI(contact);
      await loadContacts();
      return updated;
    } else {
      dispatch({ type: "UPDATE_CONTACT", payload: contact });
      return contact;
    }
  };

  const deleteContact = async (id) => {
    if (useAPI) {
      await deleteContactAPI(id);
      await loadContacts();
    } else {
      dispatch({ type: "DELETE_CONTACT", payload: id });
    }
  };

  const deleteMultiple = async (ids) => {
    if (useAPI) {
      await deleteMultipleAPI(ids);
      await loadContacts();
    } else {
      dispatch({ type: "DELETE_MULTIPLE", payload: ids });
    }
  };

  const setEditing = (contact) => dispatch({ type: "SET_EDITING", payload: contact });

  return (
    <ContactContext.Provider
      value={{
        contacts: state.contacts,
        editingContact: state.editingContact,
        addContact,
        updateContact,
        deleteContact,
        deleteMultiple,
        setEditing,
        useAPI,
        setUseAPI,
        modal,
        openConfirm,
        closeConfirm,
        dispatch,
      }}
    >
      {children}
    </ContactContext.Provider>
  );
}
