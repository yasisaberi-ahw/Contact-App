import React, { useState, useEffect, useContext } from "react";
import ContactContext from "../context/ContactContext.jsx";
import "../styles/form.css";

export default function ContactForm() {
  const { addContact, updateContact, editingContact, setEditing, openConfirm } = useContext(ContactContext);

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [job, setJob] = useState("");
  const [phone, setPhone] = useState("");
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (editingContact) {
      setFirstName(editingContact.firstName || "");
      setLastName(editingContact.lastName || "");
      setEmail(editingContact.email || "");
      setJob(editingContact.job || "");
      setPhone(editingContact.phone || "");
    }
  }, [editingContact]);

  const validateField = (name, value) => {
    switch (name) {
      case "firstName":
      case "lastName":
        if (!value.trim()) return "این فیلد الزامی است.";
        if (value.trim().length < 2) return "حداقل 2 حرف لازم است.";
        if (!/^[\u0600-\u06FFa-zA-Z\s]+$/.test(value)) return "فقط حروف مجاز هستند.";
        return "";
      case "email":
        if (!value.trim()) return "ایمیل الزامی است.";
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return "ایمیل نامعتبر است.";
        return "";
      case "job":
        if (!value.trim()) return "این فیلد الزامی است.";
        return "";
      case "phone":
        if (!value.trim()) return "شماره تلفن الزامی است.";
        if (!/^\d{10,14}$/.test(value)) return "شماره نامعتبر است (10-14 رقم).";
        return "";
      default:
        return "";
    }
  };

  const validateAll = () => {
    const e = {
      firstName: validateField("firstName", firstName),
      lastName: validateField("lastName", lastName),
      email: validateField("email", email),
      job: validateField("job", job),
      phone: validateField("phone", phone),
    };
    const filtered = Object.fromEntries(Object.entries(e).filter(([k, v]) => v));
    setErrors(filtered);
    return Object.keys(filtered).length === 0;
  };

  const clearForm = () => {
    setFirstName("");
    setLastName("");
    setEmail("");
    setJob("");
    setPhone("");
    setErrors({});
    setEditing(null);
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!validateAll()) return;

    const payload = {
      id: editingContact ? editingContact.id : Date.now(),
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      email: email.trim(),
      job: job.trim(),
      phone: phone.trim(),
    };

    if (editingContact) {
      openConfirm({
        title: "تأیید ویرایش",
        message: "آیا از بروز‌رسانی این مخاطب مطمئن هستید؟",
        onConfirm: async () => {
          await updateContact(payload);
          clearForm();
        },
      });
    } else {
      await addContact(payload);
      clearForm();
    }
  };

  return (
    <form className="contact-form" onSubmit={onSubmit}>
      <input className="input-field" placeholder="نام" value={firstName} onChange={(e) => setFirstName(e.target.value)} />
      {errors.firstName && <p className="error-text">{errors.firstName}</p>}

      <input className="input-field" placeholder="نام خانوادگی" value={lastName} onChange={(e) => setLastName(e.target.value)} />
      {errors.lastName && <p className="error-text">{errors.lastName}</p>}

      <input className="input-field" placeholder="ایمیل" value={email} onChange={(e) => setEmail(e.target.value)} />
      {errors.email && <p className="error-text">{errors.email}</p>}

      <input className="input-field" placeholder="شغل" value={job} onChange={(e) => setJob(e.target.value)} />
      {errors.job && <p className="error-text">{errors.job}</p>}

      <input className="input-field" placeholder="تلفن (فقط ارقام)" value={phone} onChange={(e) => setPhone(e.target.value)} />
      {errors.phone && <p className="error-text">{errors.phone}</p>}

      <div style={{ display: "flex", gap: 8 }}>
        <button className="submit-btn" type="submit">
          {editingContact ? "بروزرسانی" : "افزودن مخاطب"}
        </button>

        {editingContact && (
          <button
            type="button"
            className="submit-btn cancel"
            onClick={() =>
              openConfirm({
                title: "لغو ویرایش",
                message: "آیا می‌خواهید ویرایش را لغو کنید؟",
                onConfirm: () => setEditing(null),
              })
            }
          >
            لغو ویرایش
          </button>
        )}
      </div>
    </form>
  );
}
