import React, { useContext } from "react"

export const ContactContext = React.createContext({
      contact : [{
            id : Date.now(),
            name : "contact",
            email : "abcdefg@mail.com",
            contact : ""
      }],
      addContact  : (contact) => {},
      deleteContact : (id) => {},
      updateContact : (id,contact) => {}
});

export const useContact = () => {
      return useContext(ContactContext);
}

export const ContactProvider = ContactContext.Provider;