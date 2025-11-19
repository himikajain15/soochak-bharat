'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa'

const sliderImages = [
  '/Soochak Website Banner Pages/1.png',
  '/Soochak Website Banner Pages/2.png',
  '/Soochak Website Banner Pages/3.png',
  '/Soochak Website Banner Pages/4.png',
  '/Soochak Website Banner Pages/5.png',
  '/Soochak Website Banner Pages/6.png',
]

const aboutImages = [
  '/Soochak Website Banner Pages/1.png',
  '/Soochak Website Banner Pages/2.png',
]

const solutions = [
  {
    id: 'defence-security',
    title: 'Defence & Security',
    description: 'Strengthen <b>national security & surveillance</b> with advanced <b>RFID & access control solutions</b>. We enable <b>secure authentication, asset tracking, & personnel management</b> for critical operations.',
    image: '/Sub-Sol_Soochak/Defence/1. Asset & Convoy Tracking.png',
  },
  {
    id: 'manufacturing',
    title: 'Manufacturing',
    description: 'Enhance <b>production efficiency and asset tracking</b> with RFID-driven <b>automation and inventory management</b>. Our solutions ensure <b>real-time visibility, reduced downtime, and seamless operations.</b>',
    image: '/Sub-Sol_Soochak/manufacturing/1. Work-in-Progress (WIP) Tracking.png',
  },
  {
    id: 'transportation-logistics',
    title: 'Transportation & Logistics',
    description: 'Optimize <b>supply chain efficiency</b> with RFID-powered <b>fleet management, cargo tracking, and warehouse automation</b>. Ensure <b>real-time visibility, reduced losses, and faster deliveries.</b>',
    image: '/Sub-Sol_Soochak/Logistics/1. Automated Tolling & Parking Solutions.png',
  },
  {
    id: 'retail',
    title: 'Retail',
    description: 'Revolutionize <b>inventory management, theft prevention, and customer experience</b> with RFID. Gain <b>real-time stock insights, automated checkouts, and enhanced operational efficiency.</b>',
    image: '/Sub-Sol_Soochak/Retail/1. Smart Fitting Room System.png',
  },
  {
    id: 'healthcare',
    title: 'Healthcare',
    description: 'Ensure <b>patient safety, equipment tracking, and secure access control</b> with RFID. Improve <b>asset utilization, reduce errors, and streamline hospital operations</b> for better healthcare outcomes.',
    image: '/Sub-Sol_Soochak/Healthcare/1. Patient, Staff & Access Management.png',
  },
  {
    id: 'hospitality',
    title: 'Hospitality',
    description: 'Elevate <b>guest experiences and operational security</b> with <b>RFID-based smart access, cashless payments, and asset tracking</b>. Enhance convenience and security for both guests and staff.',
    image: '/Sub-Sol_Soochak/Hospitality/1. Seamless Check-In  Check-Out & Guest Access.png',
  },
]

const products = [
  {
    id: 'rfid-tags',
    title: 'RFID Tags',
    description: 'Reliable and durable tags for seamless <b>tracking, identification, and asset management.</b>',
    image: '/Product_Soochak (1)/11.png',
  },
  {
    id: 'handheld-rfid-readers',
    title: 'Handheld RFID Readers',
    description: 'Portable and efficient readers for <b>quick, accurate, and on-the-go RFID scanning.</b>',
    image: '/Product_Soochak (1)/16.png',
  },
  {
    id: 'fixed-rfid-readers',
    title: 'Fixed RFID Readers',
    description: 'High-performance readers ensuring<b> real-time monitoring and automated data capture.</b>',
    image: '/Product_Soochak (1)/19.png',
  },
  {
    id: 'integrated-rfid-readers',
    title: 'Integrated RFID Readers',
    description: 'Advanced all-in-one solutions for <b>seamless RFID integration and smart operations.</b>',
    image: '/Product_Soochak (1)/32.png',
  },
  {
    id: 'rfid-tokens-wristbands',
    title: 'RFID Tokens/Wristbands',
    description: 'Secure and contactless authentication for <b>access control, events, and transactions.</b>',
    image: '/Product_Soochak (1)/35.png',
  },
  {
    id: 'rfid-antennas',
    title: 'RFID Antennas',
    description: 'High-gain antennas designed for<b> enhanced RFID range, accuracy, and efficiency.</b>',
    image: '/Product_Soochak (1)/55.png',
  },
  {
    id: 'desktop-rfid-readers',
    title: 'Desktop RFID Readers',
    description: ' Reliable and efficient readers for seamless <b>data capture, authentication</b>, and <b>asset management </b>across various applications.',
    image: '/Product_Soochak (1)/11.png',
  },
  {
    id: 'rfid-printers',
    title: 'RFID Printers',
    description: 'High-performance printers for <b>encoding and printing RFID tags and labels</b>, ensuring seamless tracking and identification.',
    image: '/Product_Soochak (1)/16.png',
  },
  {
    id: 'biometric-machines-security-cameras',
    title: 'Biometric Machines & Security Cameras',
    description: 'High-gain antennas designed for<b> enhanced RFID range, accuracy, and efficiency.</b>',
    image: '/Product_Soochak (1)/19.png',
  },
]

