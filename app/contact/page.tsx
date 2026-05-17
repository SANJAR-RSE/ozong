"use client"


import { stringify } from 'querystring'
import React, { useState } from 'react'

function Contact() {

const [name,setname] = useState("")
const [email,setemail] = useState("")
const [message,setmessage] = useState("")  


async function sendbot (e:any){
  e.preventDefault()
  const token = "8778878926:AAFVCVTVhVwbZlBczJDPBTYpPfA_AXlz0_M"
  const chatid = "6549887492"
  const botmessage = `
🌟 Yangi Murojaat!
━━━━━━━━━━━━━━━━━━
👤 Ism:     ${name}
📧 Email:   ${email}
━━━━━━━━━━━━━━━━━━
💬 Xabar:
${message}
━━━━━━━━━━━━━━━━━━
🤖 OZONG AI Tools
`

  let response = await fetch(`https://api.telegram.org/bot${token}/sendMessage`,{
    method:"POST",
    headers:{
      'Content-Type':'application/json'
    },
    body:JSON.stringify(
      {
        chat_id:chatid,
        text:botmessage
      }
    )
  })
  
}

  return (
    <div>
      <main className="min-h-screen bg-black text-white px-6 py-16">
      <div className="max-w-2xl mx-auto">

        {/* Header */}
        <div className="border border-[#708238]/40 rounded-2xl p-8 mb-8">
          <h1 className="text-4xl font-bold">
            Contact <span className="text-[#708238]">Us</span>
          </h1>
          <p className="text-gray-400 mt-2">
            Have a question or feedback? We'd love to hear from you.
          </p>
        </div>

        {/* Form */}
        <form onSubmit={sendbot} className="border border-[#708238]/40 rounded-2xl p-8 flex flex-col gap-6">

          {/* Name */}
          <div className="flex flex-col gap-2">
            <label className="text-[#708238] text-sm font-semibold">◈ Name</label>
            <input
              value={name}
              onChange={(e)=>{setname(e.target.value)}}
              type="text"
              placeholder="Enter your name"
              className="bg-[#111] border border-[#708238]/30 rounded-lg px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-[#708238] transition-colors"
            />
          </div>

          {/* Email */}
          <div className="flex flex-col gap-2">
            <label className="text-[#708238] text-sm font-semibold">◈ Email</label>
            <input
              value={email}
              onChange={(e)=>{setemail(e.target.value)}}
              type="email"
              placeholder="Enter your email"
              className="bg-[#111] border border-[#708238]/30 rounded-lg px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-[#708238] transition-colors"
            />
          </div>

          {/* Message */}
          <div className="flex flex-col gap-2">
            <label className="text-[#708238] text-sm font-semibold">◈ Message</label>
            <textarea
              value={message}
              onChange={(e)=>{setmessage(e.target.value)}}
              rows={5}
              placeholder="Enter your message"
              className="bg-[#111] border border-[#708238]/30 rounded-lg px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-[#708238] transition-colors resize-none"
            />
          </div>

          {/* Button */}
          <button type='submit' className="w-full bg-[#708238] hover:bg-[#708238]/80 text-black font-bold py-3 rounded-lg transition-colors">
            Send Message
          </button>

        </form>
      </div>
    </main>
    </div>
  )
}

export default Contact
