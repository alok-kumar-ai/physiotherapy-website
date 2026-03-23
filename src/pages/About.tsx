import { Link } from 'react-router-dom';
import { 
  CheckCircle, Award, Target, Eye, Heart, 
  ArrowRight, BookOpen, Users, Stethoscope, Shield
} from 'lucide-react';
import SectionHeader from '../components/SectionHeader';

const qualifications = [
  'Bachelor of Physiotherapy (B.P.T)',
  'Advanced Training in Manual Therapy',
  'Certified in Electrotherapy Techniques',
  'Specialized in Orthopedic Rehabilitation',
  'Expert in Neurological Physiotherapy',
  'Trained in Sports Injury Management',
];

const specializations = [
  { icon: Stethoscope, title: 'Orthopedic Physiotherapy', desc: 'Treatment of musculoskeletal injuries, joint disorders, and post-surgical rehabilitation.' },
  { icon: Heart, title: 'Neurological Rehabilitation', desc: 'Specialized care for stroke, spinal cord injuries, and neurological conditions.' },
  { icon: Shield, title: 'Pain Management', desc: 'Evidence-based approaches to manage chronic and acute pain effectively.' },
  { icon: Users, title: 'Geriatric Physiotherapy', desc: 'Gentle and effective treatment plans for elderly patients with mobility issues.' },
  { icon: BookOpen, title: 'Sports Rehabilitation', desc: 'Helping athletes recover from injuries and return to peak performance.' },
  { icon: Award, title: 'Manual Therapy', desc: 'Hands-on techniques including myofascial release, joint mobilization, and PNF.' },
];

const values = [
  { icon: Heart, title: 'Patient First', desc: 'Every treatment decision is made with the patient\'s best interest at heart.' },
  { icon: Award, title: 'Excellence', desc: 'We strive for the highest standards in physiotherapy care and outcomes.' },
  { icon: Shield, title: 'Trust', desc: 'Building lasting relationships based on trust, transparency, and genuine care.' },
  { icon: Users, title: 'Compassion', desc: 'We treat every patient with empathy, respect, and understanding.' },
];

