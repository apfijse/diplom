"use client"

import Footer from '@/components/general/Footer'
import Header from '@/components/general/Header'
import Image from 'next/image'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { createClient } from '@/utils/supabase/client'
import React, { useState } from 'react'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [resetEmail, setResetEmail] = useState('')
  const [showResetForm, setShowResetForm] = useState(false)
  const [resetMessage, setResetMessage] = useState('')
  const [resetError, setResetError] = useState('')
  const [loading, setLoading] = useState(false)

  const router = useRouter()
  const supabase = createClient()

  const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    })

    if (error) {
      console.error('Ошибка входа:', error.message)
      alert('Неверный email или пароль')
    } else {
      router.push('/')
    }
  }

  const handleForgotPassword = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setResetError('')
    setResetMessage('')

    if (!resetEmail) {
      setResetError('Введите email')
      setLoading(false)
      return
    }

    try {
      const { error } = await supabase.auth.resetPasswordForEmail(resetEmail, {
        redirectTo: `${window.location.origin}/auth/update-password`,
      })

      if (error) throw error

      setResetMessage('Проверьте вашу почту! Ссылка для сброса пароля отправлена.')
      setTimeout(() => {
        setShowResetForm(false)
        setResetEmail('')
        setResetMessage('')
      }, 3000)
    } catch (err: any) {
      setResetError(err.message || 'Ошибка при отправке запроса')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div>
      <Header />

      <div className='pt-15 pb-30 md:pr-40 pr-10 flex items-center '>
        <div className='lg:block hidden'>
          <Image src="/img/signUp/Side Image (1).png" alt="картинка" width={805} height={781} />
        </div>
        
        <div className='pl-10 md:pl-32 w-full lg:max-w-135 '>
          {!showResetForm ? (
            <div>
              <h1 className='text-4xl'>Log in to Exclusive</h1>
              <div className='pt-6'>
                <span>Enter your details below</span>
              </div>
              
              <form className='flex flex-col pt-12' onSubmit={handleLogin}>
                <div className='border-b-2 pb-2'>
                  <input 
                    id="email" 
                    name="email" 
                    type="email" 
                    placeholder='Email or Phone Number' 
                    className='w-full outline-none' 
                    value={email} 
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
                
                <div className='border-b-2 pb-2 pt-6'>
                  <input 
                    id="password" 
                    name="password" 
                    type="password" 
                    placeholder='Password' 
                    className='w-full outline-none' 
                    value={password} 
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </div>
                
                <div className='mt-10 flex justify-between items-center flex-col gap-4 lg:flex-row'>
                  <button 
                    type="submit"
                    className="bg-[#DB4444] text-white px-12 py-3 rounded cursor-pointer transition duration-700 hover:bg-red-600"
                  >
                    Log in
                  </button>
                  
                  <button 
                    type="button"
                    onClick={() => setShowResetForm(true)}
                    className='text-red-400 cursor-pointer'
                  >
                    Forget Password?
                  </button>
                  
                  <Link href="/SignUp" className=''>
                    Sign Up
                  </Link>
                </div>
              </form>
            </div>
          ) : (
            <div>
              <h1 className='text-4xl'>Reset Password</h1>
              <div className='pt-6'>
                <span>Enter your email to receive reset instructions</span>
              </div>

              {resetMessage && (
                <div className='mt-4 p-3 bg-green-100 text-green-700 rounded-lg'>
                  {resetMessage}
                </div>
              )}

              {resetError && (
                <div className='mt-4 p-3 bg-red-100 text-red-700 rounded-lg'>
                  {resetError}
                </div>
              )}

              <form className='flex flex-col pt-12' onSubmit={handleForgotPassword}>
              <div className='relative border-b-2 border-gray-300 '>
              <input 
                type="email"
                placeholder='Your Email' 
                className='w-full outline-none py-2 bg-transparent placeholder-gray-400 focus:placeholder-transparent' 
                value={resetEmail}
                onChange={(e) => setResetEmail(e.target.value)}
                required
              />
             
            </div>

                <div className='mt-10 flex justify-between items-center gap-4'>
                  <button 
                    type="submit"
                    disabled={loading}
                    className="bg-[#DB4444] text-white px-12 py-3 rounded cursor-pointer transition duration-700 hover:bg-red-600 disabled:opacity-50"
                  >
                    {loading ? 'Sending...' : 'Send Reset Link'}
                  </button>
                  
                  <button 
                    type="button"
                    onClick={() => {
                      setShowResetForm(false)
                      setResetEmail('')
                      setResetMessage('')
                      setResetError('')
                    }}
                    className='text-gray-500 hover:underline'
                  >
                    Back to Login
                  </button>
                </div>
              </form>
            </div>
          )}
        </div>
      </div>

      <Footer />
    </div>
  )
}