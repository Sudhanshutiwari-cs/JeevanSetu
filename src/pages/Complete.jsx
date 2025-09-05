import React, { useState, useEffect } from "react";
import { supabase } from "../supabaseClient";
import { useNavigate } from "react-router-dom";

export default function CompleteProfile() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [formData, setFormData] = useState({
    firstName: "",
    middleName: "",
    lastName: "",
    dob: "",
    age: "",
    month: "",
    gender: "",
    addressLine1: "",
    state: "",
    district: "",
    city: "",
    block: "",
    postalCode: "",
    hasDisabilities: ""
  });

  useEffect(() => {
    const getUser = async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (user) {
        setUser(user);
      }
    };
    getUser();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSave = async (e) => {
    e.preventDefault();

    if (!user) return;

    const { error } = await supabase.from("profiles").upsert({
      id: user.id, // links profile to auth user
      email: user.email, // auto-filled from auth
      first_name: formData.firstName,
      middle_name: formData.middleName,
      last_name: formData.lastName,
      dob: formData.dob,
      age: formData.age,
      month: formData.month,
      gender: formData.gender,
      address_line1: formData.addressLine1,
      state: formData.state,
      district: formData.district,
      city: formData.city,
      block: formData.block,
      postal_code: formData.postalCode,
      has_disabilities: formData.hasDisabilities,
    });

    if (error) {
      alert(error.message);
    } else {
      alert("Profile completed successfully!");
      navigate("/dashboard"); // redirect after saving
    }
  };

  return (
    <form onSubmit={handleSave} className="p-4 space-y-3">
      <input type="text" name="firstName" placeholder="First Name"
        value={formData.firstName} onChange={handleChange} className="border p-2 w-full" />
      <input type="text" name="middleName" placeholder="Middle Name"
        value={formData.middleName} onChange={handleChange} className="border p-2 w-full" />
      <input type="text" name="lastName" placeholder="Last Name"
        value={formData.lastName} onChange={handleChange} className="border p-2 w-full" />
      <input type="date" name="dob" value={formData.dob}
        onChange={handleChange} className="border p-2 w-full" />
      <input type="number" name="age" placeholder="Age"
        value={formData.age} onChange={handleChange} className="border p-2 w-full" />
      <input type="text" name="month" placeholder="Birth Month"
        value={formData.month} onChange={handleChange} className="border p-2 w-full" />
      <select name="gender" value={formData.gender}
        onChange={handleChange} className="border p-2 w-full">
        <option value="">Select Gender</option>
        <option value="male">Male</option>
        <option value="female">Female</option>
        <option value="other">Other</option>
      </select>
      <input type="text" name="addressLine1" placeholder="Address Line 1"
        value={formData.addressLine1} onChange={handleChange} className="border p-2 w-full" />
      <input type="text" name="state" placeholder="State"
        value={formData.state} onChange={handleChange} className="border p-2 w-full" />
      <input type="text" name="district" placeholder="District"
        value={formData.district} onChange={handleChange} className="border p-2 w-full" />
      <input type="text" name="city" placeholder="City"
        value={formData.city} onChange={handleChange} className="border p-2 w-full" />
      <input type="text" name="block" placeholder="Block"
        value={formData.block} onChange={handleChange} className="border p-2 w-full" />
      <input type="text" name="postalCode" placeholder="Postal Code"
        value={formData.postalCode} onChange={handleChange} className="border p-2 w-full" />
      <input type="text" name="hasDisabilities" placeholder="Has Disabilities (yes/no)"
        value={formData.hasDisabilities} onChange={handleChange} className="border p-2 w-full" />

      <button type="submit" className="bg-green-500 text-white p-2 w-full">
        Save Profile
      </button>
    </form>
  );
}
