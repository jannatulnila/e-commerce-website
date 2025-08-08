"use client";

import { useEffect, useState } from "react";
import toast from "react-hot-toast";

export default function Admins() {
  const [email, setEmail] = useState("");
  const [newRole, setNewRole] = useState("admin");
  const [admins, setAdmins] = useState([]);

  const updateRole = async () => {
    try {
      const res = await fetch("/api/users/set-role", {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, newRole }),
      });

      const data = await res.json();

      if (res.ok) {
        toast.success(data.message);
        fetchAdmins();
      } else {
        toast.error(data.error || "Failed to update role");
      }
    } catch (err) {
      toast.error("Something went wrong");
    }
  };

  const fetchAdmins = async () => {
    try {
      const res = await fetch("/api/users/admins");
      const data = await res.json();
      setAdmins(data.admins || []);
    } catch (err) {
      toast.error("Failed to fetch admins");
    }
  };

  useEffect(() => {
    fetchAdmins();
  }, []);

  return (
    <div className="p-6 max-w-3xl mx-auto bg-white rounded shadow space-y-6">
      <div>
        <h2 className="text-xl font-bold mb-4">Admin Role Manager</h2>
        <input
          type="email"
          placeholder="Enter user email"
          className="input input-bordered w-full mb-3"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <select
          className="select select-bordered w-full mb-3"
          value={newRole}
          onChange={(e) => setNewRole(e.target.value)}
        >
          <option value="admin">Make Admin</option>
          <option value="user">Remove Admin</option>
        </select>
        <button onClick={updateRole} className="btn btn-primary w-full">
          Update Role
        </button>
      </div>

      <div>
        <h3 className="text-lg font-semibold text-center border-t border-b mb-3">Current Admins</h3>
        <div className="overflow-x-auto">
          <table className="table table-zebra text-center gap-5 w-full">
            <thead>
              <tr>
                <th>No</th>
                <th>Image</th>
                <th>Name</th>
                <th>Email</th>

              </tr>
            </thead>
            <tbody className="gap-5">
              {admins.map((admin, index) => (
                <tr key={admin._id}>
                  <td>{index + 1}</td>
                  <td><div className="flex justify-center items-center">
                    <img src={admin?.image} alt="" className="w-10 h-10 rounded-full" />
                  </div></td>
                  <td>{admin.name || "N/A"}</td>
                  <td>{admin.email}</td>
                </tr>
              ))}
              {admins.length === 0 && (
                <tr>
                  <td colSpan={4} className="text-center py-4">
                    No admins found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
