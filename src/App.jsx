import { useState,useEffect } from 'react'
import './App.css'
import { ContactProvider } from './context'
import ContactForm from './components/ContactForm';
import ContactItem from './components/ContactItem';

function App() {
  const [contacts,setContacts] = useState([]);
  const addContact = (contact) =>{
    setContacts((prev) => [{ id: Date.now(), ...contact }, ...prev])
  }
  const updateContact = (id, updatedContact) => {
    setContacts((prev) =>
      prev.map((prevContact) =>
        prevContact.id === id ? { ...prevContact, ...updatedContact } : prevContact
      )
    );
  };
  
  const deleteContact = (id) => {
    setContacts((prev) => prev.filter((contact) => contact.id !== id));
  };
  
  useEffect(() => {
    const contactItems = JSON.parse(localStorage.getItem("contacts"));
    console.log(contactItems);
    if (contactItems) {
      setContacts(contactItems);
    }
  }, []);
  

  useEffect(() => {
    if(contacts && contacts.length > 0){
    localStorage.setItem("contacts", JSON.stringify(contacts));
    }
  },[contacts]);

  return (
    <ContactProvider value={{addContact,updateContact,deleteContact}}>
      <div className='h-screen bg-pink-300'>
      <div className='shadow-md flex items-center py-9 justify-center  text-purple-900 '>
        <h1 className="text-5xl font-extrabold fw-bold">Contact list </h1> 
      </div>
     
      <ContactForm/>
       <div className="mt-6">
                  <h3 className="text-lg font-semibold text-purple-900 mb-2">Saved Contacts</h3>
      </div>
      {
        contacts.map((contact) =>
        
        <ContactItem contact={contact} />
          )
      }
      </div>
    </ContactProvider>
  )
}

export default App
