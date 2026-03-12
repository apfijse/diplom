"use client";

import { useState } from "react";
import { createClient } from "@/utils/supabase/client";
import { Profile } from "@/lib/interfaces";
import ProfilePassword from "./passwordBtn";

interface ProfileFormProps {
  profile: Profile;
  userEmail: string;
  type: 'profile' | 'address';
}

export default function ProfileForm({ profile, userEmail, type }: ProfileFormProps) {
  const supabase = createClient();
  const [loading, setLoading] = useState(false);
  const [phoneError, setPhoneError] = useState("");
  

  const [formData, setFormData] = useState({
    firstName: profile.firstName || "",
    lastName: profile.lastName || "",
    email: profile.email || userEmail,
    phone: profile.phone || "",
    streetAddress: profile.streetAddress || "",
    city: profile.town || "",
    apartment: profile.apartment || "",
    companyName: profile.companyName || "",
  });


  const [originalData] = useState(formData);


  const validatePhone = (phone: string): boolean => {
    if (phone === '') return true; 
    
    for (let i = 0; i < phone.length; i++) {
      const char = phone[i];
      if (!(char >= '0' && char <= '9') && char !== '+') {
        return false; 
      }
    }
    return true;
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    
    if (value === '' || validatePhone(value)) {
      setFormData({...formData, phone: value});
      setPhoneError('');
    } else {
      setPhoneError('Телефон может содержать только цифры и символ "+"');
    }
  };

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleCancel = () => {
    setFormData(originalData);
    setPhoneError('');
  };

  const handleSave = async () => {
    if (!validatePhone(formData.phone)) {
      setPhoneError('Телефон может содержать только цифры и символ "+"');
      return;
    }

    setLoading(true);
    
    const updates: Partial<Profile> = {}; 
    
    if (type === 'profile') {
      updates.firstName = formData.firstName;
      updates.lastName = formData.lastName;
      updates.phone = formData.phone;
      updates.email = formData.email;
    } else {
      updates.streetAddress = formData.streetAddress;
      updates.town = formData.city;
      updates.apartment = formData.apartment;
      updates.companyName = formData.companyName;
    }

    const { error } = await supabase
      .from('profiles')
      .update(updates)
      .eq('id', profile.id);

    setLoading(false);

    if (error) {
      alert("Ошибка при сохранении: " + error.message);
    } else {
      alert("Данные успешно сохранены!");
      Object.assign(originalData, formData);
    }
  };

  if (type === 'profile') {
    return (
      <div className="space-y-6">
        <h2 className="text-2xl font-semibold text-[#DB4444] mb-6">Edit Your Profile</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <span className="block text-sm font-medium text-gray-700 mb-2">First Name</span>
            <div className="bg-[#F5F5F5] rounded-lg px-4 py-3">
              <input 
                value={formData.firstName}
                onChange={(e) => handleChange('firstName', e.target.value)}
                className="w-full bg-transparent outline-none"
                placeholder="First Name"
              />
            </div>
          </div>
          <div>
            <span className="block text-sm font-medium text-gray-700 mb-2">Last Name</span>
            <div className="bg-[#F5F5F5] rounded-lg px-4 py-3">
              <input 
                value={formData.lastName}
                onChange={(e) => handleChange('lastName', e.target.value)}
                className="w-full bg-transparent outline-none"
                placeholder="Last Name"
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <span className="block text-sm font-medium text-gray-700 mb-2">Email</span>
            <div className="bg-[#F5F5F5] rounded-lg px-4 py-3">
              <input 
                value={formData.email}
                onChange={(e) => handleChange('email', e.target.value)}
                className="w-full bg-transparent outline-none"
                placeholder="Email"
                type="email"
              />
            </div>
          </div>
          <div>
            <span className="block text-sm font-medium text-gray-700 mb-2">Phone</span>
            <div className="bg-[#F5F5F5] rounded-lg px-4 py-3">
              <input 
                value={formData.phone}
                onChange={handlePhoneChange}
                className={`w-full bg-transparent outline-none ${phoneError ? 'border-red-500' : ''}`}
                placeholder="Phone"
                type="tel"
              />
            </div>
            {phoneError && (
              <p className="text-xs text-red-500 mt-1">{phoneError}</p>
            )}
          </div>
        </div>

        <div className="border-t border-gray-200 my-8"></div>
        
        <ProfilePassword email={formData.email} />

        <div className="flex justify-end gap-4 mt-8">
          <button 
            onClick={handleCancel}
            className="cursor-pointer px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
          >
            Cancel
          </button>
          <button 
            onClick={handleSave}
            disabled={loading}
            className="cursor-pointer px-6 py-2 bg-[#DB4444] text-white rounded-lg hover:bg-red-600 transition-colors disabled:opacity-50"
          >
            {loading ? "Saving..." : "Save Changes"}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-semibold text-[#DB4444] mb-6">Address Book</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <span className="block text-sm font-medium text-gray-700 mb-2">Street Address</span>
          <div className="bg-[#F5F5F5] rounded-lg px-4 py-3">
            <input 
              value={formData.streetAddress}
              onChange={(e) => handleChange('streetAddress', e.target.value)}
              className="w-full bg-transparent outline-none"
              placeholder="Street Address"
            />
          </div>
        </div>
        <div>
          <span className="block text-sm font-medium text-gray-700 mb-2">City</span>
          <div className="bg-[#F5F5F5] rounded-lg px-4 py-3">
            <input 
              value={formData.city}
              onChange={(e) => handleChange('city', e.target.value)}
              className="w-full bg-transparent outline-none"
              placeholder="City"
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <span className="block text-sm font-medium text-gray-700 mb-2">Apartment</span>
          <div className="bg-[#F5F5F5] rounded-lg px-4 py-3">
            <input 
              value={formData.apartment}
              onChange={(e) => handleChange('apartment', e.target.value)}
              className="w-full bg-transparent outline-none"
              placeholder="Apartment"
            />
          </div>
        </div>
        <div>
          <span className="block text-sm font-medium text-gray-700 mb-2">Company</span>
          <div className="bg-[#F5F5F5] rounded-lg px-4 py-3">
            <input 
              value={formData.companyName}
              onChange={(e) => handleChange('companyName', e.target.value)}
              className="w-full bg-transparent outline-none"
              placeholder="Company Name"
            />
          </div>
        </div>
      </div>

      <div className="flex justify-end gap-4 mt-8">
        <button 
          onClick={handleCancel}
          className="cursor-pointer px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
        >
          Cancel
        </button>
        <button 
          onClick={handleSave}
          disabled={loading}
          className="cursor-pointer px-6 py-2 bg-[#DB4444] text-white rounded-lg hover:bg-red-600 transition-colors disabled:opacity-50"
        >
          {loading ? "Saving..." : "Save Changes"}
        </button>
      </div>
    </div>
  );
}