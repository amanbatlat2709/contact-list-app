import React, { useState } from "react";
import { useContact } from "../context";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    contact: "",
  });

  const {addContact} = useContact();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({...formData,[name] : value})
  };

  const handleAdd = (e) => {
    e.preventDefault();
    if (formData.name && formData.email && formData.contact) {
      addContact(formData)
      setFormData({name : "",contact : "",email :""})
    }
  };

  return (
    <div className="flex items-center justify-center bg-pink-400 p-6">
      <div className="bg-white shadow-lg rounded-2xl p-6 w-full max-w-md">
        <h2 className="text-2xl font-bold text-purple-900 mb-4">Contact Form</h2>
        <form onSubmit={handleAdd} className="space-y-4">
          <input
            type="text"
            name="name"
            placeholder="Name"
            value={formData.name}
            onChange={handleChange}
            className="w-full p-3 border rounded-xl text-purple-900 focus:outline-none focus:ring-2 focus:ring-purple-900"
          />
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            className="w-full p-3 border rounded-xl text-purple-900 focus:outline-none focus:ring-2 focus:ring-purple-900"
          />
          <input
            type="number"
            name="contact"
            placeholder="Contact"
            value={formData.contact}
            onChange={handleChange}
            className="w-full p-3 border rounded-xl text-purple-900 focus:outline-none focus:ring-2 focus:ring-purple-900"
          />
          <button
            type="submit"
            className="w-full bg-pink-400 text-purple-900 font-semibold py-3 rounded-xl shadow-md hover:bg-pink-500 transition"
          >
            Add
          </button>
        </form>
      </div>
    </div>
  );
}
