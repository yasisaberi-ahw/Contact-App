import React, { useContext, useState, useMemo } from "react";
import ContactContext from "../context/ContactContext.jsx";
import ContactItem from "./ContactItem.jsx";
import SearchBar from "./SearchBar.jsx";
import ConfirmModal from "./ConfirmModal.jsx";
import "../styles/list.css";

export default function ContactList() {
  const { contacts, deleteMultiple, openConfirm, useAPI, setUseAPI } = useContext(ContactContext);
  const [query, setQuery] = useState("");
  const [selectedMap, setSelectedMap] = useState({});

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return contacts;
    return contacts.filter((c) =>
      (c.firstName || "").toLowerCase().includes(q) ||
      (c.lastName || "").toLowerCase().includes(q) ||
      (c.email || "").toLowerCase().includes(q)
    );
  }, [contacts, query]);

  const toggleSelect = (id) => setSelectedMap((s) => ({ ...s, [id]: !s[id] }));

  const selectAllVisible = () => {
    const visibleIds = filtered.map((c) => c.id);
    const allSelected = visibleIds.every((id) => selectedMap[id]);
    if (allSelected) {
      setSelectedMap((s) => {
        const copy = { ...s };
        visibleIds.forEach((id) => delete copy[id]);
        return copy;
      });
    } else {
      setSelectedMap((s) => ({ ...s, ...Object.fromEntries(visibleIds.map((id) => [id, true])) }));
    }
  };

  const selectedIds = Object.keys(selectedMap).filter((k) => selectedMap[k]).map(Number);

  return (
    <div className="list-wrapper">
      <div className="top-row">
        <SearchBar query={query} setQuery={setQuery} />

        <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
          <button className="submit-btn" onClick={selectAllVisible}>انتخاب/لغو انتخاب همه</button>

          <button
            className="delete-btn"
            onClick={() =>
              openConfirm({
                title: "حذف گروهی",
                message: `آیا از حذف ${selectedIds.length} مخاطب انتخاب‌شده مطمئن هستید؟`,
                onConfirm: async () => {
                  if (selectedIds.length === 0) return;
                  await deleteMultiple(selectedIds);
                  setSelectedMap({});
                },
              })
            }
          >
            حذف انتخاب‌شده‌ها
          </button>

          <label style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <input type="checkbox" checked={useAPI} onChange={(e) => setUseAPI(e.target.checked)} /> use API
          </label>
        </div>
      </div>

      <div className="list-box">
        {filtered.length === 0 ? (
          <p>No contacts found.</p>
        ) : (
          filtered.map((c) => <ContactItem key={c.id} contact={c} selectedMap={selectedMap} toggleSelect={toggleSelect} />)
        )}
      </div>

      <ConfirmModal />
    </div>
  );
}
