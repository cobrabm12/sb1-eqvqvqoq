import { useState } from 'react';
import { Menu, X, Facebook, Instagram, Phone, Mail, MapPin } from 'lucide-react';

function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setMobileMenuOpen(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-stone-100">
      <header className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-sm shadow-md z-50">
        <nav className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="text-2xl font-bold text-teal-700">
              Healing Master UK
            </div>

            <button
              className="lg:hidden text-gray-700"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>

            <ul className="hidden lg:flex space-x-8 text-gray-700 font-medium">
              <li><button onClick={() => scrollToSection('home')} className="hover:text-teal-600 transition">Home</button></li>
              <li><button onClick={() => scrollToSection('reflexology')} className="hover:text-teal-600 transition">Reflexology</button></li>
              <li><button onClick={() => scrollToSection('massages')} className="hover:text-teal-600 transition">Massages</button></li>
              <li><button onClick={() => scrollToSection('treatments')} className="hover:text-teal-600 transition">About Treatments</button></li>
              <li><button onClick={() => scrollToSection('services')} className="hover:text-teal-600 transition">Services & Prices</button></li>
              <li><button onClick={() => scrollToSection('contact')} className="hover:text-teal-600 transition">Contact</button></li>
            </ul>
          </div>

          {mobileMenuOpen && (
            <ul className="lg:hidden mt-4 space-y-3 text-gray-700 font-medium">
              <li><button onClick={() => scrollToSection('home')} className="block hover:text-teal-600 transition">Home</button></li>
              <li><button onClick={() => scrollToSection('reflexology')} className="block hover:text-teal-600 transition">Reflexology</button></li>
              <li><button onClick={() => scrollToSection('massages')} className="block hover:text-teal-600 transition">Massages</button></li>
              <li><button onClick={() => scrollToSection('treatments')} className="block hover:text-teal-600 transition">About Treatments</button></li>
              <li><button onClick={() => scrollToSection('services')} className="block hover:text-teal-600 transition">Services & Prices</button></li>
              <li><button onClick={() => scrollToSection('contact')} className="block hover:text-teal-600 transition">Contact</button></li>
            </ul>
          )}
        </nav>
      </header>

      <main className="pt-20">
        <section id="home" className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-teal-50 via-emerald-50 to-cyan-50">
          <div className="container mx-auto px-4 py-20 text-center">
            <h1 className="text-5xl md:text-7xl font-bold text-gray-800 mb-6 leading-tight">
              Healing Master
            </h1>
            <p className="text-2xl md:text-3xl text-teal-700 mb-8 font-light">
              Alternative Medicine & Complementary Therapies
            </p>
            <div className="max-w-3xl mx-auto">
              <p className="text-lg md:text-xl text-gray-700 leading-relaxed">
                Mr. VIO is a healer with 27 years of international experience in Israel, Italy, Romania, and England
              </p>
            </div>
            <div className="mt-12">
              <button
                onClick={() => scrollToSection('contact')}
                className="bg-teal-600 hover:bg-teal-700 text-white px-8 py-4 rounded-full text-lg font-semibold transition transform hover:scale-105 shadow-lg"
              >
                Book Your Treatment
              </button>
            </div>
          </div>
        </section>

        <section className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center mb-16">
              <div className="inline-block bg-amber-100 text-amber-800 px-6 py-3 rounded-full mb-8 font-semibold text-lg shadow-md">
                Special Offer: Pay for a Feet Reading and get a Free Back Massage
              </div>
            </div>
          </div>
        </section>

        <section id="about" className="py-20 bg-gradient-to-b from-white to-teal-50">
          <div className="container mx-auto px-4">
            <div className="max-w-5xl mx-auto">
              <h2 className="text-4xl md:text-5xl font-bold text-center text-gray-800 mb-12">
                Who is Vio?
              </h2>
              <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
                <p className="text-xl text-gray-700 leading-relaxed mb-6">
                  Welcome to the world of healing, guided by Mr. VIO
                </p>
                <p className="text-lg text-gray-600 leading-relaxed">
                  With over 27 years of international healing experience spanning across Israel, Italy, Romania, and England, Mr. Vio brings a wealth of knowledge and expertise in alternative medicine and complementary therapies. His holistic approach combines ancient wisdom with modern techniques to provide personalized care for each client.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="py-20 bg-teal-50">
          <div className="container mx-auto px-4">
            <div className="max-w-5xl mx-auto">
              <h2 className="text-4xl md:text-5xl font-bold text-center text-gray-800 mb-12">
                Personalized Treatments
              </h2>
              <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
                <p className="text-lg text-gray-700 leading-relaxed">
                  Every client is unique, and so should be their treatment. Mr. Vio believes in creating specific blends of teas, oils, and extracts tailored to each individual's needs. This personalized approach ensures that you receive the most effective treatment for your specific condition and wellbeing goals.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="treatments" className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <h2 className="text-4xl md:text-5xl font-bold text-center text-gray-800 mb-16">
              Treatment Specialties
            </h2>
            <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
              <div className="bg-gradient-to-br from-teal-50 to-cyan-50 rounded-xl p-8 shadow-lg hover:shadow-xl transition">
                <h3 className="text-2xl font-bold text-teal-700 mb-4">Feet Reading</h3>
                <p className="text-gray-700 leading-relaxed">
                  Discover insights about your health through the ancient art of feet reading. Mr. Vio can identify imbalances and provide guidance for your healing journey.
                </p>
              </div>
              <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl p-8 shadow-lg hover:shadow-xl transition">
                <h3 className="text-2xl font-bold text-teal-700 mb-4">Reflexology & Massages</h3>
                <p className="text-gray-700 leading-relaxed">
                  Experience the therapeutic benefits of reflexology combined with various massage techniques to promote deep relaxation and healing.
                </p>
              </div>
              <div className="bg-gradient-to-br from-cyan-50 to-emerald-50 rounded-xl p-8 shadow-lg hover:shadow-xl transition">
                <h3 className="text-2xl font-bold text-teal-700 mb-4">Phytotherapy</h3>
                <p className="text-gray-700 leading-relaxed">
                  Harness the power of plants with customized herbal treatments designed to address your specific health concerns naturally.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="services" className="py-20 bg-gradient-to-b from-teal-50 to-emerald-50">
          <div className="container mx-auto px-4">
            <h2 className="text-4xl md:text-5xl font-bold text-center text-gray-800 mb-16">
              Services Offered
            </h2>
            <div className="max-w-4xl mx-auto">
              <div className="grid md:grid-cols-2 gap-6">
                {[
                  'Swedish Massage',
                  'Deep Tissue Massage',
                  'Relaxing Massage',
                  'Healing Massage',
                  'Indian Head Massage',
                  'Hot Stone Massage',
                  'Reflexology',
                  'Herbal Therapy',
                  'Crystal & Gemmo Therapy',
                  'Acupressure Therapy',
                  'Colour Therapy',
                  'Tinctures Therapy'
                ].map((service) => (
                  <div
                    key={service}
                    className="bg-white rounded-lg p-6 shadow-md hover:shadow-lg transition flex items-center"
                  >
                    <div className="w-2 h-2 bg-teal-600 rounded-full mr-4"></div>
                    <span className="text-lg text-gray-700 font-medium">{service}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="reflexology" className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-5xl mx-auto">
              <h2 className="text-4xl md:text-5xl font-bold text-center text-gray-800 mb-12">
                Reflexology
              </h2>
              <div className="bg-gradient-to-br from-teal-50 to-cyan-50 rounded-2xl shadow-xl p-8 md:p-12">
                <p className="text-lg text-gray-700 leading-relaxed mb-6">
                  Reflexology is a therapeutic method of relieving pain by stimulating predefined pressure points on the feet and hands. This controlled pressure alleviates the source of discomfort and promotes healing throughout the body.
                </p>
                <p className="text-lg text-gray-700 leading-relaxed">
                  With Mr. Vio's extensive experience, each reflexology session is tailored to address your specific needs, whether you're seeking stress relief, pain management, or overall wellness improvement.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="massages" className="py-20 bg-gradient-to-b from-teal-50 to-white">
          <div className="container mx-auto px-4">
            <div className="max-w-5xl mx-auto">
              <h2 className="text-4xl md:text-5xl font-bold text-center text-gray-800 mb-12">
                Massage Therapies
              </h2>
              <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
                <p className="text-lg text-gray-700 leading-relaxed mb-6">
                  From Swedish to Deep Tissue, Hot Stone to Indian Head Massage, Mr. Vio offers a comprehensive range of massage therapies. Each technique is applied with expert precision to promote relaxation, reduce muscle tension, and enhance your overall wellbeing.
                </p>
                <p className="text-lg text-gray-700 leading-relaxed">
                  Whether you need therapeutic healing or simply wish to unwind, these massage treatments provide both physical and mental benefits that last long after your session.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className="py-20 bg-gradient-to-br from-teal-600 to-cyan-700 text-white">
          <div className="container mx-auto px-4">
            <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">
              Contact Us
            </h2>
            <div className="max-w-4xl mx-auto">
              <div className="grid md:grid-cols-2 gap-8">
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-8">
                  <h3 className="text-2xl font-bold mb-6">Get In Touch</h3>
                  <div className="space-y-6">
                    <div className="flex items-start">
                      <MapPin className="mr-4 mt-1 flex-shrink-0" size={24} />
                      <div>
                        <p className="font-semibold mb-1">Address</p>
                        <p className="text-teal-50">34 Sylvan Avenue, Chadwell Heath<br />Romford, Essex, RM6 6BE</p>
                      </div>
                    </div>
                    <div className="flex items-center">
                      <Phone className="mr-4 flex-shrink-0" size={24} />
                      <div>
                        <p className="font-semibold mb-1">Phone</p>
                        <a href="tel:+447503077222" className="text-teal-50 hover:text-white transition">+44 7503 077222</a>
                      </div>
                    </div>
                    <div className="flex items-center">
                      <Mail className="mr-4 flex-shrink-0" size={24} />
                      <div>
                        <p className="font-semibold mb-1">Email</p>
                        <a href="mailto:vio_therapy@yahoo.co.uk" className="text-teal-50 hover:text-white transition">vio_therapy@yahoo.co.uk</a>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-8">
                  <h3 className="text-2xl font-bold mb-6">Follow Us</h3>
                  <div className="flex space-x-6">
                    <a
                      href="https://facebook.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-white/20 hover:bg-white/30 p-4 rounded-full transition transform hover:scale-110"
                    >
                      <Facebook size={32} />
                    </a>
                    <a
                      href="https://instagram.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-white/20 hover:bg-white/30 p-4 rounded-full transition transform hover:scale-110"
                    >
                      <Instagram size={32} />
                    </a>
                  </div>
                  <div className="mt-8">
                    <p className="text-lg leading-relaxed text-teal-50">
                      Stay connected with us on social media for updates, health tips, and special offers.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <footer className="bg-gray-900 text-gray-300 py-8">
          <div className="container mx-auto px-4 text-center">
            <p>&copy; 2025 Healing Master UK. All rights reserved.</p>
            <p className="mt-2 text-sm">Alternative Medicine & Complementary Therapies</p>
          </div>
        </footer>
      </main>
    </div>
  );
}

export default App;
