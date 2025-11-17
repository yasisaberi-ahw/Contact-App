import React from "react";
import ContactProvider from "./context/ContactProvider.jsx";
import ContactForm from "./components/ContactForm.jsx";
import ContactList from "./components/ContactList.jsx";
import "./styles/app.css";

export default function App() {
  return (
    <ContactProvider>
      <div className="app-container">
        <h1 className="title">Contact App</h1>
        <div className="grid">
          <div className="col">
            <ContactForm />
          </div>
          <div className="col">
            <ContactList />
          </div>
        </div>
      </div>
    </ContactProvider>
  );
}
