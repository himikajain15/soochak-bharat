'use client'

import { useState } from 'react'
import Link from 'next/link'
import Logo from './Logo'
import { FaSearch, FaEnvelope, FaFacebook, FaTwitter, FaLinkedin, FaPhone, FaBars, FaTimes } from 'react-icons/fa'

export default function Header() {
  const [showSolutionsDropdown, setShowSolutionsDropdown] = useState(false)
  const [showProductsDropdown, setShowProductsDropdown] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const solutions = [
    'Defence & Security',
    'Manufacturing',
    'Transportation & Logistics',
    'Retail',
    'Healthcare',
    'Hospitality',
    'Education',
    'Government & Public',
    'Pet & Livestock',
  ]

  const products = [
    'RFID Tags',
    'Handheld RFID Readers',
    'Fixed RFID Readers',
    'Integrated RFID Readers',
    'RFID Tokens/Wristbands',
    'RFID Antennas',
    'Desktop RFID Readers',
    'RFID Printers',
    'Biometric Machines & Security Cameras',
  ]

  return (
    <>
      {/* Top Contact Bar */}
      <div className="bg-[#1e3a8a] text-white py-2 px-4 hidden md:block">
        <div className="container mx-auto flex justify-between items-center text-sm">
          <div className="flex items-center gap-6">
            <a href="mailto:sales@soochakbharat.com" className="flex items-center gap-2 hover:underline">
              <FaEnvelope className="text-red-200" />
              <span>sales@soochakbharat.com</span>
            </a>
            <a href="tel:+918076702201" className="flex items-center gap-2 hover:underline">
              <FaPhone />
              <span>80767 02201</span>
            </a>
          </div>
          <div className="flex items-center gap-4">
            <a href="mailto:sales@soochakbharat.com" className="hover:opacity-80" aria-label="Email">
              <FaEnvelope className="text-red-200" />
            </a>
            <a href="https://www.facebook.com/profile.php?id=61574416277485" target="_blank" rel="noopener noreferrer" className="hover:opacity-80" aria-label="Facebook">
              <FaFacebook />
            </a>
            <a href="https://x.com/SoochakBharat" target="_blank" rel="noopener noreferrer" className="hover:opacity-80" aria-label="Twitter">
              <FaTwitter />
            </a>
            <a href="https://www.linkedin.com/company/soochak-bharat/" target="_blank" rel="noopener noreferrer" className="hover:opacity-80" aria-label="LinkedIn">
              <FaLinkedin />
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <header className="bg-white shadow-md sticky top-0 z-50">
        <div className="container mx-auto px-4">
          <nav className="flex items-center justify-between py-4">
            {/* Logo */}
            <Link href="/">
              <Logo />
            </Link>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden text-gray-700"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
            </button>

            {/* Navigation Links */}
            <div className="hidden md:flex items-center gap-6">
              <div
                className="relative"
                onMouseEnter={() => setShowSolutionsDropdown(true)}
                onMouseLeave={() => setShowSolutionsDropdown(false)}
              >
                <Link
                  href="/solutions"
                  className="text-gray-700 hover:text-[#1e3a8a] font-medium flex items-center gap-1"
                >
                  SOLUTIONS
                  <span className="text-xs">▼</span>
                </Link>
                {showSolutionsDropdown && (
                  <div className="absolute top-full left-0 mt-2 w-64 bg-white shadow-lg rounded border py-2">
                    {solutions.map((solution) => (
                      <Link
                        key={solution}
                        href={`/solutions#${solution.toLowerCase().replace(/\s+/g, '-')}`}
                        className="block px-4 py-2 text-gray-700 hover:bg-gray-50 hover:text-[#1e3a8a]"
                      >
                        {solution}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <div
                className="relative"
                onMouseEnter={() => setShowProductsDropdown(true)}
                onMouseLeave={() => setShowProductsDropdown(false)}
              >
                <Link
                  href="/products"
                  className="text-gray-700 hover:text-[#1e3a8a] font-medium flex items-center gap-1"
                >
                  PRODUCTS
                  <span className="text-xs">▼</span>
                </Link>
                {showProductsDropdown && (
                  <div className="absolute top-full left-0 mt-2 w-64 bg-white shadow-lg rounded border py-2">
                    {products.map((product) => (
                      <Link
                        key={product}
                        href={`/products#${product.toLowerCase().replace(/\s+/g, '-')}`}
                        className="block px-4 py-2 text-gray-700 hover:bg-gray-50 hover:text-[#1e3a8a]"
                      >
                        {product}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <Link href="/software" className="text-gray-700 hover:text-[#1e3a8a] font-medium">
                SOFTWARE
              </Link>
              <Link href="/store" className="text-gray-700 hover:text-[#1e3a8a] font-medium">
                STORE
              </Link>
              <Link href="/contact" className="text-gray-700 hover:text-[#1e3a8a] font-medium">
                CONTACT US
              </Link>
            </div>

            {/* Search and WhatsApp */}
            <div className="hidden md:flex items-center gap-4">
              <div className="flex items-center border rounded px-3 py-1">
                <input
                  type="text"
                  placeholder="Search ..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="outline-none text-sm"
                />
                <FaSearch className="text-[#1e3a8a] cursor-pointer" />
              </div>
              <a
                href="https://wa.me/8076702201"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-green-500 text-white px-4 py-2 rounded font-medium hover:bg-green-600 flex items-center gap-2"
              >
                <span>WHATSAPP</span>
              </a>
            </div>
          </nav>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden py-4 border-t">
              <div className="flex flex-col gap-4">
                <Link href="/solutions" className="text-gray-700 hover:text-[#1e3a8a] font-medium">
                  SOLUTIONS
                </Link>
                <Link href="/products" className="text-gray-700 hover:text-[#1e3a8a] font-medium">
                  PRODUCTS
                </Link>
                <Link href="/software" className="text-gray-700 hover:text-[#1e3a8a] font-medium">
                  SOFTWARE
                </Link>
                <Link href="/store" className="text-gray-700 hover:text-[#1e3a8a] font-medium">
                  STORE
                </Link>
                <Link href="/contact" className="text-gray-700 hover:text-[#1e3a8a] font-medium">
                  CONTACT US
                </Link>
                <div className="flex items-center border rounded px-3 py-1 mt-2">
                  <input
                    type="text"
                    placeholder="Search ..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="outline-none text-sm flex-1"
                  />
                  <FaSearch className="text-[#1e3a8a] cursor-pointer" />
                </div>
                <a
                  href="https://wa.me/8076702201"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-green-500 text-white px-4 py-2 rounded font-medium hover:bg-green-600 text-center"
                >
                  WHATSAPP
                </a>
              </div>
            </div>
          )}
        </div>
      </header>
    </>
  )
}

