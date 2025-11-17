const URL = "http://localhost:3001/contacts";

export const getContactsAPI = async () => {
  const res = await fetch(URL);
  if (!res.ok) throw new Error("Failed to fetch contacts");
  return res.json();
};

export const addContactAPI = async (contact) => {
  const res = await fetch(URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(contact),
  });
  if (!res.ok) throw new Error("Failed to add contact");
  return res.json();
};

export const updateContactAPI = async (contact) => {
  const res = await fetch(`${URL}/${contact.id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(contact),
  });
  if (!res.ok) throw new Error("Failed to update contact");
  return res.json();
};

export const deleteContactAPI = async (id) => {
  const res = await fetch(`${URL}/${id}`, { method: "DELETE" });
  if (!res.ok) throw new Error("Failed to delete contact");
  return true;
};

export const deleteMultipleAPI = async (ids) => {
  await Promise.all(ids.map((id) => fetch(`${URL}/${id}`, { method: "DELETE" })));
  return true;
};
