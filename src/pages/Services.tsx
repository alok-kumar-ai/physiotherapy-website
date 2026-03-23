import { Link } from 'react-router-dom';
import { 
  ArrowRight, Flame, Move, Hand, Snowflake, Droplets, Zap,
  RotateCcw, Footprints, Activity, Brain, Scissors, Home as HomeIcon,
  Target, Grip, HeartPulse, CircleDot
} from 'lucide-react';
import SectionHeader from '../components/SectionHeader';

interface ServiceItem {
  name: string;
  desc: string;
}

interface ServiceCategory {
  icon: React.ElementType;
  title: string;
  color: string;
  bgColor: string;
  services: ServiceItem[];
}

const evaluationServices: ServiceCategory[] = [
  {
    icon: Flame,
    title: 'Heat Therapy',
    color: 'text-orange-600',
    bgColor: 'bg-orange-50',
    services: [
      { name: 'Hydrocollator Packs', desc: 'Moist heat therapy for deep tissue relaxation and pain relief.' },
      { name: 'Therapeutic Ultrasound', desc: 'Deep heating using sound waves to promote healing and reduce inflammation.' },
      { name: 'Paraffin Wax Therapy', desc: 'Warm wax treatment for joint stiffness and arthritis pain relief.' },
    ],
  },
  {
    icon: Move,
    title: 'Traction Therapy',
    color: 'text-blue-600',
    bgColor: 'bg-blue-50',
    services: [
      { name: 'Cervical Traction', desc: 'Gentle neck stretching to relieve nerve compression and neck pain.' },
      { name: 'Lumbar Traction', desc: 'Lower back decompression for disc herniation and sciatica relief.' },
      { name: 'Manual Traction', desc: 'Hands-on traction techniques for precise spinal decompression.' },
    ],
  },
  {
    icon: Hand,
    title: 'Manual Therapy',
    color: 'text-purple-600',
    bgColor: 'bg-purple-50',
    services: [
      { name: 'Myofascial Release', desc: 'Soft tissue manipulation to release fascial restrictions and pain.' },
      { name: 'Joint Mobilization', desc: 'Gentle joint movements to restore range of motion and reduce stiffness.' },
      { name: 'PNF Techniques', desc: 'Proprioceptive neuromuscular facilitation for improved flexibility and strength.' },
      { name: 'Muscle Energy Technique', desc: 'Active muscle contractions to improve joint function and alignment.' },
    ],
  },
  {
    icon: Snowflake,
    title: 'Cryotherapy',
    color: 'text-cyan-600',
    bgColor: 'bg-cyan-50',
    services: [
      { name: 'Ice Massage', desc: 'Targeted cold therapy for acute inflammation and swelling reduction.' },
      { name: 'Cold Pack Application', desc: 'Sustained cooling for pain relief and muscle spasm reduction.' },
      { name: 'Spray & Stretch', desc: 'Vapocoolant spray with stretching for trigger point release.' },
    ],
  },
  {
    icon: Droplets,
    title: 'Hydrotherapy',
    color: 'text-teal-600',
    bgColor: 'bg-teal-50',
    services: [
      { name: 'Whirlpool Therapy', desc: 'Warm water circulation for pain relief and wound healing.' },
      { name: 'Ultrasound in Water', desc: 'Underwater ultrasound for treating irregular body surfaces.' },
    ],
  },
  {
    icon: Zap,
    title: 'Electrotherapy',
    color: 'text-yellow-600',
    bgColor: 'bg-yellow-50',
    services: [
      { name: 'Microcurrent Therapy', desc: 'Low-level electrical stimulation for tissue healing and pain control.' },
      { name: 'Interferential Current (IFC)', desc: 'Deep tissue stimulation for pain relief and muscle activation.' },
      { name: 'E-Stim (TENS/EMS)', desc: 'Electrical nerve and muscle stimulation for pain and rehabilitation.' },
      { name: 'Russian Stimulation', desc: 'High-frequency stimulation for muscle strengthening and re-education.' },
      { name: 'Iontophoresis', desc: 'Medication delivery through skin using electrical current.' },
      { name: 'Phonophoresis', desc: 'Ultrasound-assisted medication absorption for targeted treatment.' },
    ],
  },
];

const rehabPrograms: ServiceItem[] = [
  { name: 'Balance Rehabilitation Program', desc: 'Specialized exercises to improve balance, coordination, and fall prevention.' },
  { name: 'Foot & Ankle Rehabilitation', desc: 'Comprehensive therapy for sprains, fractures, and chronic ankle instability.' },
  { name: 'Back Rehabilitation', desc: 'Targeted treatment for lower back pain, disc problems, and spinal conditions.' },
  { name: 'Knee Rehabilitation', desc: 'Recovery programs for knee injuries, ACL tears, and knee replacement surgery.' },
  { name: 'Neck Rehabilitation', desc: 'Treatment for cervical pain, whiplash, and neck stiffness conditions.' },
  { name: 'Shoulder Rehabilitation', desc: 'Therapy for frozen shoulder, rotator cuff injuries, and shoulder impingement.' },
  { name: 'Elbow Rehabilitation', desc: 'Treatment for tennis elbow, golfer\'s elbow, and post-fracture recovery.' },
  { name: 'CVA Rehabilitation', desc: 'Stroke recovery program focusing on motor function and daily living activities.' },
  { name: 'Pre-Operative Program', desc: 'Strengthening and preparation exercises before surgical procedures.' },
  { name: 'Post-Operative Program', desc: 'Guided recovery and rehabilitation after orthopedic and other surgeries.' },
  { name: 'Home Exercise Program', desc: 'Customized exercise routines designed to continue your recovery at home.' },
  { name: 'TMJ Treatment', desc: 'Jaw joint therapy for pain, clicking, locking, and muscle tension.' },
];

