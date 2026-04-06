import { motion } from 'motion/react';
import SEO from './SEO';

const services = [
  {
    title: "Safari Packages",
    desc: "Tailored multi-day journeys through the Okavango Delta, Khwai, and Moremi Game Reserve.",
    img: "/service-1.jpg"
  },
  {
    title: "Mobile Safaris",
    desc: "Experience the true nomadic spirit with our luxury mobile camps that follow the wildlife.",
    img: "/service-4.jpg"
  },
  {
    title: "Mokoro Excursions",
    desc: "Glide silently through the delta's waterways in a traditional dugout canoe.",
    img: "/service-3.jpg"
  },
  {
    title: "Boat Cruises",
    desc: "Sunset cruises offering unparalleled views of hippos, crocodiles, and vibrant birdlife.",
    img: "/service-2.jpg",
    position: "object-top"
  }
];

export default function Services() {
  return (
    <div className="pt-32 pb-24 px-6 md:px-12 max-w-7xl mx-auto">
      <SEO 
        title="Safari Services & Packages" 
        description="Explore our tailored safari packages, mobile safaris, mokoro excursions, and boat cruises in Botswana." 
      />
      <motion.div initial={{opacity: 0, y: 20}} animate={{opacity: 1, y: 0}} className="text-center mb-16">
        <h1 className="font-serif text-5xl md:text-6xl text-earth-brown mb-6">Our Services</h1>
        <p className="text-lg text-earth-brown/80 max-w-2xl mx-auto">Discover the magic of Botswana through our curated safari experiences.</p>
      </motion.div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {services.map((s, i) => (
          <motion.div key={i} initial={{opacity: 0, y: 20}} whileInView={{opacity: 1, y: 0}} viewport={{once: true}} className="group cursor-pointer">
            <div className="overflow-hidden mb-6 aspect-[4/3]">
              <img src={s.img} alt={s.title} className={`w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 ${s.position || ''}`} referrerPolicy="no-referrer" loading="lazy" />
            </div>
            <h3 className="font-serif text-2xl text-sunset-red mb-3">{s.title}</h3>
            <p className="text-earth-brown/80">{s.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
