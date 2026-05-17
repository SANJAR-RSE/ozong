import React from 'react'
import Image from "next/image";
import logo from "../../public/logo.png"
import Link from 'next/link';


const pricingStyles = {
  paid: 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30',
  free: 'bg-green-500/20 text-green-400 border border-green-500/30',
  freepro: 'bg-zinc-700/60 text-zinc-300 border border-zinc-600/40',
  chatgpt: 'bg-emerald-600/30 text-emerald-300 border border-emerald-500/40',
}

function Ai() {
  return (
    <div className="bg-black min-h-screen px-4 py-8">
        <header className='sticky top-0 z-50 border-b border-b-[#708238] h-30 p-5 flex justify-between bg-black'>
        <Link href={"/"}><Image width={110} src={logo} alt=''/></Link>
        <Link className='text-white font-black m-5' href={"/ai"}><span className='text-[#708238]'>Ai</span> tools</Link>
      </header>
      <div className="max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">

        {/* 1 */}
        <div className="relative bg-zinc-900 border border-[#708238]/60 rounded-2xl p-5 flex flex-col gap-3">
          <span className="absolute top-3 right-3 text-[10px] font-bold px-2 py-0.5 rounded-full bg-orange-500/20 text-orange-400 border border-orange-500/40">
            🔥 POPULAR
          </span>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-zinc-800 rounded-xl flex items-center justify-center text-xl">🎨</div>
            <h3 className="text-white font-bold">Midjourney</h3>
          </div>

          <p className="text-zinc-400 text-sm">
            Eng mashhur AI rasm generatori. Yuqori sifatli, badiiy va fotorealistik rasmlar yaratadi.
          </p>

          <div className="flex flex-wrap gap-1.5">
            <span className="text-xs bg-zinc-800 text-zinc-400 px-2 py-0.5 rounded-md">Photorealistic</span>
            <span className="text-xs bg-zinc-800 text-zinc-400 px-2 py-0.5 rounded-md">Artistic</span>
            <span className="text-xs bg-zinc-800 text-zinc-400 px-2 py-0.5 rounded-md">HD</span>
          </div>

          <div className="flex items-center justify-between mt-1">
            <span className={`text-xs font-medium px-3 py-1 rounded-lg ${pricingStyles.paid}`}>
              Pullik
            </span>
            <a href="https://www.midjourney.com" target="_blank" rel="noopener noreferrer" className="bg-white text-black text-sm font-semibold px-4 py-1.5 rounded-lg">
              Ochish ↗
            </a>
          </div>
        </div>

        {/* 2 */}
        <div className="bg-zinc-900 border border-[#708238]/60 rounded-2xl p-5 flex flex-col gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-zinc-800 rounded-xl flex items-center justify-center text-xl">🖼️</div>
            <h3 className="text-white font-bold">DALL·E 3</h3>
          </div>

          <p className="text-zinc-400 text-sm">
            OpenAI ning rasm generatori. ChatGPT bilan integratsiyalashgan.
          </p>

          <div className="flex flex-wrap gap-1.5">
            <span className="text-xs bg-zinc-800 text-zinc-400 px-2 py-0.5 rounded-md">Text-to-image</span>
            <span className="text-xs bg-zinc-800 text-zinc-400 px-2 py-0.5 rounded-md">GPT</span>
            <span className="text-xs bg-zinc-800 text-zinc-400 px-2 py-0.5 rounded-md">Precise</span>
          </div>

          <div className="flex justify-between items-center mt-1">
            <span className={`text-xs px-3 py-1 rounded-lg ${pricingStyles.freepro}`}>
              Free / Pro
            </span>
            <a href="https://openai.com/dall-e-3" target="_blank" rel="noopener noreferrer" className="bg-white text-black text-sm font-semibold px-4 py-1.5 rounded-lg">
              Ochish ↗
            </a>
          </div>
        </div>

        {/* 3 */}
        <div className="bg-zinc-900 border border-[#708238]/60 rounded-2xl p-5 flex flex-col gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-zinc-800 rounded-xl flex items-center justify-center">⚡</div>
            <h3 className="text-white font-bold">Stable Diffusion</h3>
          </div>

          <p className="text-zinc-400 text-sm">Open-source AI model. Lokal ishlatish mumkin.</p>

          <div className="flex gap-1.5 flex-wrap">
            <span className="text-xs bg-zinc-800 text-zinc-400 px-2 py-0.5 rounded-md">Open-source</span>
            <span className="text-xs bg-zinc-800 text-zinc-400 px-2 py-0.5 rounded-md">Local</span>
            <span className="text-xs bg-zinc-800 text-zinc-400 px-2 py-0.5 rounded-md">Custom</span>
          </div>

          <div className="flex justify-between items-center mt-1">
            <span className={`text-xs px-3 py-1 rounded-lg ${pricingStyles.free}`}>
              Bepul
            </span>
            <a href="https://stability.ai" target="_blank" rel="noopener noreferrer" className="bg-white text-black text-sm font-semibold px-4 py-1.5 rounded-lg">
              Ochish ↗
            </a>
          </div>
        </div>

        {/* 4 */}
        <div className="bg-zinc-900 border border-[#708238]/60 rounded-2xl p-5 flex flex-col gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-zinc-800 rounded-xl flex items-center justify-center">🔥</div>
            <h3 className="text-white font-bold">Adobe Firefly</h3>
          </div>

          <p className="text-zinc-400 text-sm">Adobe AI vositasi, Photoshop bilan integratsiya.</p>

          <div className="flex gap-1.5 flex-wrap">
            <span className="text-xs bg-zinc-800 text-zinc-400 px-2 py-0.5 rounded-md">Commercial</span>
            <span className="text-xs bg-zinc-800 text-zinc-400 px-2 py-0.5 rounded-md">Adobe</span>
            <span className="text-xs bg-zinc-800 text-zinc-400 px-2 py-0.5 rounded-md">Safe</span>
          </div>

          <div className="flex justify-between items-center mt-1">
            <span className={`text-xs px-3 py-1 rounded-lg ${pricingStyles.freepro}`}>
              Free / Pro
            </span>
            <a href="https://firefly.adobe.com" target="_blank" rel="noopener noreferrer" className="bg-white text-black text-sm font-semibold px-4 py-1.5 rounded-lg">
              Ochish ↗
            </a>
          </div>
        </div>

        {/* 5 */}
        <div className="bg-zinc-900 border border-[#708238]/60 rounded-2xl p-5 flex flex-col gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-zinc-800 rounded-xl flex items-center justify-center">🐱</div>
            <h3 className="text-white font-bold">Leonardo AI</h3>
          </div>

          <p className="text-zinc-400 text-sm">O'yin va concept art uchun mo'ljallangan AI.</p>

          <div className="flex gap-1.5 flex-wrap">
            <span className="text-xs bg-zinc-800 text-zinc-400 px-2 py-0.5 rounded-md">Game Art</span>
            <span className="text-xs bg-zinc-800 text-zinc-400 px-2 py-0.5 rounded-md">Concept</span>
            <span className="text-xs bg-zinc-800 text-zinc-400 px-2 py-0.5 rounded-md">Fine-tune</span>
          </div>

          <div className="flex justify-between items-center mt-1">
            <span className={`text-xs px-3 py-1 rounded-lg ${pricingStyles.freepro}`}>
              Free / Pro
            </span>
            <a href="https://leonardo.ai" target="_blank" rel="noopener noreferrer" className="bg-white text-black text-sm font-semibold px-4 py-1.5 rounded-lg">
              Ochish ↗
            </a>
          </div>
        </div>

        {/* 6 */}
        <div className="bg-zinc-900 border border-[#708238]/60 rounded-2xl p-5 flex flex-col gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-zinc-800 rounded-xl flex items-center justify-center">🎬</div>
            <h3 className="text-white font-bold">Runway ML</h3>
          </div>

          <p className="text-zinc-400 text-sm">AI video editing va generatsiya platformasi.</p>

          <div className="flex gap-1.5 flex-wrap">
            <span className="text-xs bg-zinc-800 text-zinc-400 px-2 py-0.5 rounded-md">Video</span>
            <span className="text-xs bg-zinc-800 text-zinc-400 px-2 py-0.5 rounded-md">Animation</span>
            <span className="text-xs bg-zinc-800 text-zinc-400 px-2 py-0.5 rounded-md">Edit</span>
          </div>

          <div className="flex justify-between items-center mt-1">
            <span className={`text-xs px-3 py-1 rounded-lg ${pricingStyles.freepro}`}>
              Free / Pro
            </span>
            <a href="https://runwayml.com" target="_blank" rel="noopener noreferrer" className="bg-white text-black text-sm font-semibold px-4 py-1.5 rounded-lg">
              Ochish ↗
            </a>
          </div>
        </div>

        {/* 7 */}
        <div className="relative bg-zinc-900 border border-[#708238]/60 rounded-2xl p-5 flex flex-col gap-3">
          <span className="absolute top-3 right-3 text-[10px] font-bold px-2 py-0.5 rounded-full bg-green-500/20 text-green-400 border border-green-500/40">
            NEW
          </span>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-zinc-800 rounded-xl flex items-center justify-center">🌀</div>
            <h3 className="text-white font-bold">Kling AI</h3>
          </div>

          <p className="text-zinc-400 text-sm">Realistik video va motion AI.</p>

          <div className="flex gap-1.5 flex-wrap">
            <span className="text-xs bg-zinc-800 text-zinc-400 px-2 py-0.5 rounded-md">Video</span>
            <span className="text-xs bg-zinc-800 text-zinc-400 px-2 py-0.5 rounded-md">Motion</span>
            <span className="text-xs bg-zinc-800 text-zinc-400 px-2 py-0.5 rounded-md">Realistic</span>
          </div>

          <div className="flex justify-between items-center mt-1">
            <span className={`text-xs px-3 py-1 rounded-lg ${pricingStyles.freepro}`}>
              Free / Pro
            </span>
            <a href="https://klingai.com" target="_blank" rel="noopener noreferrer" className="bg-white text-black text-sm font-semibold px-4 py-1.5 rounded-lg">
              Ochish ↗
            </a>
          </div>
        </div>

        {/* 8 */}
        <div className="relative bg-zinc-900 border border-[#708238]/60 rounded-2xl p-5 flex flex-col gap-3">
          <span className="absolute top-3 right-3 text-[10px] font-bold px-2 py-0.5 rounded-full bg-green-500/20 text-green-400 border border-green-500/40">
            NEW
          </span>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-zinc-800 rounded-xl flex items-center justify-center">🟧</div>
            <h3 className="text-white font-bold">Sora</h3>
          </div>

          <p className="text-zinc-400 text-sm">OpenAI video generator (text-to-video).</p>

          <div className="flex gap-1.5 flex-wrap">
            <span className="text-xs bg-zinc-800 text-zinc-400 px-2 py-0.5 rounded-md">Video</span>
            <span className="text-xs bg-zinc-800 text-zinc-400 px-2 py-0.5 rounded-md">HD</span>
            <span className="text-xs bg-zinc-800 text-zinc-400 px-2 py-0.5 rounded-md">Text-to-video</span>
          </div>

          <div className="flex justify-between items-center mt-1">
            <span className={`text-xs px-3 py-1 rounded-lg ${pricingStyles.chatgpt}`}>
              ChatGPT Pro
            </span>
            <a href="https://openai.com/sora" target="_blank" rel="noopener noreferrer" className="bg-white text-black text-sm font-semibold px-4 py-1.5 rounded-lg">
              Ochish ↗
            </a>
          </div>
        </div>

        {/* 9 */}
        <div className="bg-zinc-900 border border-[#708238]/60 rounded-2xl p-5 flex flex-col gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-zinc-800 rounded-xl flex items-center justify-center">🎭</div>
            <h3 className="text-white font-bold">Canva AI</h3>
          </div>

          <p className="text-zinc-400 text-sm">Dizayn uchun eng oson AI platforma.</p>

          <div className="flex gap-1.5 flex-wrap">
            <span className="text-xs bg-zinc-800 text-zinc-400 px-2 py-0.5 rounded-md">Design</span>
            <span className="text-xs bg-zinc-800 text-zinc-400 px-2 py-0.5 rounded-md">Template</span>
            <span className="text-xs bg-zinc-800 text-zinc-400 px-2 py-0.5 rounded-md">Easy</span>
          </div>

          <div className="flex justify-between items-center mt-1">
            <span className={`text-xs px-3 py-1 rounded-lg ${pricingStyles.freepro}`}>
              Free / Pro
            </span>
            <a href="https://www.canva.com/ai-tools" target="_blank" rel="noopener noreferrer" className="bg-white text-black text-sm font-semibold px-4 py-1.5 rounded-lg">
              Ochish ↗
            </a>
          </div>
        </div>

        {/* 10 */}
        <div className="bg-zinc-900 border border-[#708238]/60 rounded-2xl p-5 flex flex-col gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-zinc-800 rounded-xl flex items-center justify-center">💬</div>
            <h3 className="text-white font-bold">Ideogram</h3>
          </div>

          <p className="text-zinc-400 text-sm">Rasm ichida matn yozish uchun eng yaxshi AI.</p>

          <div className="flex gap-1.5 flex-wrap">
            <span className="text-xs bg-zinc-800 text-zinc-400 px-2 py-0.5 rounded-md">Logo</span>
            <span className="text-xs bg-zinc-800 text-zinc-400 px-2 py-0.5 rounded-md">Typography</span>
            <span className="text-xs bg-zinc-800 text-zinc-400 px-2 py-0.5 rounded-md">Text in image</span>
          </div>

          <div className="flex justify-between items-center mt-1">
            <span className={`text-xs px-3 py-1 rounded-lg ${pricingStyles.free}`}>
              Bepul
            </span>
            <a href="https://ideogram.ai" target="_blank" rel="noopener noreferrer" className="bg-white text-black text-sm font-semibold px-4 py-1.5 rounded-lg">
              Ochish ↗
            </a>
          </div>
        </div>

        {/* 11 */}
        <div className="bg-zinc-900 border border-[#708238]/60 rounded-2xl p-5 flex flex-col gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-zinc-800 rounded-xl flex items-center justify-center">🟦</div>
            <h3 className="text-white font-bold">Spline AI</h3>
          </div>

          <p className="text-zinc-400 text-sm">3D web dizayn va object generator.</p>

          <div className="flex gap-1.5 flex-wrap">
            <span className="text-xs bg-zinc-800 text-zinc-400 px-2 py-0.5 rounded-md">3D</span>
            <span className="text-xs bg-zinc-800 text-zinc-400 px-2 py-0.5 rounded-md">Web</span>
            <span className="text-xs bg-zinc-800 text-zinc-400 px-2 py-0.5 rounded-md">Interactive</span>
          </div>

          <div className="flex justify-between items-center mt-1">
            <span className={`text-xs px-3 py-1 rounded-lg ${pricingStyles.freepro}`}>
              Free / Pro
            </span>
            <a href="https://spline.design" target="_blank" rel="noopener noreferrer" className="bg-white text-black text-sm font-semibold px-4 py-1.5 rounded-lg">
              Ochish ↗
            </a>
          </div>
        </div>

        {/* 12 */}
        <div className="relative bg-zinc-900 border border-[#708238]/60 rounded-2xl p-5 flex flex-col gap-3">
          <span className="absolute top-3 right-3 text-[10px] font-bold px-2 py-0.5 rounded-full bg-green-500/20 text-green-400 border border-green-500/40">
            NEW
          </span>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-zinc-800 rounded-xl flex items-center justify-center">✨</div>
            <h3 className="text-white font-bold">Luma Dream Machine</h3>
          </div>

          <p className="text-zinc-400 text-sm">Photorealistic video & 3D animation AI.</p>

          <div className="flex gap-1.5 flex-wrap">
            <span className="text-xs bg-zinc-800 text-zinc-400 px-2 py-0.5 rounded-md">Video</span>
            <span className="text-xs bg-zinc-800 text-zinc-400 px-2 py-0.5 rounded-md">3D</span>
            <span className="text-xs bg-zinc-800 text-zinc-400 px-2 py-0.5 rounded-md">Photorealistic</span>
          </div>

          <div className="flex justify-between items-center mt-1">
            <span className={`text-xs px-3 py-1 rounded-lg ${pricingStyles.freepro}`}>
              Free / Pro
            </span>
            <a href="https://lumalabs.ai/dream-machine" target="_blank" rel="noopener noreferrer" className="bg-white text-black text-sm font-semibold px-4 py-1.5 rounded-lg">
              Ochish ↗
            </a>
          </div>
        </div>
      </div>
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
  )
}

export default Ai