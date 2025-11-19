'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa'

const bannerImages = [
  '/Soochak Website Banner Pages/1.png',
  '/Soochak Website Banner Pages/2.png',
  '/Soochak Website Banner Pages/3.png',
  '/Soochak Website Banner Pages/4.png',
  '/Soochak Website Banner Pages/5.png',
  '/Soochak Website Banner Pages/6.png',
]

export default function AboutPage() {
  const [currentImage, setCurrentImage] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % bannerImages.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  const nextImage = () => {
    setCurrentImage((prev) => (prev + 1) % bannerImages.length)
  }

  const prevImage = () => {
    setCurrentImage((prev) => (prev - 1 + bannerImages.length) % bannerImages.length)
  }

  return (
    <div className="min-h-screen bg-white">
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            {/* Image Carousel */}
            <div className="relative">
              <div className="relative h-[600px] bg-gradient-to-br from-blue-900 to-blue-700 rounded-lg overflow-hidden">
                <Image
                  src={bannerImages[currentImage]}
                  alt={`Banner ${currentImage + 1}`}
                  fill
                  className="object-cover"
                  unoptimized
                />
                <button
                  onClick={prevImage}
                  className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/30 text-white p-2 rounded-full transition-colors"
                  aria-label="Previous image"
                >
                  <FaChevronLeft />
                </button>
                <button
                  onClick={nextImage}
                  className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/30 text-white p-2 rounded-full transition-colors"
                  aria-label="Next image"
                >
                  <FaChevronRight />
                </button>
              </div>
            </div>

            {/* Content */}
            <div>
              <h1 className="text-4xl font-bold text-blue-600 mb-6 uppercase">
                SOOCHAK BHARAT TECHNOLOGIES PRIVATE LIMITED
              </h1>
              <div className="space-y-4 text-gray-700">
                <p>
                  Founded by Mr. Puneet Kumar Agarawal (CEO) and Co-Founded by Mr. Manish Gupta, Soochak Bharat is a pioneering leader in RFID, security, and automation solutions. Our mission is to revolutionize industries by providing cutting-edge RFID readers, tags, antennas, and integrated automation systems that enhance efficiency, security, and asset management.
                </p>
                <p>
                  With a strong focus on logistics, retail, healthcare, smart infrastructure, and defense, we empower businesses and government organizations with advanced tracking, access control, and real-time data solutions. Our expertise ensures seamless integration of RFID technology into diverse operational environments, improving productivity, security, and decision-making.
                </p>
                <p>
                  At Soochak Bharat, our vision is to empower national security, personal safety, and global prosperity through innovative solutions.
                </p>
              </div>
              <button className="mt-8 bg-blue-900 text-white px-8 py-3 rounded font-medium hover:bg-blue-800 transition-colors">
                About Us
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

