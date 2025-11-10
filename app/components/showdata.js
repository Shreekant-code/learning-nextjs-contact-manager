"use client";
import axios from "axios";
import { useEffect, useState } from "react";
import { Edit, Trash2 } from "lucide-react";
import toast from "react-hot-toast";

export const Showdata = () => {
  const [contacts, setContacts] = useState([]);


  const [showModal, setShowModal] = useState(false);
  const [editData, setEditData] = useState({
    _id: "",
    name: "",
    email: "",
    contact: "",
    fees: "",
  });

  useEffect(() => {
    const fetchdata = async () => {
      try {
        const res = await axios.get("/api/contact");
        setContacts(res.data.contacts);
      } catch (error) {
        toast.error("Failed to fetch contacts");
      }
    };

    fetchdata();
  }, []);


  const deletebyid = async (id) => {
    try {
      const res = await axios.delete(`/api/contact/${id}`);

      if (res.status === 200) {
        setContacts((prev) => prev.filter((item) => item._id !== id));
        toast.success("Contact deleted successfully ✅");
      }
    } catch (error) {
      toast.error("Failed to delete contact ❌");
    }
  };

 
  const openEditModal = (item) => {
    setEditData({ ...item });
    setShowModal(true);
  };

  
  const handleUpdate = async () => {
    try {
      const res = await axios.patch(`/api/contact/${editData._id}`, {
        name: editData.name,
        email: editData.email,
        contact: editData.contact,
        fees: editData.fees,
      });

      toast.success("Contact updated ✅");

     
      setContacts((prev) =>
        prev.map((item) =>
          item._id === editData._id ? { ...editData } : item
        )
      );

      setShowModal(false);
    } catch (error) {
      toast.error("Failed to update ❌");
    }
  };

  return (
    <div className="max-w-5xl mx-auto mt-10 bg-white shadow-lg rounded-xl p-6 mb-[10px]">
      <h1 className="text-2xl font-bold mb-5 text-center">
        📋 Contact Details
      </h1>

      <div className="overflow-x-auto">
        <table className="w-full border-collapse rounded-lg overflow-hidden">
          <thead>
            <tr className="bg-blue-600 text-white">
              <th className="p-3">Name</th>
              <th className="p-3">Email</th>
              <th className="p-3">Contact</th>
              <th className="p-3">Fees</th>
              <th className="p-3">Actions</th>
            </tr>
          </thead>

          <tbody>
            {contacts.length === 0 ? (
              <tr>
                <td
                  colSpan="5"
                  className="text-center p-4 text-gray-500 font-medium"
                >
                  No contacts found.
                </td>
              </tr>
            ) : (
              contacts.map((item) => (
                <tr key={item._id} className="border-b hover:bg-gray-100 transition">
                  <td className="p-3">{item.name}</td>
                  <td className="p-3">{item.email}</td>
                  <td className="p-3">{item.contact}</td>
                  <td className="p-3">₹{item.fees}</td>

                  <td className="p-3 flex items-center gap-4">
                    <button
                      className="text-blue-600 hover:text-blue-800"
                      onClick={() => openEditModal(item)}
                    >
                      <Edit size={22} />
                    </button>

                    <button
                      className="text-red-600 hover:text-red-800"
                      onClick={() => deletebyid(item._id)}
                    >
                      <Trash2 size={22} />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center">
          <div className="bg-white p-6 rounded-lg shadow-xl w-[400px] space-y-4">
            <h2 className="text-xl font-bold text-center">Update Contact</h2>

            <input
              type="text"
              value={editData.name}
              onChange={(e) =>
                setEditData({ ...editData, name: e.target.value })
              }
              placeholder="Name"
              className="w-full border p-2 rounded"
            />

            <input
              type="email"
              value={editData.email}
              onChange={(e) =>
                setEditData({ ...editData, email: e.target.value })
              }
              placeholder="Email"
              className="w-full border p-2 rounded"
            />

            <input
              type="text"
              value={editData.contact}
              onChange={(e) =>
                setEditData({ ...editData, contact: e.target.value })
              }
              placeholder="Contact"
              className="w-full border p-2 rounded"
            />

            <input
              type="number"
              value={editData.fees}
              onChange={(e) =>
                setEditData({ ...editData, fees: e.target.value })
              }
              placeholder="Fees"
              className="w-full border p-2 rounded"
            />

            <div className="flex justify-between mt-4">
              <button
                onClick={() => setShowModal(false)}
                className="px-4 py-2 bg-gray-500 text-white rounded"
              >
                Cancel
              </button>

              <button
                onClick={handleUpdate}
                className="px-4 py-2 bg-blue-600 text-white rounded"
              >
                Update
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
