"use client"

import Header from '@/components/general/Header'
import Image from "next/image";
import Footer from '@/components/general/Footer';
import { useState } from 'react';
import { createClient } from '@/utils/supabase/client';

export default function Contacts  () {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [phoneError, setPhoneError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const supabase = createClient();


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


  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    

    setIsLoading(true);

    try {
      const { error } = await supabase
        .from('contacts')
        .insert([
          {
            name: formData.name,
            email: formData.email,
            phone: formData.phone,
            message: formData.message,
            created_at: new Date().toISOString()
          }
        ]);

      if (error) throw error;

      alert('Сообщение успешно отправлено!');
      setFormData({ name: '', email: '', phone: '', message: '' });
      setPhoneError('');
    } catch (error) {
      console.error('Ошибка при отправке:', error);
      alert('Произошла ошибка при отправке сообщения');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1 px-4 md:px-15 xl:px-35 py-10">
        <div className="max-w-7xl mx-auto">
          <nav className="text-sm text-gray-500 mb-8 flex gap-4">
            <span>Home</span>
            <span>/</span>
            <span className="text-black">Contacts</span>
          </nav>

          <div className="flex flex-col lg:flex-row gap-8 lg:gap-16">
            <div className="">
              <div className="bg-white rounded-sm shadow-md p-6 md:p-8">
                <div className="flex flex-col">
                  <div className="flex items-center gap-4">
                    <div className="bg-[#DB4444] rounded-full w-12 h-12 flex justify-center items-center shrink-0">
                      <Image src="/img/icons/Contacts/Vector (2).svg" alt='telephone' width={24} height={24} />
                    </div>
                    <span className="font-medium text-lg">Call To Us</span>
                  </div>
                  <div className="mt-6 space-y-3 ">
                    <p>We are available 24/7, 7 days a week.</p>
                    <p className="font-medium ">Phone: +8801611112222</p>
                  </div>
                </div>

                <div className="border-b border-gray-200 my-8"></div>

                <div className="flex flex-col">
                  <div className="flex items-center gap-4">
                    <div className="bg-[#DB4444] rounded-full w-12 h-12 flex justify-center items-center shrink-0">
                      <Image src="/img/icons/Contacts/Vector (3).svg" alt='email' width={24} height={24} />
                    </div>
                    <span className="font-medium text-lg">Write To US</span>
                  </div>
                  <div className="mt-6 space-y-3">
                    <p>Fill out our form and we will contact you within 24 hours.</p>
                    <div className="space-y-1">
                      <p className="font-medium text-black">Emails: customer@exclusive.com</p>
                      <p className="font-medium text-black">Emails: support@exclusive.com</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div >
              <form onSubmit={handleSubmit} className="bg-white rounded-sm shadow-md p-6 md:p-8">
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <input
                        type="text"
                        placeholder="Your Name *"
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                        required
                        className="w-full px-4 py-3 bg-[#F5F5F5] rounded-lg outline-none border-2 border-transparent focus:border-black transition-all"
                      />
                    </div>
                    <div>
                      <input
                        type="email"
                        placeholder="Your Email *"
                        value={formData.email}
                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                        required
                        className="w-full px-4 py-3 bg-[#F5F5F5] rounded-lg outline-none border-2 border-transparent focus:border-black transition-all"
                      />
                    </div>
                    <div>
                      <input
                        type="tel"
                        placeholder="Your Phone *"
                        value={formData.phone}
                        onChange={handlePhoneChange}
                        required
                        className={`w-full px-4 py-3 bg-[#F5F5F5] rounded-lg outline-none border-2 border-transparent focus:border-black transition-all ${
                          phoneError 
                            ? 'border-red-300 focus:border-black' 
                            : 'border-transparent focus:border-black'
                        }`}
                      />
                      {phoneError && (
                        <p className="text-xs text-red-500 mt-1">{phoneError}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <textarea
                      placeholder="Your Message"
                      value={formData.message}
                      onChange={(e) => setFormData({...formData, message: e.target.value})}
                      rows={6}
                      required
                      className="w-full px-4 py-3 bg-[#F5F5F5] rounded-lg outline-none border-2 border-transparent focus:border-black transition-all resize-none align-top"
                    />
                  </div>

                  <div className="flex justify-end">
                    <button
                      type="submit"
                      disabled={isLoading}
                      className="px-8 py-3 bg-[#DB4444] text-white rounded-lg hover:bg-[#c23333] transition-colors disabled:opacity-50 disabled:cursor-not-allowed font-medium"
                    >
                      {isLoading ? 'Отправка...' : 'Send Message'}
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
