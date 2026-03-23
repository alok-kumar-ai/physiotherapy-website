import { 
  MapPin, Phone, Mail, Clock, MessageCircle, 
  Navigation, ExternalLink
} from 'lucide-react';
import SectionHeader from '../components/SectionHeader';

const contactInfo = [
  {
    icon: MapPin,
    title: 'Our Address',
    details: ['Dr Mannan Ke Barabar Me,', 'Imli Chowk, Jalandhari Sarai,', 'Budaun'],
    color: 'bg-blue-50',
    iconColor: 'text-blue-600',
  },
  {
    icon: Phone,
    title: 'Phone Number',
    details: ['+91 7830732742'],
    link: 'tel:7830732742',
    color: 'bg-green-50',
    iconColor: 'text-green-600',
  },
  {
    icon: Mail,
    title: 'Email Address',
    details: ['info@rayyanphysio.com'],
    color: 'bg-purple-50',
    iconColor: 'text-purple-600',
  },
  {
    icon: Clock,
    title: 'Working Hours',
    details: ['Mon - Sat: 9:00 AM - 8:00 PM', 'Sunday: By Appointment'],
    color: 'bg-orange-50',
    iconColor: 'text-orange-600',
  },
];

export default function Contact() {
  return (
    <div>
      {/* Page Header */}
      <section className="bg-gradient-to-br from-primary-700 via-primary-800 to-primary-900 py-20 md:py-28 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-96 h-96 bg-white rounded-full -translate-y-1/2 translate-x-1/3" />
          <div className="absolute bottom-0 left-0 w-72 h-72 bg-white rounded-full translate-y-1/2 -translate-x-1/3" />
        </div>
        <div className="max-w-7xl mx-auto px-4 text-center relative z-10">
          <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase mb-4 bg-white/10 text-white/90">
            Contact Us
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-5">
            Get In Touch
          </h1>
          <p className="text-primary-200 text-lg max-w-2xl mx-auto">
            Have questions or need to schedule an appointment? We're here to help you on your path to recovery.
          </p>
        </div>
      </section>

      {/* Contact Cards */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {contactInfo.map((item, i) => (
              <div key={i} className="bg-white rounded-2xl p-7 border border-gray-100 hover:shadow-xl hover:shadow-primary-50 transition-all duration-300 text-center group">
                <div className={`w-16 h-16 ${item.color} rounded-2xl flex items-center justify-center mx-auto mb-5 group-hover:scale-110 transition-transform`}>
                  <item.icon size={28} className={item.iconColor} />
                </div>
                <h3 className="font-bold text-gray-900 mb-3 text-lg">{item.title}</h3>
                {item.details.map((detail, j) => (
                  item.link ? (
                    <a key={j} href={item.link} className="block text-primary-600 hover:text-primary-700 font-semibold text-sm transition-colors">
                      {detail}
                    </a>
                  ) : (
                    <p key={j} className="text-gray-500 text-sm">{detail}</p>
                  )
                ))}
              </div>
            ))}
          </div>

          {/* Quick Actions */}
          <div className="grid sm:grid-cols-3 gap-6 mb-16 max-w-4xl mx-auto">
            <a
              href="tel:7830732742"
              className="flex items-center justify-center gap-3 bg-gradient-to-r from-primary-600 to-primary-700 text-white px-6 py-5 rounded-2xl font-semibold hover:from-primary-700 hover:to-primary-800 transition-all shadow-lg shadow-primary-200"
            >
              <Phone size={22} />
              Call Now
            </a>
            <a
              href="https://wa.me/917830732742?text=Hi%2C%20I%20would%20like%20to%20know%20more%20about%20your%20services."
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 bg-gradient-to-r from-green-500 to-green-600 text-white px-6 py-5 rounded-2xl font-semibold hover:from-green-600 hover:to-green-700 transition-all shadow-lg shadow-green-200"
            >
              <MessageCircle size={22} />
              WhatsApp
            </a>
            <a
              href="https://www.google.com/maps/search/Imli+Chowk+Jalandhari+Sarai+Budaun"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 bg-gradient-to-r from-orange-500 to-orange-600 text-white px-6 py-5 rounded-2xl font-semibold hover:from-orange-600 hover:to-orange-700 transition-all shadow-lg shadow-orange-200"
            >
              <Navigation size={22} />
              Get Directions
            </a>
          </div>

          {/* Map */}
          <SectionHeader
            badge="Find Us"
            title="Our Location"
            subtitle="Visit our clinic at Imli Chowk, Jalandhari Sarai, Budaun."
          />
          
          <div className="rounded-3xl overflow-hidden shadow-xl border border-gray-100">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3525.5!2d79.0945!3d28.0367!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjjCsDAyJzEyLjEiTiA3OcKwMDUnNDAuMiJF!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
              width="100%"
              height="450"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Rayyan Physiotherapy Center Location"
              className="w-full"
            />
          </div>

          {/* Working Hours Detailed */}
          <div className="mt-16 max-w-2xl mx-auto">
            <SectionHeader
              badge="Timings"
              title="Working Hours"
              subtitle="Plan your visit during our operational hours."
            />
            <div className="bg-white rounded-2xl border border-gray-100 shadow-lg overflow-hidden">
              {[
                { day: 'Monday', time: '9:00 AM - 8:00 PM', open: true },
                { day: 'Tuesday', time: '9:00 AM - 8:00 PM', open: true },
                { day: 'Wednesday', time: '9:00 AM - 8:00 PM', open: true },
                { day: 'Thursday', time: '9:00 AM - 8:00 PM', open: true },
                { day: 'Friday', time: '9:00 AM - 8:00 PM', open: true },
                { day: 'Saturday', time: '9:00 AM - 6:00 PM', open: true },
                { day: 'Sunday', time: 'By Appointment Only', open: false },
              ].map((item, i) => (
                <div key={i} className={`flex justify-between items-center px-6 py-4 ${
                  i < 6 ? 'border-b border-gray-50' : ''
                } ${!item.open ? 'bg-gray-50' : 'hover:bg-primary-50/30'} transition-colors`}>
                  <span className="font-medium text-gray-800">{item.day}</span>
                  <div className="flex items-center gap-3">
                    <span className={`text-sm ${item.open ? 'text-gray-600' : 'text-gray-400'}`}>{item.time}</span>
                    <span className={`w-2.5 h-2.5 rounded-full ${item.open ? 'bg-green-400' : 'bg-gray-300'}`} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Emergency Banner */}
      <section className="py-12 bg-gradient-to-r from-red-500 to-red-600">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h3 className="text-2xl font-bold text-white mb-3">Need Urgent Care?</h3>
          <p className="text-red-100 mb-5">
            For urgent physiotherapy needs, don't hesitate to call us directly.
          </p>
          <a
            href="tel:7830732742"
            className="inline-flex items-center gap-2 bg-white text-red-600 px-8 py-4 rounded-xl font-bold hover:bg-red-50 transition-all shadow-lg"
          >
            <Phone size={20} />
            Call Now: +91 7830732742
          </a>
        </div>
      </section>

      {/* Home Visit Section */}
      <section className="py-16 bg-gradient-to-r from-primary-700 to-primary-900">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-5">Can't Visit the Clinic?</h2>
          <p className="text-primary-200 text-lg mb-8 max-w-2xl mx-auto">
            We offer home visit services. Our physiotherapist will come to your doorstep with all necessary equipment.
          </p>
          <a
            href="https://wa.me/917830732742?text=Hi%2C%20I%20need%20a%20home%20visit%20for%20physiotherapy."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-white text-primary-700 px-8 py-4 rounded-xl font-bold hover:bg-primary-50 transition-all shadow-lg"
          >
            Book Home Visit
            <ExternalLink size={18} />
          </a>
        </div>
      </section>
    </div>
  );
}
