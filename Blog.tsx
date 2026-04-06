import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { blogPosts } from '../data/blogData';
import SEO from './SEO';

export default function Blog() {
  return (
    <div className="pt-32 pb-24 px-6 md:px-12 max-w-7xl mx-auto">
      <SEO 
        title="Safari Blog & Wildlife Stories" 
        description="Read our latest stories, guides, and updates from the wild. Discover tips for your next African safari." 
      />
      <motion.div initial={{opacity: 0, y: 20}} animate={{opacity: 1, y: 0}} className="text-center mb-16">
        <h1 className="font-serif text-5xl md:text-6xl text-earth-brown mb-6">Thaoge Blog</h1>
        <p className="text-lg text-earth-brown/80 max-w-2xl mx-auto">Stories, guides, and updates from the wild.</p>
      </motion.div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {blogPosts.map((p, i) => (
          <motion.div key={p.id} initial={{opacity: 0, y: 20}} whileInView={{opacity: 1, y: 0}} viewport={{once: true}} transition={{delay: i * 0.1}} className="group flex flex-col h-full">
            <Link to={`/blog/${p.id}`} className="block overflow-hidden mb-6 aspect-[4/3]">
              <img src={p.img} alt={p.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" referrerPolicy="no-referrer" loading="lazy" />
            </Link>
            <div className="text-sm tracking-widest uppercase text-golden-candlelight mb-3">{p.date}</div>
            <Link to={`/blog/${p.id}`}>
              <h3 className="font-serif text-2xl text-earth-brown mb-3 group-hover:text-sunset-red transition-colors">{p.title}</h3>
            </Link>
            <p className="text-earth-brown/80 mb-4 flex-grow">{p.excerpt}</p>
            <Link to={`/blog/${p.id}`} className="inline-flex items-center gap-2 text-sm tracking-widest uppercase font-medium text-sunset-red hover:text-earth-brown transition-colors mt-auto">
              Read More <ArrowRight size={16} />
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
