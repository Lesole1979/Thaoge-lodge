import { useParams, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowLeft, Twitter, Facebook, Linkedin } from 'lucide-react';
import { blogPosts } from '../data/blogData';
import SEO from './SEO';

export default function BlogPost() {
  const { id } = useParams();
  const post = blogPosts.find(p => p.id === id);

  if (!post) {
    return (
      <div className="pt-32 pb-24 px-6 text-center min-h-[60vh] flex flex-col items-center justify-center">
        <SEO title="Post Not Found" description="The requested blog post could not be found." />
        <h1 className="font-serif text-4xl text-earth-brown mb-4">Post Not Found</h1>
        <Link to="/blog" className="text-sunset-red hover:underline flex items-center gap-2">
          <ArrowLeft size={16} /> Back to Blog
        </Link>
      </div>
    );
  }

  const shareUrl = typeof window !== 'undefined' ? window.location.href : '';
  const encodedUrl = encodeURIComponent(shareUrl);
  const encodedTitle = encodeURIComponent(post.title);

  return (
    <article className="pt-32 pb-24 px-6 md:px-12 max-w-4xl mx-auto">
      <SEO 
        title={post.title} 
        description={post.excerpt} 
        image={post.img} 
        type="article" 
      />
      <Link to="/blog" className="inline-flex items-center gap-2 text-sm tracking-widest uppercase text-earth-brown/60 hover:text-sunset-red transition-colors mb-8">
        <ArrowLeft size={16} /> Back to Blog
      </Link>
      <motion.div initial={{opacity: 0, y: 20}} animate={{opacity: 1, y: 0}}>
        <div className="text-sm tracking-widest uppercase text-golden-candlelight mb-4">{post.date}</div>
        <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-earth-brown mb-8 leading-tight">{post.title}</h1>
        <div className="aspect-[21/9] w-full overflow-hidden mb-12 rounded-sm">
          <img src={post.img} alt={post.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" loading="lazy" />
        </div>
        <div className="prose prose-lg prose-stone max-w-none text-earth-brown/80 font-light leading-relaxed mb-12">
          {post.content.split('\n\n').map((paragraph, i) => (
            <p key={i} className="mb-6">{paragraph}</p>
          ))}
        </div>

        {/* Share Section */}
        <div className="border-t border-earth-brown/20 pt-8 mt-12 flex flex-col sm:flex-row items-center justify-between gap-6">
          <h3 className="font-serif text-2xl text-earth-brown">Share this story</h3>
          <div className="flex items-center gap-4">
            <a 
              href={`https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-full border border-earth-brown/20 text-earth-brown hover:bg-sunset-red hover:text-sand-beige hover:border-sunset-red transition-colors"
              aria-label="Share on Twitter"
            >
              <Twitter size={20} />
            </a>
            <a 
              href={`https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-full border border-earth-brown/20 text-earth-brown hover:bg-sunset-red hover:text-sand-beige hover:border-sunset-red transition-colors"
              aria-label="Share on Facebook"
            >
              <Facebook size={20} />
            </a>
            <a 
              href={`https://www.linkedin.com/shareArticle?mini=true&url=${encodedUrl}&title=${encodedTitle}`}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-full border border-earth-brown/20 text-earth-brown hover:bg-sunset-red hover:text-sand-beige hover:border-sunset-red transition-colors"
              aria-label="Share on LinkedIn"
            >
              <Linkedin size={20} />
            </a>
          </div>
        </div>
      </motion.div>
    </article>
  );
}
