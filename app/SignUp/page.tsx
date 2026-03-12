"use client"

import Footer from '@/components/general/Footer'
import Header from '@/components/general/Header'
import Image from 'next/image'
import React from 'react'
import Link from 'next/link'
import { useState } from 'react'
import { supabase } from '@/lib/supabase'
import { useRouter } from 'next/navigation'

const SignUp = () => {

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

    const router = useRouter();

    const handleSignUp = async (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();

      const { data, error: authError } = await supabase.auth.signUp({
          email,
          password,
      });
  
      if (authError) {
          console.error('Ошибка Auth:', authError.message);
          return;
      }
  
      if (data?.user) {
          console.log('Пользователь создан в Auth, ID:', data.user.id);
           const { error: dbError } = await supabase
              .from('profiles')
              .insert([
                  { 
                      id: data.user.id, 
                      username: name, 
                      email: email 
                  }
              ]);
  
          if (dbError) {
              console.error('Ошибка вставки в БД:', dbError);
          } else {
              console.log('Успех! Данные в таблице profiles.');
              router.push('Login');
          }
      }
  };

  return (
    <div>
      <Header></Header>

      <div className='pt-15 pb-30 md:pr-40 pr-10 flex items-center'>
        <div className='lg:block hidden'>
          <Image src ="/img/signUp/Side Image (1).png" alt="картинка" width={805} height={781}>

          </Image>
        </div>
        <div className='pl-10 md:pl-32 w-full lg:max-w-135 '>
           <h1 className='text-4xl'>Log in to Exclusive</h1>
           <div className='pt-6'>
              <span>Enter your details below</span>
            </div>
        <form className='flex flex-col pt-12' onSubmit={handleSignUp}>
          <div className='border-b-2 pb-2'>
            <input 
            id="name" 
            name="name" 
            placeholder='Name' 
            className='w-full outline-none' 
            value={name} 
            onChange={(e) => setName(e.target.value)}>
              
            </input>
          </div>
          <div className='border-b-2 pb-2 pt-6'>
            <input 
              id="email" 
              name="email" 
              type="email" 
              placeholder='email' 
              className='w-full outline-none' 
              value={email} 
              onChange={(e) => setEmail(e.target.value)} >

            </input>
          </div>
          <div className='border-b-2 pb-2 pt-6'>
            <input id="password" 
              name="password" 
              type="password" 
              placeholder='Password' 
              className='w-full outline-none' 
              value={password} 
              onChange={(e) => setPassword(e.target.value)}>

            </input>
          </div>
          <div className='mt-10 flex flex-col items-center'>
            <button  className=' mb-4 bg-orange-300 px-12 py-3 w-full cursor-pointer'>Сreate Account</button>
        
            <Link href="/Login" className='pt-8'> allready have an accaunt?</Link>
          </div>
        </form>
        </div>
      </div>

      <Footer></Footer>
    </div>
  )
}

export default SignUp 
