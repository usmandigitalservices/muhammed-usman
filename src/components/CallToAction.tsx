"use client"
import HelixImage from '../assets/images/helix2.png'
import EmojiImage from '../assets/images/emojistar.png'
import Image from 'next/image';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef, useState } from 'react';
import { getSupabase } from '../lib/supabase';

export const CallToAction = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end end"]
  })

  const translateY = useTransform(scrollYProgress, [0, 1], [50, -50]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setStatus('loading');

    const client = getSupabase();
    if (!client) {
      setStatus('error');
      return;
    }

    const { error } = await client
      .from('emails')
      .insert([{ email }]);

    if (error) {
      console.error('Supabase error:', error.message, error.details);
      setStatus('error');
    } else {
      setStatus('success');
      setEmail('');
    }
  };
  
  return (
    <div className="bg-black text-white py-[72px] sm:py-24" ref={containerRef}>
      
      <div className="container max-w-xl relative">
      <motion.div style={{translateY}}>
      <Image src={HelixImage} alt="helix" className="absolute top-6 left-[calc(100%+36px)]" />
      </motion.div>
      <motion.div style={{translateY}}>
       
      <Image src={EmojiImage} alt="emoji" className="absolute -top-[120px] right-[calc(100%+30px)]" />
      </motion.div>
       

        <h2 className="font-bold text-5xl sm:text-6xl tracking-tighter">Let&apos;s Work Together</h2>
        <p className="text-xl text-white/70  mt-5">Have a project in mind or just want to chat about tech? I&apos;m always excited to connect with fellow engineers and discuss new opportunities.</p>
        <form onSubmit={handleSubmit} className="mt-10 flex flex-col gap-2.5 max-w-sm mx-auto sm:flex-row">
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="your@email.com"
            className="h-12 bg-white/20 rounded-lg px-5 font-medium placeholder:text-[#9CA3AF] sm:flex-1"
          />
          <button
            type="submit"
            disabled={status === 'loading'}
            className="bg-white text-black h-12 rounded-lg px-5 disabled:opacity-50"
          >
            {status === 'loading' ? 'Sending...' : 'Contact Me'}
          </button>
        </form>
        {status === 'success' && (
          <p className="text-emerald-400 text-sm mt-3 text-center">Thanks for reaching out! I&apos;ll get back to you soon.</p>
        )}
        {status === 'error' && (
          <p className="text-red-400 text-sm mt-3 text-center">Something went wrong. Please check your connection and try again.</p>
        )}
      </div>


    </div>
  )
};
