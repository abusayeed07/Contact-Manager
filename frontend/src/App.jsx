import { useState } from "react";
import ContactForm from "./components/ContactForm";
import ContactList from "./components/ContactList";

function App() {
  const [refresh, setRefresh] = useState(false);

  const fetchContacts = () => setRefresh(!refresh);

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-3xl mx-auto">
        <ContactForm fetchContacts={fetchContacts} />
        <ContactList refresh={refresh} />
      </div>
    </div>
  );
}

export default App;
