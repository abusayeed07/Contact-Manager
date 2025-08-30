import { useEffect, useState } from "react";
import axios from "axios";
import { FaTrash } from "react-icons/fa";

const ContactList = ({ refresh }) => {
  const [contacts, setContacts] = useState([]);

  const fetchContacts = async () => {
    const res = await axios.get("http://localhost:5000/api/contacts");
    setContacts(res.data);
  };

  const deleteContact = async (id) => {
    await axios.delete(`http://localhost:5000/api/contacts/${id}`);
    fetchContacts();
  };

  useEffect(() => {
    fetchContacts();
  }, [refresh]);

  return (
    <div className="mt-6">
      <h2 className="text-xl font-bold mb-4">Contacts</h2>
      <div className="grid gap-4">
        {contacts.map(c => (
          <div key={c._id} className="flex justify-between items-center bg-white p-4 rounded shadow">
            <div>
              <p className="font-bold">{c.name}</p>
              <p>{c.email}</p>
              <p>{c.phone}</p>
            </div>
            <button onClick={() => deleteContact(c._id)} className="text-red-500"><FaTrash /></button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ContactList;
