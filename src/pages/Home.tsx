import { Link } from 'react-router-dom';
import { 
  Phone, ArrowRight, Star, Heart, Activity, Zap, 
  Award, Shield, Home as HomeIcon, CheckCircle, 
  Quote, ChevronRight, Sparkles, Clock, MapPin
} from 'lucide-react';
import SectionHeader from '../components/SectionHeader';

const services = [
  { icon: Zap, title: 'Electrotherapy', desc: 'Advanced electrical stimulation treatments for pain relief and healing.' },
  { icon: Activity, title: 'Manual Therapy', desc: 'Hands-on techniques to improve mobility and reduce muscle tension.' },
  { icon: Heart, title: 'Rehabilitation', desc: 'Comprehensive rehab programs for sports, post-surgery, and neurological conditions.' },
  { icon: Shield, title: 'Pain Management', desc: 'Specialized treatments targeting chronic and acute pain conditions.' },
  { icon: Sparkles, title: 'Acupuncture', desc: 'Traditional acupuncture and acupressure for holistic pain relief.' },
  { icon: HomeIcon, title: 'Home Visits', desc: 'Professional physiotherapy treatment at the comfort of your home.' },
];

const stats = [
  { value: '10+', label: 'Years Experience' },
  { value: '5000+', label: 'Happy Patients' },
  { value: '20+', label: 'Treatment Types' },
  { value: '98%', label: 'Success Rate' },
];

const testimonials = [
  { name: 'Mohd Irfan', text: 'After my knee surgery, Dr. Talib Ali helped me recover completely. His expertise in rehabilitation is outstanding. I can walk without pain now!', rating: 5 },
  { name: 'Sadia Begum', text: 'The best physiotherapist in Lucknow! The home visit facility was very helpful for my elderly mother. Very professional and caring.', rating: 5 },
  { name: 'Rahul Verma', text: 'Suffering from chronic back pain for years. After just 2 weeks of treatment at Rayyan Center, I felt 80% relief. Highly recommended!', rating: 5 },
];

