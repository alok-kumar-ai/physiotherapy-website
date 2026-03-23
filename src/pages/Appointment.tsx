import { useState } from 'react';
import { 
  Calendar, User, Phone, FileText, Clock, 
  CheckCircle, ArrowRight, Shield, Heart, Star, Hash
} from 'lucide-react';

export default function Appointment() {
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    phone: '',
    problem: '',
    date: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Build WhatsApp message
    const message = `Hello Dr. Talib Ali,%0A%0AI would like to book an appointment.%0A%0A*Name:* ${formData.name}%0A*Age:* ${formData.age}%0A*Phone:* ${formData.phone}%0A*Problem:* ${formData.problem}%0A*Preferred Date:* ${formData.date}%0A%0APlease confirm my appointment. Thank you!`;
    window.open(`https://wa.me/917830732742?text=${message}`, '_blank');
    setSubmitted(true);
  };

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
            Appointment
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-5">
            Book Your Appointment
          </h1>
          <p className="text-primary-200 text-lg max-w-2xl mx-auto">
            Take the first step towards recovery. Fill in the form below and we'll confirm your appointment.
          </p>
        </div>
      </section>

      {/* Form Section */}
      <section className="py-20 md:py-28 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-5 gap-10 lg:gap-16">
            {/* Form */}
            <div className="lg:col-span-3">
              {submitted ? (
                <div className="bg-white rounded-3xl p-10 md:p-12 border border-gray-100 shadow-xl text-center">
                  <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-6">
                    <CheckCircle size={40} className="text-green-500" />
                  </div>
                  <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">Appointment Request Sent!</h2>
                  <p className="text-gray-500 mb-6 max-w-md mx-auto">
                    Your appointment request has been sent via WhatsApp. Dr. Talib Ali will confirm your appointment shortly.
                  </p>
                  <button
                    onClick={() => { setSubmitted(false); setFormData({ name: '', age: '', phone: '', problem: '', date: '' }); }}
                    className="inline-flex items-center gap-2 bg-primary-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-primary-700 transition-all"
                  >
                    Book Another Appointment
                  </button>
                </div>
              ) : (
                <div className="bg-white rounded-3xl p-8 md:p-10 border border-gray-100 shadow-xl">
                  <h2 className="text-2xl font-bold text-gray-900 mb-2">Fill in Your Details</h2>
                  <p className="text-gray-500 text-sm mb-8">All fields are required. Your information is kept confidential.</p>

                  <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Name */}
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        <span className="flex items-center gap-2">
                          <User size={16} className="text-primary-500" />
                          Full Name
                        </span>
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        placeholder="Enter your full name"
                        className="w-full px-5 py-3.5 rounded-xl border border-gray-200 focus:border-primary-400 focus:ring-4 focus:ring-primary-50 outline-none transition-all text-gray-800 placeholder:text-gray-400"
                      />
                    </div>

                    {/* Age & Phone */}
                    <div className="grid sm:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                          <span className="flex items-center gap-2">
                            <Hash size={16} className="text-primary-500" />
                            Age
                          </span>
                        </label>
                        <input
                          type="number"
                          name="age"
                          value={formData.age}
                          onChange={handleChange}
                          required
                          min="1"
                          max="120"
                          placeholder="Your age"
                          className="w-full px-5 py-3.5 rounded-xl border border-gray-200 focus:border-primary-400 focus:ring-4 focus:ring-primary-50 outline-none transition-all text-gray-800 placeholder:text-gray-400"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                          <span className="flex items-center gap-2">
                            <Phone size={16} className="text-primary-500" />
                            Phone Number
                          </span>
                        </label>
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          required
                          placeholder="Your phone number"
                          className="w-full px-5 py-3.5 rounded-xl border border-gray-200 focus:border-primary-400 focus:ring-4 focus:ring-primary-50 outline-none transition-all text-gray-800 placeholder:text-gray-400"
                        />
                      </div>
                    </div>

                    {/* Problem */}
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        <span className="flex items-center gap-2">
                          <FileText size={16} className="text-primary-500" />
                          Describe Your Problem
                        </span>
                      </label>
                      <textarea
                        name="problem"
                        value={formData.problem}
                        onChange={handleChange}
                        required
                        rows={4}
                        placeholder="Briefly describe your condition or symptoms..."
                        className="w-full px-5 py-3.5 rounded-xl border border-gray-200 focus:border-primary-400 focus:ring-4 focus:ring-primary-50 outline-none transition-all text-gray-800 placeholder:text-gray-400 resize-none"
                      />
                    </div>

                    {/* Date */}
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        <span className="flex items-center gap-2">
                          <Calendar size={16} className="text-primary-500" />
                          Preferred Date
                        </span>
                      </label>
                      <input
                        type="date"
                        name="date"
                        value={formData.date}
                        onChange={handleChange}
                        required
                        className="w-full px-5 py-3.5 rounded-xl border border-gray-200 focus:border-primary-400 focus:ring-4 focus:ring-primary-50 outline-none transition-all text-gray-800"
                      />
                    </div>

                    {/* Submit */}
                    <button
                      type="submit"
                      className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-primary-600 to-primary-700 text-white px-8 py-4 rounded-xl font-bold text-lg hover:from-primary-700 hover:to-primary-800 transition-all shadow-lg shadow-primary-200 hover:shadow-xl hover:shadow-primary-300"
                    >
                      Book Now
                      <ArrowRight size={20} />
                    </button>

                    <p className="text-center text-xs text-gray-400">
                      By submitting, you agree to be contacted by our team for appointment confirmation.
                    </p>
                  </form>
                </div>
              )}
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-2 space-y-6">
              {/* Why Choose Us */}
              <div className="bg-white rounded-2xl p-7 border border-gray-100 shadow-sm">
                <h3 className="font-bold text-gray-900 text-lg mb-5">Why Choose Us?</h3>
                <ul className="space-y-4">
                  {[
                    { icon: Shield, text: '10+ Years of Clinical Experience' },
                    { icon: Heart, text: 'Personalized Treatment Plans' },
                    { icon: Star, text: '5000+ Happy Patients' },
                    { icon: Clock, text: 'Flexible Appointment Times' },
                  ].map((item, i) => (
                    <li key={i} className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-primary-50 rounded-xl flex items-center justify-center shrink-0">
                        <item.icon size={18} className="text-primary-600" />
                      </div>
                      <span className="text-gray-600 text-sm font-medium">{item.text}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Working Hours */}
              <div className="bg-gradient-to-br from-primary-600 to-primary-800 rounded-2xl p-7 text-white">
                <h3 className="font-bold text-lg mb-5 flex items-center gap-2">
                  <Clock size={20} />
                  Working Hours
                </h3>
                <ul className="space-y-3">
                  {[
                    { day: 'Monday - Friday', time: '9:00 AM - 8:00 PM' },
                    { day: 'Saturday', time: '9:00 AM - 6:00 PM' },
                    { day: 'Sunday', time: 'By Appointment' },
                  ].map((item, i) => (
                    <li key={i} className="flex justify-between items-center text-sm py-2 border-b border-white/10 last:border-0">
                      <span className="text-primary-100">{item.day}</span>
                      <span className="font-semibold">{item.time}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Direct Contact */}
              <div className="bg-white rounded-2xl p-7 border border-gray-100 shadow-sm">
                <h3 className="font-bold text-gray-900 text-lg mb-4">Prefer to Call?</h3>
                <p className="text-gray-500 text-sm mb-5">
                  Speak directly with our team to book your appointment.
                </p>
                <a
                  href="tel:7830732742"
                  className="flex items-center justify-center gap-2 bg-green-500 text-white px-6 py-3.5 rounded-xl font-semibold hover:bg-green-600 transition-all w-full"
                >
                  <Phone size={18} />
                  Call: +91 7830732742
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
