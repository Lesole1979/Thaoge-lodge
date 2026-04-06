export default function Logo({ className = "" }: { className?: string }) {
  return (
    <img 
      src="https://thaogesafaris.com/wp-content/uploads/2020/03/logo_website_darkbg.png" 
      alt="Thaoge Safaris Logo" 
      className={`object-contain ${className}`}
      referrerPolicy="no-referrer"
    />
  );
}
