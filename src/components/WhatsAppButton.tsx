import { MessageCircle, Phone } from 'lucide-react';

export default function WhatsAppButton() {
  return (
    <>
      {/* WhatsApp Float */}
      <a
        href="https://wa.me/917830732742?text=Hi%2C%20I%20would%20like%20to%20book%20an%20appointment%20at%20Rayyan%20Physiotherapy%20Center."
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-green-500 hover:bg-green-600 rounded-full flex items-center justify-center shadow-lg shadow-green-500/30 hover:shadow-green-500/50 transition-all animate-pulse-soft group"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle size={26} className="text-white fill-white" />
        <span className="absolute right-full mr-3 bg-white text-gray-800 text-xs font-medium px-3 py-1.5 rounded-lg shadow-md opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
          Chat with us!
        </span>
      </a>

      {/* Mobile Call Button */}
      <a
        href="tel:7830732742"
        className="fixed bottom-6 left-6 z-50 w-14 h-14 bg-primary-600 hover:bg-primary-700 rounded-full flex items-center justify-center shadow-lg shadow-primary-500/30 hover:shadow-primary-500/50 transition-all md:hidden"
        aria-label="Call Now"
      >
        <Phone size={24} className="text-white" />
      </a>
    </>
  );
}
