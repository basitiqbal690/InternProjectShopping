import React from 'react'

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white px-6 py-4">
      <div className="flex items-center justify-between">
        
        {/* Left Side - Copyright */}
        <span className="text-sm">
          © 2024 <span className="font-semibold text-blue-400">Intern™</span>. All Rights Reserved.
        </span>

        {/* Right Side - Links */}
        <ul className="flex gap-6 text-sm">
          <li className="hover:text-blue-400 transition cursor-pointer">About</li>
          <li className="hover:text-blue-400 transition cursor-pointer">Privacy Policy</li>
          <li className="hover:text-blue-400 transition cursor-pointer">Licencing</li>
          <li className="hover:text-blue-400 transition cursor-pointer">Contact</li>
        </ul>

      </div>
    </footer>
  )
}

export default Footer