export default function Home() {
  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center bg-gradient-to-br from-primary-50 via-white to-accent-50">
        {/* Background Decorations */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-96 h-96 bg-primary-100/40 rounded-full blur-3xl" />
          <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-accent-100/40 rounded-full blur-3xl" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary-50/50 rounded-full blur-3xl" />
        </div>

        <div className="max-w-7xl mx-auto px-4 py-20 md:py-24 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Left Content */}
            <div className="animate-fade-in-up">
              <div className="inline-flex items-center gap-2 bg-white border border-primary-100 rounded-full px-4 py-2 mb-6 shadow-sm">
                <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                <span className="text-sm font-medium text-gray-600">Now Accepting Appointments</span>
              </div>
              
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6">
                Restore Movement,{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-accent-500">
                  Relieve Pain,
                </span>{' '}
                Live Better
              </h1>
              
              <p className="text-lg md:text-xl text-gray-500 leading-relaxed mb-8 max-w-lg">
                Expert physiotherapy care by <strong className="text-gray-700">Dr. Talib Ali (P.T)</strong> — Consultant & Physiotherapist. Experience personalized treatment plans designed for your recovery.
              </p>

              <div className="flex flex-wrap gap-4 mb-10">
                <Link
                  to="/appointment"
                  className="inline-flex items-center gap-2 bg-gradient-to-r from-primary-600 to-primary-700 text-white px-7 py-3.5 rounded-xl font-semibold hover:from-primary-700 hover:to-primary-800 transition-all shadow-lg shadow-primary-200 hover:shadow-xl hover:shadow-primary-300 hover:-translate-y-0.5"
                >
                  Book Appointment
                  <ArrowRight size={18} />
                </Link>
                <a
                  href="tel:7830732742"
                  className="inline-flex items-center gap-2 bg-white text-primary-700 px-7 py-3.5 rounded-xl font-semibold border-2 border-primary-100 hover:border-primary-200 hover:bg-primary-50 transition-all"
                >
                  <Phone size={18} />
                  Call Now
                </a>
              </div>

              {/* Quick Stats */}
              <div className="flex flex-wrap gap-6 md:gap-10">
                {stats.map((stat, i) => (
                  <div key={i} className="text-center">
                    <div className="text-2xl md:text-3xl font-bold text-primary-700">{stat.value}</div>
                    <div className="text-xs md:text-sm text-gray-500 mt-0.5">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right - Hero Image */}
            <div className="relative animate-fade-in-up animation-delay-200">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-primary-200/50">
                <img
                  src="/images/hero-physio.jpg"
                  alt="Professional physiotherapy session at Rayyan Physiotherapy Center"
                  className="w-full h-[400px] md:h-[500px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary-900/30 to-transparent" />
              </div>
              
              {/* Floating Card */}
              <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl p-4 shadow-xl shadow-gray-200/50 animate-float hidden md:block">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-green-50 rounded-xl flex items-center justify-center">
                    <HomeIcon size={22} className="text-green-600" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-800 text-sm">Home Visit</p>
                    <p className="text-xs text-gray-500">Available</p>
                  </div>
                </div>
              </div>

              {/* Rating Card */}
              <div className="absolute -top-4 -right-4 bg-white rounded-2xl p-4 shadow-xl shadow-gray-200/50 hidden md:block">
                <div className="flex items-center gap-1 mb-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={14} className="text-yellow-400 fill-yellow-400" />
                  ))}
                </div>
                <p className="text-xs text-gray-500 font-medium">5000+ Happy Patients</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Doctor Section */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div className="relative">
              <div className="rounded-3xl overflow-hidden shadow-xl">
                <img
                  src="/images/doctor-portrait.jpg"
                  alt="Dr. Talib Ali - Consultant & Physiotherapist"
                  className="w-full h-[400px] md:h-[500px] object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 bg-gradient-to-br from-primary-600 to-primary-800 rounded-2xl p-5 text-white shadow-xl hidden md:block">
                <Award size={28} className="mb-2" />
                <p className="font-bold text-lg">10+ Years</p>
                <p className="text-primary-200 text-sm">of Excellence</p>
              </div>
            </div>

            <div>
              <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase mb-4 bg-primary-50 text-primary-600 border border-primary-100">
                Meet Your Doctor
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6 leading-tight">
                Dr. Talib Ali <span className="text-primary-600">(P.T)</span>
              </h2>
              <p className="text-primary-600 font-semibold mb-4">Consultant & Physiotherapist</p>
              <p className="text-gray-500 leading-relaxed mb-6">
                Dr. Talib Ali is a highly experienced physiotherapist dedicated to providing personalized care to every patient. With over a decade of expertise in manual therapy, rehabilitation, and pain management, he has helped thousands of patients regain their mobility and improve their quality of life.
              </p>
              <ul className="space-y-3 mb-8">
                {[
                  'Specialized in Orthopedic & Neurological Rehabilitation',
                  'Expert in Manual Therapy & Electrotherapy',
                  'Comprehensive Home Visit Facility',
                  'Personalized Treatment Plans for Every Patient',
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-gray-600">
                    <CheckCircle size={20} className="text-green-500 shrink-0 mt-0.5" />
                    <span className="text-sm">{item}</span>
                  </li>
                ))}
              </ul>
              <Link
                to="/about"
                className="inline-flex items-center gap-2 text-primary-600 font-semibold hover:text-primary-700 transition-colors group"
              >
                Learn More About Dr. Talib Ali
                <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 md:py-28 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4">
          <SectionHeader
            badge="Our Services"
            title="Comprehensive Physiotherapy Solutions"
            subtitle="We offer a wide range of evidence-based treatments tailored to your specific needs and recovery goals."
          />

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {services.map((service, i) => (
              <div
                key={i}
                className="group bg-white rounded-2xl p-7 border border-gray-100 hover:border-primary-100 hover:shadow-xl hover:shadow-primary-50 transition-all duration-300 hover:-translate-y-1"
              >
                <div className="w-14 h-14 bg-primary-50 group-hover:bg-primary-100 rounded-2xl flex items-center justify-center mb-5 transition-colors">
                  <service.icon size={26} className="text-primary-600" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-3">{service.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{service.desc}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              to="/services"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-primary-600 to-primary-700 text-white px-8 py-3.5 rounded-xl font-semibold hover:from-primary-700 hover:to-primary-800 transition-all shadow-lg shadow-primary-200"
            >
              View All Services
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* Home Visit Banner */}
      <section className="py-16 bg-gradient-to-r from-primary-700 via-primary-800 to-primary-900 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-72 h-72 bg-white rounded-full -translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full translate-x-1/3 translate-y-1/3" />
        </div>
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="flex items-center gap-5">
              <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center shrink-0">
                <HomeIcon size={32} className="text-white" />
              </div>
              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">Home Visit Available</h3>
                <p className="text-primary-200 max-w-lg">
                  Can't come to the clinic? No problem! Dr. Talib Ali provides professional physiotherapy treatment at your doorstep.
                </p>
              </div>
            </div>
            <a
              href="https://wa.me/917830732742?text=Hi%2C%20I%20would%20like%20to%20book%20a%20home%20visit."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-white text-primary-700 px-8 py-4 rounded-xl font-bold hover:bg-primary-50 transition-all shrink-0 shadow-lg"
            >
              Book Home Visit
              <ArrowRight size={18} />
            </a>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <SectionHeader
            badge="Testimonials"
            title="What Our Patients Say"
            subtitle="Real stories from real patients who trusted us with their care and recovery."
          />

          <div className="grid md:grid-cols-3 gap-6 md:gap-8">
            {testimonials.map((t, i) => (
              <div
                key={i}
                className="bg-gradient-to-br from-primary-50/50 to-white rounded-2xl p-7 border border-primary-50 hover:shadow-lg hover:shadow-primary-50 transition-all duration-300"
              >
                <Quote size={32} className="text-primary-200 mb-4" />
                <p className="text-gray-600 text-sm leading-relaxed mb-6">"{t.text}"</p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center">
                      <span className="text-primary-700 font-bold text-sm">{t.name[0]}</span>
                    </div>
                    <div>
                      <p className="font-semibold text-gray-800 text-sm">{t.name}</p>
                      <p className="text-xs text-gray-400">Patient</p>
                    </div>
                  </div>
                  <div className="flex gap-0.5">
                    {[...Array(t.rating)].map((_, j) => (
                      <Star key={j} size={14} className="text-yellow-400 fill-yellow-400" />
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Preview */}
      <section className="py-20 md:py-28 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4">
          <SectionHeader
            badge="Get In Touch"
            title="Visit Us Today"
            subtitle="Ready to start your recovery journey? Contact us to schedule your appointment."
          />

          <div className="grid md:grid-cols-3 gap-6">
            {[
              { icon: MapPin, title: 'Our Location', lines: ['Dr Mannan Ke Barabar Me,', 'Imli Chowk, Jalandhari Sarai, Budaun'], color: 'bg-blue-50', iconColor: 'text-blue-600' },
              { icon: Phone, title: 'Call Us', lines: ['+91 7830732742', 'Available Mon-Sat'], color: 'bg-green-50', iconColor: 'text-green-600' },
              { icon: Clock, title: 'Working Hours', lines: ['Mon - Sat: 9:00 AM - 8:00 PM', 'Sunday: By Appointment'], color: 'bg-purple-50', iconColor: 'text-purple-600' },
            ].map((item, i) => (
              <div key={i} className="bg-white rounded-2xl p-7 border border-gray-100 text-center hover:shadow-lg transition-all duration-300">
                <div className={`w-14 h-14 ${item.color} rounded-2xl flex items-center justify-center mx-auto mb-5`}>
                  <item.icon size={26} className={item.iconColor} />
                </div>
                <h3 className="font-bold text-gray-900 mb-3">{item.title}</h3>
                {item.lines.map((line, j) => (
                  <p key={j} className="text-gray-500 text-sm">{line}</p>
                ))}
              </div>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-primary-600 to-primary-700 text-white px-8 py-3.5 rounded-xl font-semibold hover:from-primary-700 hover:to-primary-800 transition-all shadow-lg shadow-primary-200"
            >
              Contact Us
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary-700 to-primary-900 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
            <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
              <path d="M 10 0 L 0 0 0 10" fill="none" stroke="white" strokeWidth="0.5"/>
            </pattern>
            <rect width="100" height="100" fill="url(#grid)"/>
          </svg>
        </div>
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-5">
            Ready to Start Your Recovery Journey?
          </h2>
          <p className="text-primary-200 text-lg mb-8 max-w-2xl mx-auto">
            Don't let pain hold you back. Book your appointment today and take the first step towards a pain-free life.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              to="/appointment"
              className="inline-flex items-center gap-2 bg-white text-primary-700 px-8 py-4 rounded-xl font-bold hover:bg-primary-50 transition-all shadow-lg"
            >
              Book Appointment
              <ArrowRight size={18} />
            </Link>
            <a
              href="tel:7830732742"
              className="inline-flex items-center gap-2 bg-white/10 text-white border border-white/20 px-8 py-4 rounded-xl font-bold hover:bg-white/20 transition-all"
            >
              <Phone size={18} />
              +91 7830732742
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
