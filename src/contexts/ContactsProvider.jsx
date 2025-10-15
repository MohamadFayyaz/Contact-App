import React, { useReducer, useEffect, useContext } from "react";
import { v4 as uuidv4 } from "uuid";
import { ContactsContext } from "./ContactsContext";
import { AuthContext } from "./AuthContext";
import { toast } from "react-toastify";

const initialState = { contacts: [] };

function reducer(state, action) {
  switch (action.type) {
    case "LOAD":
      return { ...state, contacts: action.payload };
    case "CREATE":
      return { ...state, contacts: [action.payload, ...state.contacts] };
    case "UPDATE":
      return {
        ...state,
        contacts: state.contacts.map((c) =>
          c.id === action.payload.id ? action.payload : c
        ),
      };
    case "DELETE":
      return {
        ...state,
        contacts: state.contacts.filter((c) => c.id !== action.payload),
      };
    default:
      return state;
  }
}

export default function ContactsProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);
  const { user } = useContext(AuthContext);

  // Buat key unik per user
  const storageKey = user ? `contacts_${user.email}` : "contacts_default";

  // 🟩 Load kontak user yang sedang login
  useEffect(() => {
    if (!user) return; // belum login → jangan load
    const saved = JSON.parse(localStorage.getItem(storageKey) || "[]");
    dispatch({ type: "LOAD", payload: saved });
  }, [user]);

  // 🟦 Simpan kontak ke localStorage setiap kali berubah
  useEffect(() => {
    if (user) {
      localStorage.setItem(storageKey, JSON.stringify(state.contacts));
    }
  }, [state.contacts, user]);

  // 🟨 CRUD functions
  const create = (contact) => {
    const newContact = { id: uuidv4(), ...contact, createdAt: new Date().toISOString() };
    dispatch({ type: "CREATE", payload: newContact });
    toast.success("Kontak berhasil ditambahkan");
    return newContact;
  };

  const update = (updatedContact) => {
    dispatch({ type: "UPDATE", payload: updatedContact });
    toast.info("Kontak berhasil diperbarui");
  };

  const remove = (id) => {
    dispatch({ type: "DELETE", payload: id });
    toast.error("Kontak berhasil dihapus");
  };

  return (
    <ContactsContext.Provider value={{ contacts: state.contacts, create, update, remove }}>
      {children}
    </ContactsContext.Provider>
  );
}
