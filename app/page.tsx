"use client"

import React, { useEffect, useState } from 'react'
import Image from "next/image";
import logo from "../public/logo.png"
import Link from 'next/link';

export default function Home() {

  const [gen, setgen] = useState("")
  const [mode, setmode] = useState("")

  const [activeSubject, setActiveSubject] = useState("")
  const [activeStyle, setActiveStyle] = useState("")
  const [activeColor, setActiveColor] = useState("")
  const [activeMood, setActiveMood] = useState("")
  const [activeLighting, setActiveLighting] = useState("")
  const [activeCamera, setActiveCamera] = useState("")

  const [savedPrompt, setSavedPrompt] = useState("")

  useEffect(() => {
  const saved = localStorage.getItem("prompt")
  if (saved) setSavedPrompt(saved)
}, [])

  const btnClass = (activeState:string, value:string ) =>
    `border px-3 py-1 rounded-lg transition-colors duration-200 ${
      activeState === value
        ? 'bg-[#708238] border-[#708238] text-black font-bold'
        : 'border-[#708238] text-[#708238] hover:bg-[#708238]/20'
    }`

  const handleTag = (setter:any, activeStateSetter:any, currentActive:any, value:any, label:any) => {
    if (currentActive === value) {
      // Agar qayta bossa — olib tashlash
      setgen(prev => prev.replace(` ${value}`, '').trim())
      activeStateSetter("")
    } else {
      if (currentActive) {
        setgen(prev => prev.replace(` ${currentActive}`, '').trim())
      }
      setter((prev:string) => (prev ? prev + ` ${value}` : value))
      activeStateSetter(value)
    }
  }

  return (
    <div>
      <div className='bg-black min-h-screen'>

      <header className='sticky top-0 z-50 border-b border-b-[#708238] h-30 p-5 flex justify-between bg-black'>
        <Image width={110} src={logo} alt="" />
        <Link className='text-white font-black m-5' href={"/ai"}><span className='text-[#708238]'>Ai</span> tools</Link>
      </header>

      <main className='p-5'>

        <div className='flex justify-between'>

          <div>

            <div className='w-150 h-30 p-9 rounded-2xl border border-[#708238] mt-5 bg-[#0a0a0a]'>
              <h1 className='text-white text-3xl font-black'>
                AI Image <span className='text-[#708238]'>Prompt Builder</span>
              </h1>
              <h1 className='text-gray-700'>
                Select options or type custom values. Your prompt auto-generates below.
              </h1>
            </div>

            <div className='flex justify-between w-200'>

              {/* Subject */}
              <div className='w-90 h-70 rounded-2xl border border-[#708238] bg-[#0a0a0a] mt-5 p-5'>
                <h1 className='text-white'><span className='text-[#708238]'>◈</span>Subject</h1>
                <input
                  className='w-full bg-[#1d1d1d] rounded-[8px] border-2 border-transparent focus:border-[#708238] outline-none p-2 mt-2 text-white'
                  placeholder='Enter subject'
                  type="text"
                />
                <div className='flex gap-2 mt-4 flex-wrap'>
                  {[["human", "Human"], ["animal", "Animal"], ["robot", "Robot"]].map(([val, label]) => (
                    <button
                      key={val}
                      onClick={() => handleTag(setgen, setActiveSubject, activeSubject, val, label)}
                      className={btnClass(activeSubject, val)}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Style */}
              <div className='w-90 h-70 rounded-2xl border border-[#708238] bg-[#0a0a0a] mt-5 p-5'>
                <h1 className='text-white'><span className='text-[#708238]'>◈</span>Style</h1>
                <input
                  className='w-full bg-[#1d1d1d] rounded-[8px] border-2 border-transparent focus:border-[#708238] outline-none p-2 mt-2 text-white'
                  placeholder='Enter style'
                  type="text"
                />
                <div className='flex gap-2 mt-4 flex-wrap'>
                  {[["anime", "Anime"], ["realistic", "Realistic"], ["cyberpunk", "Cyberpunk"]].map(([val, label]) => (
                    <button
                      key={val}
                      onClick={() => handleTag(setgen, setActiveStyle, activeStyle, val, label)}
                      className={btnClass(activeStyle, val)}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>

            </div>

            <div className='flex justify-between w-200'>

              <div className='w-90 h-70 rounded-2xl border border-[#708238] bg-[#0a0a0a] mt-5 p-5'>
                <h1 className='text-white'><span className='text-[#708238]'>◈</span>Color</h1>
                <input
                  className='w-full bg-[#1d1d1d] rounded-[8px] border-2 border-transparent focus:border-[#708238] outline-none p-2 mt-2 text-white'
                  placeholder='Enter colors'
                  type="text"
                />
                <div className='flex gap-2 mt-4 flex-wrap'>
                  {[["neon", "Neon"], ["dark", "Dark"], ["pastel", "Pastel"]].map(([val, label]) => (
                    <button
                      key={val}
                      onClick={() => handleTag(setgen, setActiveColor, activeColor, val, label)}
                      className={btnClass(activeColor, val)}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>

              <div className='w-90 h-70 rounded-2xl border border-[#708238] bg-[#0a0a0a] mt-5 p-5'>
                <h1 className='text-white'><span className='text-[#708238]'>◈</span>MOOD</h1>
                <input
                  className='w-full bg-[#1d1d1d] rounded-[8px] border-2 border-transparent focus:border-[#708238] outline-none p-2 mt-2 text-white'
                  placeholder='Enter mood'
                  type="text"
                />
                <div className='flex gap-2 mt-4 flex-wrap'>
                  {[["epic", "Epic"], ["calm", "Calm"], ["horror", "Horror"]].map(([val, label]) => (
                    <button
                      key={val}
                      onClick={() => handleTag(setgen, setActiveMood, activeMood, val, label)}
                      className={btnClass(activeMood, val)}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>

            </div>

            <div className='flex justify-between w-200'>

              <div className='w-90 h-70 rounded-2xl border border-[#708238] bg-[#0a0a0a] mt-5 p-5'>
                <h1 className='text-white'><span className='text-[#708238]'>◈</span>Lighting</h1>
                <input
                  className='w-full bg-[#1d1d1d] rounded-[8px] border-2 border-transparent focus:border-[#708238] outline-none p-2 mt-2 text-white'
                  placeholder='Enter lighting'
                  type="text"
                />
                <div className='flex gap-2 mt-4 flex-wrap'>
                  {[["soft", "Soft"], ["cinematic", "Cinematic"], ["neon light", "Neon"]].map(([val, label]) => (
                    <button
                      key={val}
                      onClick={() => handleTag(setgen, setActiveLighting, activeLighting, val, label)}
                      className={btnClass(activeLighting, val)}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>

              <div className='w-90 h-70 rounded-2xl border border-[#708238] bg-[#0a0a0a] mt-5 p-5'>
                <h1 className='text-white'><span className='text-[#708238]'>◈</span>Camera</h1>
                <input
                  className='w-full bg-[#1d1d1d] rounded-[8px] border-2 border-transparent focus:border-[#708238] outline-none p-2 mt-2 text-white'
                  placeholder='Enter camera'
                  type="text"
                />
                <div className='flex gap-2 mt-4 flex-wrap'>
                  {[["wide angle", "Wide angle"], ["worm eye", "Worm's eye"], ["drone shot", "Drone shot"]].map(([val, label]) => (
                    <button
                      key={val}
                      onClick={() => handleTag(setgen, setActiveCamera, activeCamera, val, label)}
                      className={btnClass(activeCamera, val)}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>

            </div>

          </div>

          <div className='w-90 h-screen rounded-2xl border border-[#708238] mt-5 p-5 bg-[#0a0a0a] sticky top-32'>
            <h1 className='text-3xl font-black text-[#708238]'>HISTORY</h1>
            <input
              className='w-full bg-[#1d1d1d] rounded-[8px] border-2 border-transparent focus:border-[#708238] outline-none p-2 text-white mt-3'
              placeholder='search history'
              type="text"
            />
            <div className='w-full h-13 rounded-2xl p-2 mt-5 border border-[#708238]'>
              <div className='text-white mt-2'>
              {savedPrompt}
            </div>
            </div>
          </div>

        </div>

        <div className='w-200 h-40 rounded-2xl border border-[#708238] bg-[#0a0a0a] mt-5 p-5'>
          <div className='flex justify-between'>
            <h1 className='text-[#708238]'>✦ Generated Prompt</h1>
            <div className='flex gap-1'>
              <button onClick={() => { navigator.clipboard.writeText(gen) }} className="w-20 h-10 rounded-2xl border border-[#708238] text-[#708238]">COPY</button>
              <button onClick={() => {
  localStorage.setItem("prompt", gen)
  setSavedPrompt(gen)
}}  className="w-20 h-10 rounded-2xl border border-[#708238] text-[#708238]">SAVE</button>
            </div>
          </div>
          <h1 className='text-white'>{gen}</h1>
        </div>

      </main>

      <footer className="border-t border-[#708238]/30 mt-16 py-8 px-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        
        {/* Logo */}
        <div className="flex items-center gap-2">
          <span className="text-[#708238] font-bold text-xl tracking-widest">OZONG</span>
        </div>

        {/* Links */}
        <div className="flex gap-6 text-sm text-gray-400">
          <Link href={"ai"} className="hover:text-[#708238] transition-colors">AI Tools</Link>
          <Link href={"contact"} className="hover:text-[#708238] transition-colors">Contact</Link>
        </div>

        {/* Copyright */}
        <p className="text-gray-600 text-sm">
          © {new Date().getFullYear()} <span className="text-[#708238]">OZONG</span>. All rights reserved.
        </p>

      </div>
    </footer>
    </div>
    </div>
  );
}