export default function About() {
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
            About Us
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-5">
            Your Health, Our Priority
          </h1>
          <p className="text-primary-200 text-lg max-w-2xl mx-auto">
            Learn about our journey, our expertise, and our commitment to providing the best physiotherapy care in Lucknow.
          </p>
        </div>
      </section>

      {/* Doctor Profile */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div className="relative">
              <div className="rounded-3xl overflow-hidden shadow-2xl">
                <img
                  src="/images/doctor-portrait.jpg"
                  alt="Dr. Talib Ali - Consultant & Physiotherapist"
                  className="w-full h-[450px] md:h-[550px] object-cover"
                />
              </div>
              <div className="absolute -bottom-6 left-6 right-6 bg-white rounded-2xl p-5 shadow-xl md:left-auto md:right-auto md:-bottom-8 md:-right-8">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 bg-primary-50 rounded-xl flex items-center justify-center">
                    <Award size={28} className="text-primary-600" />
                  </div>
                  <div>
                    <p className="font-bold text-gray-900 text-lg">Dr. Talib Ali (P.T)</p>
                    <p className="text-primary-600 text-sm font-medium">Consultant & Physiotherapist</p>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase mb-4 bg-primary-50 text-primary-600 border border-primary-100">
                Meet Your Physiotherapist
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Dr. Talib Ali <span className="text-primary-600">(P.T)</span>
              </h2>
              <p className="text-gray-500 leading-relaxed mb-4">
                Dr. Talib Ali is a renowned physiotherapist based in Lucknow with over 10 years of clinical experience. He is the founder and chief physiotherapist at Rayyan Physiotherapy Center, where he leads a patient-centered approach to rehabilitation and pain management.
              </p>
              <p className="text-gray-500 leading-relaxed mb-6">
                With extensive training in manual therapy, electrotherapy, and rehabilitation sciences, Dr. Talib Ali has successfully treated thousands of patients suffering from orthopedic, neurological, and sports-related conditions. His dedication to continuous learning and adopting the latest evidence-based techniques ensures the best outcomes for every patient.
              </p>

              <h3 className="font-bold text-gray-900 mb-4">Qualifications & Training</h3>
              <ul className="space-y-2.5 mb-8">
                {qualifications.map((q, i) => (
                  <li key={i} className="flex items-start gap-3 text-gray-600">
                    <CheckCircle size={18} className="text-green-500 shrink-0 mt-0.5" />
                    <span className="text-sm">{q}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Specializations */}
      <section className="py-20 md:py-28 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4">
          <SectionHeader
            badge="Expertise"
            title="Areas of Specialization"
            subtitle="Dr. Talib Ali brings deep expertise across multiple domains of physiotherapy care."
          />

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {specializations.map((spec, i) => (
              <div key={i} className="bg-white rounded-2xl p-7 border border-gray-100 hover:border-primary-100 hover:shadow-xl hover:shadow-primary-50 transition-all duration-300 group">
                <div className="w-14 h-14 bg-primary-50 group-hover:bg-primary-100 rounded-2xl flex items-center justify-center mb-5 transition-colors">
                  <spec.icon size={26} className="text-primary-600" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-3">{spec.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{spec.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Mission */}
            <div className="bg-gradient-to-br from-primary-600 to-primary-800 rounded-3xl p-8 md:p-10 text-white relative overflow-hidden">
              <div className="absolute top-0 right-0 w-48 h-48 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/3" />
              <div className="relative z-10">
                <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center mb-6">
                  <Target size={28} className="text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-4">Our Mission</h3>
                <p className="text-primary-100 leading-relaxed">
                  To provide accessible, high-quality physiotherapy services that empower patients to restore their movement, overcome pain, and achieve their highest level of physical function. We are committed to delivering personalized care with compassion, integrity, and clinical excellence.
                </p>
              </div>
            </div>

            {/* Vision */}
            <div className="bg-gradient-to-br from-accent-500 to-accent-600 rounded-3xl p-8 md:p-10 text-white relative overflow-hidden">
              <div className="absolute top-0 right-0 w-48 h-48 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/3" />
              <div className="relative z-10">
                <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center mb-6">
                  <Eye size={28} className="text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-4">Our Vision</h3>
                <p className="text-accent-100 leading-relaxed">
                  To be the most trusted and preferred physiotherapy center in Lucknow, known for exceptional patient outcomes, innovative treatment approaches, and a caring environment that puts patients first. We envision a community where everyone has access to quality rehabilitation care.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 md:py-28 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4">
          <SectionHeader
            badge="Our Values"
            title="What We Stand For"
            subtitle="Our core values guide every interaction and treatment decision at Rayyan Physiotherapy Center."
          />

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v, i) => (
              <div key={i} className="text-center bg-white rounded-2xl p-7 border border-gray-100 hover:shadow-lg transition-all duration-300">
                <div className="w-16 h-16 bg-primary-50 rounded-2xl flex items-center justify-center mx-auto mb-5">
                  <v.icon size={28} className="text-primary-600" />
                </div>
                <h3 className="font-bold text-gray-900 mb-2">{v.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Clinic Image */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <SectionHeader
            badge="Our Clinic"
            title="State-of-the-Art Facility"
            subtitle="Our modern, well-equipped clinic is designed to provide the most comfortable and effective treatment experience."
          />
          <div className="grid md:grid-cols-2 gap-6">
            <div className="rounded-3xl overflow-hidden shadow-xl">
              <img src="/images/clinic-interior.jpg" alt="Rayyan Physiotherapy Center - Modern Clinic Interior" className="w-full h-[300px] md:h-[400px] object-cover hover:scale-105 transition-transform duration-500" />
            </div>
            <div className="rounded-3xl overflow-hidden shadow-xl">
              <img src="/images/rehab-exercise.jpg" alt="Rehabilitation Exercise Session" className="w-full h-[300px] md:h-[400px] object-cover hover:scale-105 transition-transform duration-500" />
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gradient-to-r from-primary-700 to-primary-900">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-5">Start Your Healing Journey Today</h2>
          <p className="text-primary-200 text-lg mb-8 max-w-2xl mx-auto">
            Experience the difference that expert care makes. Book your consultation with Dr. Talib Ali today.
          </p>
          <Link
            to="/appointment"
            className="inline-flex items-center gap-2 bg-white text-primary-700 px-8 py-4 rounded-xl font-bold hover:bg-primary-50 transition-all shadow-lg"
          >
            Book Appointment
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </div>
  );
}
