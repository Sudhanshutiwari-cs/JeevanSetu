import React, { useState, useEffect } from 'react';
import './Css/PatientProfile.css';
import { supabase } from '../supabaseClient';
import { useNavigate } from 'react-router-dom';

const Complete = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({
    id: '',
    firstName: '',
    middleName: '',
    lastName: '',
    email: '',
    dob: '',
    age: '',
    month: '',
    gender: '',
    addressLine1: '',
    state: '',
    district: '',
    city: '',
    block: '',
    postalCode: '',
    hasDisabilities: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Load current session and any existing profile
  useEffect(() => {
    const load = async () => {
      try {
        const { data: userData, error: userError } = await supabase.auth.getUser();
        if (userError) throw userError;
        const user = userData?.user;
        if (!user) {
          navigate('/login');
          return;
        }
        // Try to fetch existing profile
        const { data: profile, error } = await supabase
          .from('profiles')
          .select('*')
          .eq('id', user.id)
          .single();
        if (!error && profile) {
          setFormData((prev) => ({
            ...prev,
            firstName: profile.first_name || '',
            middleName: profile.middle_name || '',
            lastName: profile.last_name || '',
            email: profile.email || user.email || '',
            dob: profile.dob || '',
            age: profile.age || '',
            month: profile.month || '',
            gender: profile.gender || '',
            addressLine1: profile.address_line1 || '',
            state: profile.state || '',
            district: profile.district || '',
            city: profile.city || '',
            block: profile.block || '',
            postalCode: profile.postal_code || '',
            hasDisabilities: profile.has_disabilities || '',
          }));
        } else {
          // Prefill email from auth if empty
          setFormData((prev) => ({ ...prev, email: user.email || '' }));
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const { data: userData, error: userError } = await supabase.auth.getUser();
      if (userError) throw userError;
      const user = userData?.user;
      if (!user) throw new Error('Please sign in to save your profile.');

      // Map form data to your DB columns (snake_case is typical in SQL)
      const payload = {
        id: formData.id || user.id || user.id, // assuming 'profiles.id' references auth.users.id
        first_name: formData.firstName,
        middle_name: formData.middleName || null,
        last_name: formData.lastName,
        email: formData.email || user.email,
        dob: formData.dob || null,
        age: formData.age ? Number(formData.age) : null,
        month: formData.month || null,
        gender: formData.gender || null,
        address_line1: formData.addressLine1 || null,
        state: formData.state || null,
        district: formData.district || null,
        city: formData.city || null,
        block: formData.block || null,
        postal_code: formData.postalCode || null,
        has_disabilities: formData.hasDisabilities || null,
        updated_at: new Date().toISOString(),
      };

      const { error } = await supabase
        .from('profiles')
        .upsert(payload, { onConflict: 'id' });

      if (error) throw error;
      alert('Profile information saved successfully!');
    } catch (err) {
      console.error(err);
      alert(err?.message || 'Failed to save profile. Please try again.');
    }
  };

  if (loading) {
    return (
      <div className="patient-profile-container">
        <div className="patient-form-card">
          <h1 className="form-title">Loading…</h1>
        </div>
      </div>
    );
  }

  return (
    <div className="patient-profile-container">
      <div className="patient-form-card">
        <h1 className="form-title">Complete Profile</h1>
        
        <form onSubmit={handleSubmit}>
          {/* Basic Info Section */}
          <div className="form-section">
            <h2>Basic Info</h2>
            
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="firstName">First Name *</label>
                <input
                  type="text"
                  id="firstName"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleChange}
                  required
                />
                <span className="error-message">First Name is required</span>
              </div>
            </div>
            
            <div className="form-row triple">
              <div className="form-group">
                <label htmlFor="dob">DOB *</label>
                <input
                  type="date"
                  id="dob"
                  name="dob"
                  value={formData.dob}
                  onChange={handleChange}
                  required
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="age">Age *</label>
                <input
                  type="number"
                  id="age"
                  name="age"
                  value={formData.age}
                  onChange={handleChange}
                  required
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="month">Month *</label>
                <select
                  id="month"
                  name="month"
                  value={formData.month}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select Month</option>
                  <option value="January">January</option>
                  <option value="February">February</option>
                  <option value="March">March</option>
                  <option value="April">April</option>
                  <option value="May">May</option>
                  <option value="June">June</option>
                  <option value="July">July</option>
                  <option value="August">August</option>
                  <option value="September">September</option>
                  <option value="October">October</option>
                  <option value="November">November</option>
                  <option value="December">December</option>
                </select>
              </div>
            </div>
            
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="middleName">Middle Name</label>
                <input
                  type="text"
                  id="middleName"
                  name="middleName"
                  value={formData.middleName}
                  onChange={handleChange}
                />
                <div className="phone-note">Middle Number: 9140048553</div>
              </div>
            </div>
            
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="lastName">Last Name *</label>
                <input
                  type="text"
                  id="lastName"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleChange}
                  required
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                />
              </div>
            </div>
            
            <div className="form-row">
              <div className="form-group">
                <label>Gender</label>
                <div className="radio-group">
                  <label className="radio-option">
                    <input
                      type="radio"
                      name="gender"
                      value="male"
                      checked={formData.gender === 'male'}
                      onChange={handleChange}
                    />
                    Male
                  </label>
                  <label className="radio-option">
                    <input
                      type="radio"
                      name="gender"
                      value="female"
                      checked={formData.gender === 'female'}
                      onChange={handleChange}
                    />
                    Female
                  </label>
                  <label className="radio-option">
                    <input
                      type="radio"
                      name="gender"
                      value="others"
                      checked={formData.gender === 'others'}
                      onChange={handleChange}
                    />
                    Others
                  </label>
                </div>
              </div>
            </div>
          </div>
          
          {/* Address Section */}
          <div className="form-section">
            <h2>Address</h2>
            
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="addressLine1">Address Line 1 *</label>
                <input
                  type="text"
                  id="addressLine1"
                  name="addressLine1"
                  value={formData.addressLine1}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>
            
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="state">State *</label>
                <input
                  type="text"
                  id="state"
                  name="state"
                  value={formData.state}
                  onChange={handleChange}
                  required
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="district">District *</label>
                <input
                  type="text"
                  id="district"
                  name="district"
                  value={formData.district}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>
            
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="city">City *</label>
                <input
                  type="text"
                  id="city"
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  required
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="block">Block</label>
                <input
                  type="text"
                  id="block"
                  name="block"
                  value={formData.block}
                  onChange={handleChange}
                />
              </div>
            </div>
            
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="postalCode">Postal Code *</label>
                <input
                  type="text"
                  id="postalCode"
                  name="postalCode"
                  value={formData.postalCode}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>
            
            <div className="form-row">
              <div className="form-group">
                <label>Do you have any disabilities? *</label>
                <div className="radio-group">
                  <label className="radio-option">
                    <input
                      type="radio"
                      name="hasDisabilities"
                      value="No"
                      checked={formData.hasDisabilities === 'No'}
                      onChange={handleChange}
                      required
                    />
                    no
                  </label>
                  <label className="radio-option">
                    <input
                      type="radio"
                      name="hasDisabilities"
                      value="Yes"
                      checked={formData.hasDisabilities === 'Yes'}
                      onChange={handleChange}
                    />
                    yes
                  </label>
                </div>
              </div>
            </div>
          </div>
          
          <button type="submit" className="submit-btn">Save</button>
        </form>
      </div>
    </div>
  );
};

export default Complete;