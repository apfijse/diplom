'use client';

import { useState, useEffect } from "react";
import { createClient } from "@/utils/supabase/client"; 

export default function ProfilePassword({ email }: { email: string }) {
  const supabase = createClient();
  const [loading, setLoading] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [currentPassword, setCurrentPassword] = useState("");

  
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    setCurrentPassword("");
    setNewPassword("");
    setConfirmPassword("");
  }, []);

  const handleChangePassword = async () => {
    setError("");
    

    if (!currentPassword) {
      setError("Введите текущий пароль");
      return;
    }
    if (!newPassword) {
      setError("Введите новый пароль");
      return;
    }
    if (newPassword.length < 6) {
      setError("Пароль должен быть не менее 6 символов");
      return;
    }
    if (newPassword !== confirmPassword) {
      setError("Новый пароль и подтверждение не совпадают");
      return;
    }


    setLoading(true);

    try {
      const { error: signInError } = await supabase.auth.signInWithPassword({
        email,
        password: currentPassword,
      });

      if (signInError) {
        setError("Неверный текущий пароль");
        setLoading(false);
        return;
      }

      const { error: updateError } = await supabase.auth.updateUser({
        password: newPassword
      });

      if (updateError) {
        setError(updateError.message);
      } else {
        alert("Пароль успешно изменен!");
        setShowForm(false);
        resetForm();
      }
    } catch (err) {
      setError("Произошла ошибка");
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setCurrentPassword("");

    setNewPassword("");
    setConfirmPassword("");
    setError("");
  };

  const handleCancel = () => {
    setShowForm(false);
    resetForm();
  };

  if (!showForm) {
    return (
      <button
        onClick={() => setShowForm(true)}
        className="cursor-pointer px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
      >
        Сменить пароль
      </button>
    );
  }

  return (
    <div className="flex flex-col gap-6 w-full">
      {error && (
        <div className="p-3 bg-red-100 text-[#DB4444] rounded-lg text-sm">
          {error}
        </div>
      )}

      <div className="flex flex-col gap-4">
        <input type="text " style={{ display: 'none' }} autoComplete="username" value={email} readOnly />
        <input type="password" style={{ display: 'none' }} autoComplete="current-password" />
        
        <div className='bg-[#F5F5F5] px-4 py-3'>
          <input 
            placeholder="Current Password" 
            type="password" 
            className='bg-transparent outline-none w-full'
            value={currentPassword}
            onChange={(e) => setCurrentPassword(e.target.value)}
            autoComplete="off"
            autoCorrect="off"
            autoCapitalize="off"
            spellCheck="false"
          />
        </div>
        <div className='bg-[#F5F5F5] px-4 py-3'>
          <input 
            placeholder="New Password" 
            type="password"
            className='bg-transparent outline-none w-full'
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            autoComplete="off"
            autoCorrect="off"
            autoCapitalize="off"
            spellCheck="false"
          />
        </div>
        <div className='bg-[#F5F5F5] px-4 py-3'>
          <input 
            placeholder="Confirm New Password" 
            type="password"
            className='bg-transparent outline-none w-full'
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            autoComplete="off"
            autoCorrect="off"
            autoCapitalize="off"
            spellCheck="false"
          />
        </div>
      </div>

      <div className=" w-full flex justify-end gap-8">
        <button className="cursor-pointer" type="button" onClick={handleCancel}>
          Cancel
        </button>
        <button 
          onClick={handleChangePassword}
          disabled={loading}
          className="cursor-pointer px-8 py-4 bg-[#DB4444] text-white rounded-sm disabled:opacity-50"
        >
          {loading ? "Загрузка..." : "Сохранить"}
        </button>
      </div>
    </div>
  );
}