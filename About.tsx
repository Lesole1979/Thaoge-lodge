import { motion } from 'motion/react';
import { Mail, Phone, MapPin } from 'lucide-react';
import SEO from './SEO';

export default function About() {
  return (
    <div className="pt-32 pb-24 px-6 md:px-12 max-w-5xl mx-auto">
      <SEO 
        title="About Us" 
        description="Learn about Thaoge Safaris, our philosophy, and our commitment to eco-friendly, luxury mobile safaris in Botswana." 
      />
      <motion.div initial={{opacity: 0, y: 20}} animate={{opacity: 1, y: 0}} className="text-center mb-16">
        <h1 className="font-serif text-5xl md:text-6xl text-earth-brown mb-6">About Thaoge Safaris</h1>
        <p className="text-lg text-earth-brown/80 max-w-3xl mx-auto leading-relaxed">
          Rooted in the heart of Botswana, Thaoge Safaris is born from a deep love for the untamed wilderness of the Okavango Delta and the Khwai region. We believe in safaris that leave a lasting impact on your soul, but a minimal footprint on the earth.
        </p>
      </motion.div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-24">
        <div className="w-full h-[50vh] bg-earth-brown/5 rounded-xl p-4 flex items-center justify-center shadow-sm">
          <img src="/about-image.jpg" alt="About Thaoge Safaris" className="w-full h-full object-contain rounded-lg" referrerPolicy="no-referrer" loading="lazy" />
        </div>
        <div>
          <h2 className="font-serif text-3xl mb-6 text-sunset-red">Our Philosophy</h2>
          <p className="text-earth-brown/80 leading-relaxed mb-6">
            We are more than just a lodge; we are custodians of this pristine environment. Our nomadic approach to luxury ensures that we blend seamlessly into the landscape, offering an authentic, front-row seat to nature's greatest spectacles.
          </p>
          <p className="text-earth-brown/80 leading-relaxed">
            From our eco-conscious canvas tents to our community-driven conservation efforts, every aspect of Thaoge Safaris is designed to honor the heritage and beauty of Africa.
          </p>
        </div>
      </div>

      <div className="bg-earth-brown text-sand-beige p-12 text-center rounded-sm">
        <h2 className="font-serif text-3xl mb-8 text-golden-candlelight">Connect With Us</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <Mail className="mx-auto mb-4 text-sunset-red" size={32} />
            <a href="mailto:bookings@thaogesafaris.com" className="block hover:text-golden-candlelight mb-2">bookings@thaogesafaris.com</a>
            <a href="mailto:inquiries@thaogesafaris.com" className="block hover:text-golden-candlelight">inquiries@thaogesafaris.com</a>
          </div>
          <div>
            <Phone className="mx-auto mb-4 text-sunset-red" size={32} />
            <a href="tel:+26771424372" className="block hover:text-golden-candlelight mb-2">+267 714 243 72</a>
            <a href="tel:+26772828441" className="block hover:text-golden-candlelight">+267 728 284 41</a>
          </div>
          <div>
            <MapPin className="mx-auto mb-4 text-sunset-red" size={32} />
            <p className="mb-2">Lot 37477 Sedie Ward,<br/>Route 10 Road, Maun</p>
            <p>P. O. Box 2376, Botswana</p>
          </div>
        </div>
      </div>
    </div>
  )
}
