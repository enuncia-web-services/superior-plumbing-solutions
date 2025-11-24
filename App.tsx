import React, { useState } from 'react';
import { 
  Menu, X, Phone, MapPin, Clock, Star, 
  Wrench, Droplets, Flame, Hammer, 
  CheckCircle, ArrowRight, ChevronRight, Facebook, Twitter, Instagram
} from 'lucide-react';
import Button from './components/Button';
import BookingModal from './components/BookingModal';
import AIChatbot from './components/AIChatbot';
import { ServiceItem, Review } from './types';

function App() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);

  const toggleBookingModal = () => setIsBookingModalOpen(!isBookingModalOpen);

  // Data Constants
  const services: ServiceItem[] = [
    { id: 'drain', title: 'Drain Cleaning', description: 'Remove clogs and blockage with advanced hydro-jetting.', iconName: 'Droplets' },
    { id: 'leak', title: 'Leak Repairs', description: 'Expert detection and repair for hidden water leaks.', iconName: 'Wrench' },
    { id: 'water-heater', title: 'Water Heaters', description: 'Installation and repair for tank and tankless systems.', iconName: 'Flame' },
    { id: 'fixture', title: 'Fixture Upgrades', description: 'Modern faucets, showers, and toilets installed.', iconName: 'Hammer' },
    { id: 'gas', title: 'Gas Line Repairs', description: 'Safe and certified gas line maintenance and repair.', iconName: 'Flame' },
    { id: 'emergency', title: '24/7 Emergency', description: 'Available around the clock for urgent plumbing needs.', iconName: 'Clock' },
  ];

  const reviews: Review[] = [
    { id: 1, name: "Sarah M.", rating: 5, text: "Came out within an hour on a Sunday for a burst pipe. Lifesavers!", location: "Houston" },
    { id: 2, name: "James T.", rating: 5, text: "Honest pricing and excellent work on our new water heater.", location: "The Woodlands" },
    { id: 3, name: "Elena R.", rating: 5, text: "Clean, professional, and fixed my drain issue quickly.", location: "Cypress" },
  ];

  // Helper to render icon
  const renderIcon = (name: string) => {
    switch(name) {
      case 'Droplets': return <Droplets className="w-8 h-8 text-blue-600" />;
      case 'Wrench': return <Wrench className="w-8 h-8 text-blue-600" />;
      case 'Flame': return <Flame className="w-8 h-8 text-blue-600" />;
      case 'Hammer': return <Hammer className="w-8 h-8 text-blue-600" />;
      case 'Clock': return <Clock className="w-8 h-8 text-blue-600" />;
      default: return <Wrench className="w-8 h-8 text-blue-600" />;
    }
  };

  return (
    <div className="min-h-screen bg-white text-slate-800 font-sans">
      {/* Top Bar */}
      <div className="bg-slate-900 text-slate-300 text-sm py-2 px-4 hidden md:block">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex gap-6">
            <span className="flex items-center gap-2"><MapPin className="w-4 h-4" /> 14403 Walters Rd, Houston, TX</span>
            <span className="flex items-center gap-2"><Clock className="w-4 h-4" /> Mon-Sat: 7am - 7pm</span>
          </div>
          <div className="flex items-center gap-4">
            <a href="tel:+18323140215" className="hover:text-white transition-colors">Emergency: +1 832-314-0215</a>
            <div className="flex gap-3">
               <Facebook className="w-4 h-4 cursor-pointer hover:text-white" />
               <Twitter className="w-4 h-4 cursor-pointer hover:text-white" />
               <Instagram className="w-4 h-4 cursor-pointer hover:text-white" />
            </div>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="sticky top-0 z-40 bg-white border-b border-gray-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20 items-center">
            {/* Logo */}
            <div className="flex-shrink-0 flex items-center gap-2">
              <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                <Wrench className="text-white w-6 h-6" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-slate-900 leading-none">Superior</h1>
                <p className="text-xs text-blue-600 font-semibold tracking-wide">PLUMBING SOLUTIONS</p>
              </div>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex space-x-8 items-center">
              <a href="#about" className="text-slate-600 hover:text-blue-600 font-medium transition-colors">About</a>
              <a href="#services" className="text-slate-600 hover:text-blue-600 font-medium transition-colors">Services</a>
              <a href="#reviews" className="text-slate-600 hover:text-blue-600 font-medium transition-colors">Reviews</a>
              <a href="#contact" className="text-slate-600 hover:text-blue-600 font-medium transition-colors">Contact</a>
              <Button onClick={toggleBookingModal}>Book Now</Button>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden flex items-center">
              <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="text-slate-600 p-2">
                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu Panel */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-white border-b border-gray-100">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              <a href="#about" onClick={() => setIsMobileMenuOpen(false)} className="block px-3 py-2 text-base font-medium text-slate-700 hover:bg-blue-50 hover:text-blue-600 rounded-md">About</a>
              <a href="#services" onClick={() => setIsMobileMenuOpen(false)} className="block px-3 py-2 text-base font-medium text-slate-700 hover:bg-blue-50 hover:text-blue-600 rounded-md">Services</a>
              <a href="#reviews" onClick={() => setIsMobileMenuOpen(false)} className="block px-3 py-2 text-base font-medium text-slate-700 hover:bg-blue-50 hover:text-blue-600 rounded-md">Reviews</a>
              <a href="#contact" onClick={() => setIsMobileMenuOpen(false)} className="block px-3 py-2 text-base font-medium text-slate-700 hover:bg-blue-50 hover:text-blue-600 rounded-md">Contact</a>
              <div className="p-3">
                <Button onClick={() => { toggleBookingModal(); setIsMobileMenuOpen(false); }} className="w-full">Book Now</Button>
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative bg-slate-900">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1585704032915-c3400ca199e7?auto=format&fit=crop&q=80" 
            alt="Plumbing Pipes Background" 
            className="w-full h-full object-cover opacity-30" 
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900/90 to-slate-900/40"></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32 lg:py-40">
          <div className="max-w-3xl">
            <div className="inline-block px-4 py-1.5 rounded-full bg-blue-600/20 border border-blue-500/30 text-blue-400 font-semibold text-sm mb-6">
              Available 24/7 for Emergencies
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white tracking-tight mb-6">
              Reliable Plumbing Services in Houston
            </h1>
            <p className="text-xl text-slate-300 mb-8 font-light">
              Skilled, Affordable, Available 24/7. From same-day repairs to full installations, we are Houston's trusted choice.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" onClick={toggleBookingModal}>
                Book Now
              </Button>
              <a href="tel:+18323140215">
                <Button variant="outline" size="lg" className="w-full sm:w-auto border-white text-white hover:bg-white hover:text-slate-900">
                  <Phone className="w-5 h-5 mr-2" />
                  Call +1 832-314-0215
                </Button>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Stats/Trust Bar */}
      <section className="bg-blue-600 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center text-white">
            <div>
              <div className="text-3xl font-bold mb-1">24/7</div>
              <div className="text-blue-100 text-sm">Emergency Support</div>
            </div>
            <div>
              <div className="text-3xl font-bold mb-1">100%</div>
              <div className="text-blue-100 text-sm">Satisfaction Rate</div>
            </div>
            <div>
              <div className="text-3xl font-bold mb-1">15+</div>
              <div className="text-blue-100 text-sm">Years Experience</div>
            </div>
             <div>
              <div className="text-3xl font-bold mb-1">Local</div>
              <div className="text-blue-100 text-sm">Houston Owned</div>
            </div>
          </div>
        </div>
      </section>

      {/* About Us */}
      <section id="about" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:grid lg:grid-cols-2 lg:gap-16 items-center">
            <div className="mb-10 lg:mb-0">
               <img 
                src="https://images.unsplash.com/photo-1621905252507-b35492cc74b4?auto=format&fit=crop&q=80" 
                alt="Plumber fixing sink" 
                className="rounded-2xl shadow-xl w-full object-cover h-[400px]"
                loading="lazy"
              />
            </div>
            <div>
              <h2 className="text-3xl font-bold text-slate-900 mb-4">Your Trusted Houston Plumbers</h2>
              <div className="w-20 h-1.5 bg-blue-600 rounded-full mb-6"></div>
              <p className="text-lg text-slate-600 mb-6">
                Superior Plumbing Solutions LLC is a full-service plumbing company dedicated to providing skilled and affordable services to the Houston area. 
              </p>
              <p className="text-slate-600 mb-8">
                Whether you're dealing with a burst pipe in the middle of the night or planning a bathroom remodel, our licensed and insured team is ready to help. We pride ourselves on transparency, same-day solutions, and treating your home with respect.
              </p>
              <ul className="space-y-4 mb-8">
                {[
                  "Licensed & Insured Professionals",
                  "Upfront, Transparent Pricing",
                  "Locally Owned & Operated",
                  "Fast Response Times"
                ].map((item, i) => (
                  <li key={i} className="flex items-center text-slate-700">
                    <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                    {item}
                  </li>
                ))}
              </ul>
              <Button variant="secondary" onClick={toggleBookingModal}>Get a Free Estimate</Button>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Our Professional Services</h2>
            <p className="text-slate-600">From routine maintenance to complex installations, we handle it all with precision and care.</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service) => (
              <div key={service.id} className="bg-white p-8 rounded-xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow group">
                <div className="bg-blue-50 w-16 h-16 rounded-lg flex items-center justify-center mb-6 group-hover:bg-blue-600 transition-colors duration-300">
                  <div className="group-hover:text-white transition-colors duration-300">
                    {renderIcon(service.iconName)}
                  </div>
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{service.title}</h3>
                <p className="text-slate-600 mb-6">{service.description}</p>
                <button 
                  onClick={toggleBookingModal}
                  className="flex items-center text-blue-600 font-semibold hover:text-blue-700 transition-colors"
                >
                  Book Service <ArrowRight className="w-4 h-4 ml-2" />
                </button>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
             <p className="text-slate-600 mb-4">Need something else? We also do New Construction, Remodels, and Commercial Plumbing.</p>
             <Button variant="outline" onClick={toggleBookingModal}>View All Services</Button>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:grid lg:grid-cols-2 lg:gap-16">
            <div>
              <h2 className="text-3xl font-bold mb-6">Why Neighbors Choose Superior Plumbing</h2>
              <p className="text-slate-400 mb-8 text-lg">
                We believe in doing the job right the first time. No shortcuts, no hidden fees, just honest work.
              </p>
              <div className="grid sm:grid-cols-2 gap-8">
                <div className="flex gap-4">
                  <div className="bg-blue-600 p-3 rounded-lg h-fit">
                     <Clock className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-2">Fast Response</h4>
                    <p className="text-slate-400 text-sm">We understand that plumbing issues can't wait.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="bg-blue-600 p-3 rounded-lg h-fit">
                     <Star className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-2">Top Rated</h4>
                    <p className="text-slate-400 text-sm">Consistently high ratings across Houston.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="bg-blue-600 p-3 rounded-lg h-fit">
                     <CheckCircle className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-2">Guaranteed Work</h4>
                    <p className="text-slate-400 text-sm">We stand behind every repair and installation.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="bg-blue-600 p-3 rounded-lg h-fit">
                     <MapPin className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-2">Local Experts</h4>
                    <p className="text-slate-400 text-sm">Knowing local codes and common regional issues.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="hidden lg:block relative">
              <div className="absolute top-0 right-0 -mr-8 -mt-8 w-64 h-64 bg-blue-600 rounded-full opacity-20 filter blur-3xl"></div>
              <div className="bg-slate-800 p-8 rounded-2xl border border-slate-700 relative z-10">
                <h3 className="text-2xl font-bold mb-6">Request a Call Back</h3>
                <p className="text-slate-400 mb-6">Enter your number and we'll call you immediately.</p>
                <div className="flex gap-2">
                  <input type="tel" placeholder="(832) 555-0123" className="flex-1 bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 text-white placeholder-slate-500" />
                  <Button>Submit</Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section id="reviews" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">What Our Customers Say</h2>
            <div className="flex justify-center items-center gap-1 mb-2">
              {[1,2,3,4,5].map(s => <Star key={s} className="w-5 h-5 text-yellow-400 fill-current" />)}
            </div>
            <p className="text-slate-500">Based on 100+ Local Reviews</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {reviews.map((review) => (
              <div key={review.id} className="bg-slate-50 p-8 rounded-2xl relative">
                <div className="text-4xl text-blue-200 absolute top-4 right-6 font-serif">"</div>
                <div className="flex gap-1 mb-4">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-slate-700 mb-6 italic">{review.text}</p>
                <div>
                  <h4 className="font-bold text-slate-900">{review.name}</h4>
                  <p className="text-slate-500 text-sm">{review.location}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact & Map */}
      <section id="contact" className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
            <div className="grid lg:grid-cols-2">
              <div className="p-10 lg:p-16">
                <h2 className="text-3xl font-bold text-slate-900 mb-6">Contact Us</h2>
                <p className="text-slate-600 mb-10">
                  Ready to schedule service? Have a plumbing question? We are here to help.
                </p>
                
                <div className="space-y-8">
                  <div className="flex items-start">
                    <MapPin className="w-6 h-6 text-blue-600 mt-1 mr-4" />
                    <div>
                      <h4 className="font-bold text-slate-900">Our Location</h4>
                      <p className="text-slate-600">14403 Walters Rd,<br/>Houston, TX 77014</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <Phone className="w-6 h-6 text-blue-600 mt-1 mr-4" />
                    <div>
                      <h4 className="font-bold text-slate-900">Phone Number</h4>
                      <p className="text-slate-600 mb-1"><a href="tel:+18323140215" className="hover:text-blue-600">+1 832-314-0215</a></p>
                      <p className="text-sm text-blue-600 font-semibold">24/7 Emergency Line</p>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <Clock className="w-6 h-6 text-blue-600 mt-1 mr-4" />
                    <div>
                      <h4 className="font-bold text-slate-900">Business Hours</h4>
                      <p className="text-slate-600">Mon - Sat: 7am - 7pm</p>
                      <p className="text-slate-600">Sunday: Closed</p>
                    </div>
                  </div>
                </div>

                <div className="mt-10 pt-10 border-t border-gray-100">
                  <h4 className="font-bold text-slate-900 mb-4">Service Areas</h4>
                  <div className="flex flex-wrap gap-2">
                    {['Houston', 'Spring', 'Tomball', 'Cypress', 'The Woodlands', 'Katy'].map((area) => (
                      <span key={area} className="px-3 py-1 bg-slate-100 text-slate-600 rounded-full text-sm">
                        {area}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              
              <div className="bg-slate-200 min-h-[400px] lg:min-h-full relative">
                 <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3455.678912345678!2d-95.456789!3d29.987654!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8640cde456789abc%3A0x123456789abcdef!2s14403%20Walters%20Rd%2C%20Houston%2C%20TX%2077014!5e0!3m2!1sen!2sus!4v1600000000000!5m2!1sen!2sus" 
                  width="100%" 
                  height="100%" 
                  style={{border:0}} 
                  allowFullScreen={true} 
                  loading="lazy" 
                  className="absolute inset-0"
                  title="Google Maps"
                ></iframe>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white pt-16 pb-8 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
            <div>
              <div className="flex items-center gap-2 mb-6">
                 <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                  <Wrench className="text-white w-5 h-5" />
                </div>
                <span className="font-bold text-lg">Superior Plumbing</span>
              </div>
              <p className="text-slate-400 mb-6 text-sm leading-relaxed">
                Dedicated to providing top-quality plumbing services to Houston residents. Skilled, affordable, and always ready to help.
              </p>
              <div className="flex gap-4">
                <div className="w-8 h-8 bg-slate-800 rounded flex items-center justify-center hover:bg-blue-600 transition-colors cursor-pointer"><Facebook className="w-4 h-4" /></div>
                <div className="w-8 h-8 bg-slate-800 rounded flex items-center justify-center hover:bg-blue-600 transition-colors cursor-pointer"><Twitter className="w-4 h-4" /></div>
                <div className="w-8 h-8 bg-slate-800 rounded flex items-center justify-center hover:bg-blue-600 transition-colors cursor-pointer"><Instagram className="w-4 h-4" /></div>
              </div>
            </div>

            <div>
              <h4 className="font-bold text-lg mb-6">Quick Links</h4>
              <ul className="space-y-3 text-slate-400 text-sm">
                <li><a href="#" className="hover:text-blue-500 transition-colors">Home</a></li>
                <li><a href="#about" className="hover:text-blue-500 transition-colors">About Us</a></li>
                <li><a href="#services" className="hover:text-blue-500 transition-colors">Services</a></li>
                <li><a href="#reviews" className="hover:text-blue-500 transition-colors">Testimonials</a></li>
                <li><a href="#contact" className="hover:text-blue-500 transition-colors">Contact</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-lg mb-6">Our Services</h4>
              <ul className="space-y-3 text-slate-400 text-sm">
                <li>Drain Cleaning</li>
                <li>Water Heater Repair</li>
                <li>Leak Detection</li>
                <li>Gas Line Repair</li>
                <li>Fixture Installation</li>
                <li>Emergency Plumbing</li>
              </ul>
            </div>

             <div>
              <h4 className="font-bold text-lg mb-6">Contact Info</h4>
               <ul className="space-y-4 text-slate-400 text-sm">
                <li className="flex items-start">
                   <MapPin className="w-5 h-5 text-blue-600 mr-3 shrink-0" />
                   14403 Walters Rd, Houston, TX 77014
                </li>
                 <li className="flex items-center">
                   <Phone className="w-5 h-5 text-blue-600 mr-3 shrink-0" />
                   +1 832-314-0215
                </li>
                 <li className="flex items-start">
                   <Clock className="w-5 h-5 text-blue-600 mr-3 shrink-0" />
                   <span>Mon-Sat: 7am - 7pm<br/>Sun: Closed</span>
                </li>
              </ul>
              <div className="mt-6">
                <Button size="sm" onClick={toggleBookingModal}>Book Now</Button>
              </div>
            </div>
          </div>

          <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-slate-500 text-sm">
              &copy; {new Date().getFullYear()} Superior Plumbing Solutions LLC. All rights reserved.
            </p>
            <div className="flex gap-6 text-sm text-slate-500">
               <span className="hover:text-white cursor-pointer">Privacy Policy</span>
               <span className="hover:text-white cursor-pointer">Terms of Service</span>
            </div>
          </div>
        </div>
      </footer>

      {/* Modals & Chat */}
      <BookingModal isOpen={isBookingModalOpen} onClose={() => setIsBookingModalOpen(false)} />
      <AIChatbot />
    </div>
  );
}

export default App;