const otherServices = [
  {
    icon: Target,
    title: 'Acupuncture & Acupressure',
    desc: 'Traditional Chinese medicine techniques using precise needle placement and pressure points to stimulate natural healing, relieve chronic pain, reduce stress, and restore energy balance throughout the body.',
  },
  {
    icon: Grip,
    title: 'Hand Therapy Program',
    desc: 'Comprehensive hand rehabilitation including Range of Motion exercises, Progressive Strengthening, Edema Management, and Scar Modification techniques for post-surgical and injury recovery.',
  },
];

export default function Services() {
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
            Our Services
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-5">
            Expert Physiotherapy Services
          </h1>
          <p className="text-primary-200 text-lg max-w-2xl mx-auto">
            Comprehensive evaluation, treatment, and rehabilitation services using the latest evidence-based techniques.
          </p>
        </div>
      </section>

      {/* Evaluation & Treatment */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <SectionHeader
            badge="Evaluation & Treatment"
            title="Advanced Treatment Modalities"
            subtitle="We offer a complete range of therapeutic treatments using state-of-the-art equipment and proven techniques."
          />

          <div className="space-y-12">
            {evaluationServices.map((category, i) => (
              <div key={i} className="bg-gradient-to-br from-gray-50 to-white rounded-3xl border border-gray-100 overflow-hidden">
                {/* Category Header */}
                <div className="p-6 md:p-8 border-b border-gray-100">
                  <div className="flex items-center gap-4">
                    <div className={`w-14 h-14 ${category.bgColor} rounded-2xl flex items-center justify-center`}>
                      <category.icon size={26} className={category.color} />
                    </div>
                    <div>
                      <h3 className="text-xl md:text-2xl font-bold text-gray-900">{category.title}</h3>
                      <p className="text-gray-500 text-sm">{category.services.length} treatments available</p>
                    </div>
                  </div>
                </div>
                {/* Services Grid */}
                <div className="p-6 md:p-8">
                  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
                    {category.services.map((service, j) => (
                      <div key={j} className="bg-white rounded-xl p-5 border border-gray-100 hover:border-primary-100 hover:shadow-md transition-all duration-300">
                        <div className="flex items-start gap-3">
                          <CircleDot size={18} className={`${category.color} shrink-0 mt-0.5`} />
                          <div>
                            <h4 className="font-semibold text-gray-900 text-sm mb-1.5">{service.name}</h4>
                            <p className="text-gray-500 text-xs leading-relaxed">{service.desc}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Rehabilitation Programs */}
      <section className="py-20 md:py-28 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4">
          <SectionHeader
            badge="Rehabilitation"
            title="Rehabilitation Programs"
            subtitle="Structured recovery programs designed to restore function, build strength, and get you back to doing what you love."
          />

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {rehabPrograms.map((program, i) => {
              const icons = [RotateCcw, Footprints, Activity, HeartPulse, Move, Hand, Grip, Brain, Scissors, HeartPulse, HomeIcon, Target];
              const Icon = icons[i % icons.length];
              return (
                <div key={i} className="bg-white rounded-2xl p-6 border border-gray-100 hover:border-primary-100 hover:shadow-lg hover:shadow-primary-50 transition-all duration-300 group hover:-translate-y-1">
                  <div className="w-12 h-12 bg-primary-50 group-hover:bg-primary-100 rounded-xl flex items-center justify-center mb-4 transition-colors">
                    <Icon size={22} className="text-primary-600" />
                  </div>
                  <h3 className="font-bold text-gray-900 text-sm mb-2">{program.name}</h3>
                  <p className="text-gray-500 text-xs leading-relaxed">{program.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Other Services */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <SectionHeader
            badge="Specialized Care"
            title="Other Services"
            subtitle="Additional specialized therapies for comprehensive care."
          />

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {otherServices.map((service, i) => (
              <div key={i} className="bg-gradient-to-br from-primary-50 to-white rounded-3xl p-8 border border-primary-100 hover:shadow-xl hover:shadow-primary-50 transition-all duration-300">
                <div className="w-16 h-16 bg-primary-100 rounded-2xl flex items-center justify-center mb-6">
                  <service.icon size={30} className="text-primary-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 md:py-28 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4">
          <SectionHeader
            badge="How It Works"
            title="Your Treatment Journey"
            subtitle="A simple, transparent process designed to get you the best care."
          />

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { step: '01', title: 'Initial Assessment', desc: 'Comprehensive evaluation of your condition, medical history, and goals.' },
              { step: '02', title: 'Diagnosis', desc: 'Accurate identification of the root cause and contributing factors.' },
              { step: '03', title: 'Treatment Plan', desc: 'Personalized treatment strategy tailored to your specific needs.' },
              { step: '04', title: 'Recovery', desc: 'Guided rehabilitation with progress monitoring and home exercise support.' },
            ].map((item, i) => (
              <div key={i} className="text-center relative">
                <div className="w-16 h-16 bg-primary-600 rounded-2xl flex items-center justify-center mx-auto mb-5 text-white font-bold text-lg shadow-lg shadow-primary-200">
                  {item.step}
                </div>
                {i < 3 && (
                  <div className="hidden lg:block absolute top-8 left-[60%] w-[80%] h-0.5 bg-primary-100" />
                )}
                <h3 className="font-bold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gradient-to-r from-primary-700 to-primary-900">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-5">Need Professional Physiotherapy Care?</h2>
          <p className="text-primary-200 text-lg mb-8 max-w-2xl mx-auto">
            Book your appointment today and let us help you on your road to recovery.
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
              Call: +91 7830732742
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
