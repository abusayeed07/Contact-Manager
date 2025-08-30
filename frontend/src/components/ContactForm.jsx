import { useState } from "react";
import axios from "axios";

const ContactForm = ({ fetchContacts }) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5000/api/contacts", { name, email, phone });
      setName(""); 
      setEmail(""); 
      setPhone("");
      fetchContacts();
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <form onSubmit={handleSubmit} className="bg-white p-6 rounded shadow-md w-full max-w-sm">
        <h2 className="text-xl font-bold mb-4 text-center">Add Contact</h2>
        <input 
          className="border p-2 mb-2 w-full rounded" 
          placeholder="Name" 
          value={name} 
          onChange={e => setName(e.target.value)} 
        />
        <input 
          className="border p-2 mb-2 w-full rounded" 
          placeholder="Email" 
          value={email} 
          onChange={e => setEmail(e.target.value)} 
        />
        <input 
          className="border p-2 mb-2 w-full rounded" 
          placeholder="Phone" 
          value={phone} 
          onChange={e => setPhone(e.target.value)} 
        />
        <button className="bg-blue-500 text-white px-4 py-2 rounded w-full hover:bg-blue-600 transition">
          Add Contact
        </button>
      </form>
    </div>
  );
};

export default ContactForm;
