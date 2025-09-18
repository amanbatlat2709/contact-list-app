import { useState } from "react"
import { useContact } from "../context"

export default function ContactItem({ contact }) {

      const [isEditable, setEditable] = useState(false)
      const [contactName,setContactName] = useState(contact.name)
      const [contactPhone,setContactPhone] = useState(contact.contact)
      const [contactEmail,setContactEmail] = useState(contact.email)
      const {updateContact,deleteContact} = useContact();
      const onEditChange = () => {
            var contactObj ={
                  name : contactName,
                  email : contactEmail,
                  contact : contactPhone
            }
            updateContact(contact.id,contactObj)
            setContactEmail('')
            setContactName('')
            setContactPhone('')
            setEditable(false)
      }
      const onHandleDelete = () =>{
            deleteContact(contact.id)
      }
      return (
                  <ul className="space-y-2 my-3">
                        {!isEditable ?
                              <li className="p-3 bg-pink-100 rounded-xl text-purple-900 shadow flex flex-col sm:flex-row sm:items-center sm:justify-between">
                                    <span>
                                          <strong>{contact.name}</strong> - {contact.email} - {contact.contact}
                                    </span>
                                    <div className="flex space-x-2 mt-2 sm:mt-0">
                                          <button className="bg-yellow-300 text-purple-900 px-3 py-1 rounded-md hover:bg-yellow-400 transition" onClick={() => setEditable(true)}>
                                                Edit
                                          </button>
                                          <button className="bg-red-400 text-white px-3 py-1 rounded-md hover:bg-red-500 transition" onClick={onHandleDelete}>
                                                Delete
                                          </button>
                                    </div>
                              </li>
                              :
                              <li className="p-3 bg-pink-100 rounded-xl text-purple-900 shadow flex flex-col sm:flex-row sm:items-center sm:space-x-2">
                                    <input
                                          type="text"
                                          value={contactName}
                                          className="p-2 border rounded-md text-purple-900 mb-2 sm:mb-0"
                                          onChange={(e) => setContactName(e.target.value)}
                                    />
                                    <input
                                          type="email"
                                          value={contactEmail}
                                          className="p-2 border rounded-md text-purple-900 mb-2 sm:mb-0"
                                          onChange={(e) =>setContactEmail(e.target.value)}
                                    />
                                    <input
                                          type="text"
                                          value={contactPhone}
                                          className="p-2 border rounded-md text-purple-900 mb-2 sm:mb-0"
                                          onChange={(e) => setContactPhone(e.target.value)}
                                    />
                                    <button className="bg-pink-400 text-purple-900 px-3 py-1 rounded-md hover:bg-pink-500 transition" onClick={onEditChange}>
                                          Save
                                    </button>   
                                    <button className="bg-red-400 text-white px-3 py-1 rounded-md hover:bg-red-500 transition" onClick={() => setEditable(false)}>
                                          Cancel
                                    </button>
                              </li>
                        }
                  </ul>
            

      )
}