export default function Home() {
  const [currentSlider, setCurrentSlider] = useState(0)
  const [currentAbout, setCurrentAbout] = useState(0)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })

  // Auto-rotate hero slider
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlider((prev) => (prev + 1) % sliderImages.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  // Auto-rotate about carousel
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentAbout((prev) => (prev + 1) % aboutImages.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Form submitted:', formData)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  return (
    <div className="min-h-screen">
      {/* Hero Section with Background Slideshow */}
      <section className="relative h-screen w-full overflow-hidden">
        {/* Background Slideshow */}
        <div className="absolute inset-0">
          {sliderImages.map((img, index) => (
            <div
              key={index}
              className={`absolute inset-0 transition-opacity duration-1000 ${
                index === currentSlider ? 'opacity-100' : 'opacity-0'
              }`}
            >
              <Image
                src={img}
                alt={`Slide ${index + 1}`}
                fill
                className="object-cover"
                priority={index === 0}
                unoptimized
              />
            </div>
          ))}
        </div>

        {/* Content Overlay */}
        <div className="relative z-10 h-full flex items-center">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
              {/* Left Column - Empty */}
              <div className="hidden md:block"></div>

              {/* Middle Column - Text Content */}
              <div className="text-white">
                <h1 className="text-4xl md:text-5xl font-bold mb-6">
                  Boost productivity at every step of your business.
                </h1>
                <p className="text-lg md:text-xl mb-8">
                  Soochak Bharat's smart solutions help you capture data, gain insights, and take action instantly.
                </p>
              </div>

              {/* Right Column - Contact Form */}
              <div className="bg-white/95 backdrop-blur-sm p-6 rounded-lg shadow-lg">
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label htmlFor="name" className="block text-gray-700 font-medium mb-2">
                      Your name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#1e3a8a]"
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-gray-700 font-medium mb-2">
                      Your email
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#1e3a8a]"
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="subject" className="block text-gray-700 font-medium mb-2">
                      Subject
                    </label>
                    <input
                      type="text"
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#1e3a8a]"
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="message" className="block text-gray-700 font-medium mb-2">
                      Your message (optional)
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows={4}
                      className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#1e3a8a]"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full bg-[#1e3a8a] text-white px-6 py-2 rounded font-medium hover:bg-[#1e40af] transition-colors"
                  >
                    Submit
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            {/* Image Carousel */}
            <div className="relative">
              <div className="relative h-[600px] bg-gradient-to-br from-[#1e3a8a] to-[#1e40af] rounded-lg overflow-hidden shadow-lg">
                {aboutImages.map((img, index) => (
                  <div
                    key={index}
                    className={`absolute inset-0 transition-opacity duration-1000 ${
                      index === currentAbout ? 'opacity-100' : 'opacity-0'
                    }`}
                  >
                    <Image
                      src={img}
                      alt={`About ${index + 1}`}
                      fill
                      className="object-cover"
                      unoptimized
                    />
                  </div>
                ))}
                {/* Left Navigation Arrow */}
                <button
                  onClick={() => setCurrentAbout((prev) => (prev - 1 + aboutImages.length) % aboutImages.length)}
                  className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-white/20 text-white p-3 rounded-full transition-all duration-300 z-10 backdrop-blur-sm"
                  aria-label="Previous image"
                >
                  <FaChevronLeft size={24} />
                </button>
                {/* Right Navigation Arrow */}
                <button
                  onClick={() => setCurrentAbout((prev) => (prev + 1) % aboutImages.length)}
                  className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-white/20 text-white p-3 rounded-full transition-all duration-300 z-10 backdrop-blur-sm"
                  aria-label="Next image"
                >
                  <FaChevronRight size={24} />
                </button>
              </div>
            </div>

            {/* Content */}
            <div className="space-y-6">
              <h2 className="text-3xl md:text-4xl font-bold text-[#1e3a8a] mb-6 uppercase leading-tight">
                SOOCHAK BHARAT TECHNOLOGIES PRIVATE LIMITED
              </h2>
              <div className="space-y-4 text-gray-700 text-base leading-relaxed">
                <p>
                  Founded by <b>Mr. Puneet Kumar Agarawal (CEO)</b> and <b>Co- Founded by Mr. Manish Gupta</b>, <b>Soochak Bharat</b> is a pioneering leader in <b>RFID, security, and automation solutions</b>. Our mission is to revolutionize industries by providing cutting-edge <b>RFID readers, tags, antennas, and integrated automation systems</b> that enhance efficiency, security, and asset management.
                </p>
                <p>
                  With a strong focus on <b>logistics, retail, healthcare, smart infrastructure, and defense</b>, we empower businesses and government organizations with advanced tracking, access control, and real-time data solutions. Our expertise ensures seamless integration of <b>RFID technology</b> into diverse operational environments, improving productivity, security, and decision-making.
                </p>
                <p>
                  At Soochak Bharat, our vision is to empower national security, personal safety, and global prosperity through innovative solutions.
                </p>
              </div>
              <Link
                href="/about"
                className="inline-block mt-8 bg-[#1e3a8a] text-white px-8 py-3 rounded font-medium hover:bg-[#1e40af] transition-colors shadow-md"
              >
                About Us
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Solutions Section */}
      <section className="py-20 bg-gray-100">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 text-gray-900">Our Solutions</h2>
          
          {/* First Row */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            {solutions.slice(0, 3).map((solution) => (
              <div key={solution.id} className="group bg-white rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow">
                <div className="relative h-64 overflow-hidden">
                  <Image
                    src={solution.image}
                    alt={solution.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                    unoptimized
                  />
                </div>
                <div className="bg-[#1e3a8a] text-white p-6">
                  <h3 className="text-2xl font-bold mb-4">{solution.title}</h3>
                  <p 
                    className="text-sm mb-4 leading-relaxed" 
                    dangerouslySetInnerHTML={{ __html: solution.description }}
                  />
                  <Link
                    href={`/solutions#${solution.id}`}
                    className="inline-block bg-[#1e40af] hover:bg-[#1e3a8a] text-white px-6 py-2 rounded transition-colors"
                  >
                    Details
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {/* Second Row */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {solutions.slice(3, 6).map((solution) => (
              <div key={solution.id} className="group bg-white rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow">
                <div className="relative h-64 overflow-hidden">
                  <Image
                    src={solution.image}
                    alt={solution.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                    unoptimized
                  />
                </div>
                <div className="bg-[#1e3a8a] text-white p-6">
                  <h3 className="text-2xl font-bold mb-4">{solution.title}</h3>
                  <p 
                    className="text-sm mb-4 leading-relaxed" 
                    dangerouslySetInnerHTML={{ __html: solution.description }}
                  />
                  <Link
                    href={`/solutions#${solution.id}`}
                    className="inline-block bg-[#1e40af] hover:bg-[#1e3a8a] text-white px-6 py-2 rounded transition-colors"
                  >
                    Details
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">Our Products</h2>
          
          {/* First Row */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            {products.slice(0, 3).map((product) => (
              <div key={product.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow">
                <div className="relative h-64 bg-gray-100">
                  <Image
                    src={product.image}
                    alt={product.title}
                    fill
                    className="object-contain p-4"
                    unoptimized
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-bold mb-3">{product.title}</h3>
                  <p 
                    className="text-gray-600" 
                    dangerouslySetInnerHTML={{ __html: product.description }}
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Second Row */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            {products.slice(3, 6).map((product) => (
              <div key={product.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow">
                <div className="relative h-64 bg-gray-100">
                  <Image
                    src={product.image}
                    alt={product.title}
                    fill
                    className="object-contain p-4"
                    unoptimized
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-bold mb-3">{product.title}</h3>
                  <p 
                    className="text-gray-600" 
                    dangerouslySetInnerHTML={{ __html: product.description }}
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Third Row */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {products.slice(6, 9).map((product) => (
              <div key={product.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow">
                <div className="relative h-64 bg-gray-100">
                  <Image
                    src={product.image}
                    alt={product.title}
                    fill
                    className="object-contain p-4"
                    unoptimized
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-bold mb-3">{product.title}</h3>
                  <p 
                    className="text-gray-600" 
                    dangerouslySetInnerHTML={{ __html: product.description }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Satisfied Clients Section */}
      <section className="bg-gray-50 py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12">Our Satisfied Clients</h2>
          <div className="flex items-center justify-center gap-12 flex-wrap">
            <div className="text-3xl font-bold text-red-600">Honeywell</div>
            <div className="flex items-center gap-2">
              <span className="text-2xl font-bold text-orange-500">D2C</span>
              <span className="text-2xl font-bold text-green-600">ECOMMERCE</span>
            </div>
            <div className="text-3xl font-bold text-red-600">Honeywell</div>
            <div className="flex items-center gap-2">
              <span className="text-2xl font-bold text-orange-500">D2C</span>
              <span className="text-2xl font-bold text-green-600">ECOMMERCE</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
