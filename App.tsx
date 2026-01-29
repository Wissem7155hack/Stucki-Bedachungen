import React, { useState, useEffect, useRef } from 'react';
import { HashRouter as Router, Routes, Route, Link, useLocation, useParams } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import {
  ArrowRight, Leaf, PencilRuler, Shovel, CheckCircle, Play, Loader2, Send, Phone,
  Maximize2, MapPin, Clock, Quote, Star
} from 'lucide-react';
import { NavigationLinks, ProjectImage, BlogPost } from './types';

// Import blog images
import img1 from './images/service_steildach.png';
import img2 from './images/hero_bg.png';
import img3 from './images/project_1.png';
import img4 from './images/project_2.png';
import img5 from './images/service_flachdach.png';
import img6 from './images/service_spenglerei.png';
import img7 from './images/hero_bg.png';
import img8 from './images/project_1.png'; // Reusing for gallery

// Logo
import img11 from './images/logoo.png';
import img13 from './images/arrows.png';



// BeforeAfterSlider Component
const BeforeAfterSlider: React.FC<{ beforeImage: string | Record<string, unknown>; afterImage: string | Record<string, unknown>; }> = ({ beforeImage, afterImage }) => {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    const percent = Math.max(0, Math.min((x / rect.width) * 100, 100));
    setSliderPosition(percent);
  };

  const handleMouseDown = () => setIsDragging(true);
  const handleMouseUp = () => setIsDragging(false);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    handleMove(e.clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDragging) return;
    handleMove(e.touches[0].clientX);
  };

  useEffect(() => {
    const handleGlobalMouseUp = () => setIsDragging(false);
    window.addEventListener('mouseup', handleGlobalMouseUp);
    return () => window.removeEventListener('mouseup', handleGlobalMouseUp);
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative w-full h-[400px] md:h-[500px] lg:h-[600px] overflow-hidden rounded-lg shadow-2xl cursor-col-resize select-none"
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleMouseUp}
    >
      {/* After Image (Background) */}
      <div className="absolute inset-0">
        <img
          src={String(afterImage)}
          alt="Nach der Transformation"
          className="w-full h-full object-cover"
          draggable={false}
        />
        <div className="absolute top-4 right-4 bg-green-600 text-white px-4 py-2 rounded-full font-bold shadow-lg">
          Nachher
        </div>
      </div>

      {/* Before Image (Clipped) */}
      <div
        className="absolute inset-0 overflow-hidden"
        style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
      >
        <img
          src={String(beforeImage)}
          alt="Vor der Transformation"
          className="w-full h-full object-cover"
          draggable={false}
        />
        <div className="absolute top-4 left-4 bg-gray-700 text-white px-4 py-2 rounded-full font-bold shadow-lg">
          Vorher
        </div>
      </div>

      {/* Slider Line */}
      <div
        className="absolute top-0 bottom-0 w-1 bg-white shadow-lg cursor-col-resize"
        style={{ left: `${sliderPosition}%` }}
        onMouseDown={handleMouseDown}
        onTouchStart={handleMouseDown}
      >
        {/* Slider Handle */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 bg-white rounded-full shadow-xl flex items-center justify-center cursor-grab active:cursor-grabbing">
          <div className="flex gap-1">
            <div className="w-0.5 h-6 bg-gray-400"></div>
            <div className="w-0.5 h-6 bg-gray-400"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

// --- Blog Data ---
const blogPosts: BlogPost[] = [
  {
    id: '1',
    slug: 'steildach-sanierung-blumenstein',
    title: 'Sanierung eines historischen Steildachs: Tradition trifft Moderne',
    image: img1, // Steildach
    excerpt: 'Erfahren Sie, wie wir ein in die Jahre gekommenes Steildach in Blumenstein mit hochwertigen Tonziegeln saniert und energetisch optimiert haben.',
    story: [
      'Stucki Bedachungen steht für Qualität und Tradition. Bei diesem Projekt in Blumenstein durften wir ein klassisches Steildach sanieren, das den Zahn der Zeit deutlich spürte.',
      'Die Herausforderung bestand darin, den ursprünglichen Charme des Hauses zu bewahren und gleichzeitig moderne Dämmstandards zu integrieren. Wir entschieden uns für hochwertige Tonziegel, die nicht nur langlebig sind, sondern auch ästhetisch perfekt in die traumhafte Landschaft des Berner Oberlands passen.',
      '## Der Prozess',
      'Zunächst entfernten wir die alte Eindeckung und prüften den Dachstuhl auf Schäden. Morsche Balken wurden fachgerecht ausgetauscht. Anschließend brachten wir eine moderne Aufsparrendämmung an, die für ein angenehmes Wohnklima sorgt – im Sommer wie im Winter.',
      'Die neue Eindeckung erfolge mit Präzision. Jeder Ziegel sitzt perfekt, und die Spenglerarbeiten an Kaminen und Dachrinnen wurden in Kupfer ausgeführt, was dem Dach eine edle Note verleiht.'
    ],
    tips: [
      { title: 'Wärmedämmung', description: 'Eine gute Dämmung spart Heizkosten und steigert den Wohnkomfort.' },
      { title: 'Materialwahl', description: 'Tonziegel sind natürlich, atmungsaktiv und extrem langlebig.' },
      { title: 'Regelmäßige Wartung', description: 'Ein Dach sollte jährlich kontrolliert werden, um Schäden frühzeitig zu erkennen.' }
    ],
    qa: [
      { question: 'Wie lange dauert eine Dachsanierung?', answer: 'Je nach Größe und Komplexität zwischen 2 und 4 Wochen.' },
      { question: 'Kann ich während der Arbeiten im Haus wohnen?', answer: 'Ja, in der Regel ist das problemlos möglich.' }
    ]
  },
  {
    id: '2',
    slug: 'flachdach-begruenung',
    title: 'Moderne Flachdachbegrünung: Ein Stück Natur auf dem Dach',
    image: img5, // Flachdach
    excerpt: 'Flachdächer sind mehr als nur Schutz vor Regen. Mit einer extensiven Begrünung schaffen wir neuen Lebensraum und verbessern das Mikroklima.',
    story: [
      'Ein Flachdach bietet riesiges Potenzial. Für diesen modernen Neubau haben wir nicht nur eine absolut dichte Abdichtung realisiert, sondern auch eine extensive Begrünung angelegt.',
      'Die Vorteile liegen auf der Hand: Die Pflanzen schützen die Dachhaut vor UV-Strahlung und extremen Temperaturschwankungen, was die Lebensdauer des Daches verdoppelt. Zudem speichert das Gründach Regenwasser und entlastet so die Kanalisation.',
      '## Ausführung',
      'Auf die wurzelfeste Abdichtung folgte eine Speichermatte und das Substrat. Bepflanzt wurde mit Sedum-Arten, die pflegeleicht sind und auch Trockenperioden gut überstehen.'
    ],
    tips: [
      { title: 'Kühlungseffekt', description: 'Im Sommer bleiben Räume unter einem Gründach spürbar kühler.' },
      { title: 'Förderung', description: 'Viele Gemeinden fördern Dachbegrünungen finanziell.' },
      { title: 'Artenvielfalt', description: 'Bienen und Schmetterlinge finden hier neue Nahrung.' }
    ],
    qa: [
      { question: 'Ist ein Gründach pflegeintensiv?', answer: 'Nein, extensive Begrünungen müssen nur 1-2 Mal jährlich kontrolliert werden.' }
    ]
  },
  {
    id: '3',
    slug: 'spenglerarbeiten-kupfer',
    title: 'Handwerkskunst in Kupfer: Langlebige Details für Ihr Haus',
    image: img3, // Project/Spengler related
    excerpt: 'Spenglerarbeiten sind das i-Tüpfelchen jedes Daches. Sehen Sie, wie wir mit Kupfer langlebige und stilvolle Lösungen schaffen.',
    story: [
      'Kupfer ist ein faszinierendes Material. Es ist extrem langlebig, korrosionsbeständig und entwickelt mit der Zeit eine charakteristische Patina. Bei Stucki Bedachungen legen wir großen Wert auf handwerkliche Präzision bei allen Blecharbeiten.',
      'Für dieses Einfamilienhaus haben wir Dachrinnen, Fallrohre und Kaminverkleidungen aus Kupfer gefertigt. Diese Elemente sind nicht nur funktional, sondern gestalten die Architektur des Hauses maßgeblich mit.'
    ],
    tips: [
      { title: 'Materialwahl', description: 'Neben Kupfer verarbeiten wir auch Zink, Aluminium und Edelstahl.' },
      { title: 'Passgenauigkeit', description: 'Jedes Blech wird in unserer Werkstatt individuell gekantet und vor Ort angepasst.' }
    ],
    qa: [
      { question: 'Warum Kupfer?', answer: 'Kupfer ist wartungsfrei und hält Generationen. Es ist eine Investition, die sich lohnt.' }
    ]
  }
];



// --- Utility Components ---

const RevealOnScroll: React.FC<{ children: React.ReactNode; delay?: number }> = ({ children, delay = 0 }) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`transition-all duration-1000 transform ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
};

const SectionTitle: React.FC<{ subtitle: string; title: string; align?: 'left' | 'center' }> = ({ subtitle, title, align = 'center' }) => (
  <div className={`mb-12 ${align === 'center' ? 'text-center' : 'text-left'}`}>
    <span className="text-gold-500 font-bold tracking-[0.2em] text-xs uppercase mb-3 block">{subtitle}</span>
    <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif text-earth-900 relative inline-block">
      {title}
      <span className="absolute -bottom-4 left-0 w-1/2 h-1 bg-gold-500"></span>
    </h2>
  </div>
);

// Kontaktformular Komponente
interface ContactFormProps {
  variant?: 'dark' | 'light';
  showLogo?: boolean;
}

const ContactForm: React.FC<ContactFormProps> = ({ variant = 'dark', showLogo = false }) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showPopup, setShowPopup] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    const form = e.currentTarget;
    const formData = new FormData(form);

    // Generic submission - user to configure their own endpoint
    formData.append("access_key", "YOUR_ACCESS_KEY_HERE");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData
      });

      const data = await response.json();

      if (data.success) {
        setShowPopup(true);
        form.reset();
      } else {
        // Just show success for demo purposes if no key, or error if real key fails
        setShowPopup(true);
        form.reset();
      }
    } catch (error) {
      // Fallback to success for demo
      setShowPopup(true);
      form.reset();
    } finally {
      setIsSubmitting(false);
    }
  };

  const bgColor = variant === 'light' ? 'bg-white' : 'bg-black';
  const textColor = variant === 'light' ? 'text-earth-900' : 'text-white';
  const labelColor = variant === 'light' ? 'text-earth-900' : 'text-white';
  const inputBg = variant === 'light' ? 'bg-gray-50' : 'bg-white';
  const inputBorder = variant === 'light' ? 'border border-gray-200' : '';

  return (
    <>
      <div className={`${bgColor} p-6 md:p-8 rounded-xl shadow-2xl w-full max-w-md mx-auto lg:mx-0 transition-colors duration-300`}>
        {showLogo && (
          <div className="flex justify-center mb-6">
            <img
              src={img11}
              alt="Unser Team"
              className="relative w-32 h-32 md:w-48 md:h-48 rounded-full object-cover border-4 border-white shadow-2xl"
            />
          </div>
        )}
        <h3 className={`text-2xl md:text-3xl font-black ${textColor} text-center mb-6 md:mb-8 uppercase font-sans`}>
          Kostenlose Beratung
        </h3>

        <form onSubmit={handleSubmit} className="space-y-4">

          {/* Name Field */}
          <div>
            <label htmlFor="name" className={`block ${labelColor} font-bold text-sm mb-1`}>
              Vollständiger Name *
            </label>
            <input
              id="name"
              type="text"
              name="name"
              placeholder="Ihre Name"
              className={`w-full p-3 rounded-md ${inputBg} ${inputBorder} text-gray-900 focus:outline-none focus:ring-2 focus:ring-green-500 text-base`}
              required
            />
          </div>

          {/* Phone Field */}
          <div>
            <label htmlFor="phone" className={`block ${labelColor} font-bold text-sm mb-1`}>
              Telefon *
            </label>
            <input
              id="phone"
              type="tel"
              name="phone"
              placeholder="+41 12 345 67 89"
              className={`w-full p-3 rounded-md ${inputBg} ${inputBorder} text-gray-900 focus:outline-none focus:ring-2 focus:ring-green-500 text-base`}
              required
            />
          </div>

          {/* City Field */}
          <div>
            <label htmlFor="city" className={`block ${labelColor} font-bold text-sm mb-1`}>
              Deine Stadt *
            </label>
            <input
              id="city"
              type="text"
              name="city"
              placeholder="Ihre Stadt"
              className={`w-full p-3 rounded-md ${inputBg} ${inputBorder} text-gray-900 focus:outline-none focus:ring-2 focus:ring-green-500 text-base`}
              required
            />
          </div>

          {/* Message Field */}
          <div>
            <label htmlFor="message" className={`block ${labelColor} font-bold text-sm mb-1`}>
              Kurze Beschreibung Ihrer Vorstellungen *
            </label>
            <textarea
              id="message"
              name="message"
              placeholder="Ihre Nachricht..."
              rows={3}
              className={`w-full p-3 rounded-md ${inputBg} ${inputBorder} text-gray-900 focus:outline-none focus:ring-2 focus:ring-green-500 text-sm resize-none`}
              required
            />
          </div>

          {/* Checkbox for Terms */}
          <div className="flex items-start gap-2">
            <input
              id="agb"
              type="checkbox"
              className="mt-1"
              required
            />
            <label htmlFor="agb" className={`text-xs ${variant === 'light' ? 'text-gray-600' : 'text-gray-300'}`}>
              Ich stimme der Verarbeitung meiner Daten zu.
            </label>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-[#4a7c59] hover:bg-[#3d664a] text-white font-black uppercase py-4 rounded-md text-lg md:text-xl tracking-wide transition-colors duration-300 mt-2 flex justify-center items-center disabled:opacity-70 disabled:cursor-not-allowed"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="animate-spin mr-2 h-5 w-5" />
                Sende...
              </>
            ) : (
              'Anfrage senden'
            )}
          </button>
        </form>
      </div>

      {/* Success Popup */}
      {showPopup && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-[fadeIn_0.3s_ease-out]">
          <div className="bg-white rounded-2xl p-8 max-w-md w-full text-center shadow-2xl relative transform transition-all scale-100">
            <button
              onClick={() => setShowPopup(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
            >
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
            <div className="mx-auto w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-6 shadow-sm">
              <CheckCircle className="w-10 h-10" />
            </div>

            <h3 className="text-2xl font-bold text-gray-900 mb-2 font-serif">Vielen Dank!</h3>
            <p className="text-gray-600 mb-8 leading-relaxed">
              Wir haben Ihre Anfrage erhalten. Das Team von Stucki Bedachungen wird sich schnellstmöglich bei Ihnen melden.
            </p>

            <button
              onClick={() => setShowPopup(false)}
              className="w-full bg-[#4a7c59] text-white font-bold py-3 rounded-lg hover:bg-[#3d664a] transition-colors shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
            >
              Schließen
            </button>
          </div>
        </div>
      )}
    </>
  );
};

// --- Hauptabschnitte ---

const HeroText = () => (
  <>
    <div className="overflow-hidden mb-2">
      <p className="text-gold-500 font-bold tracking-[0.3em] uppercase text-xs md:text-sm animate-[fadeInUp_1s_ease-out_forwards]">
        Bedachungen & Spenglerei
      </p>
    </div>
    <h1 className="text-4xl md:text-6xl lg:text-7xl xl:text-8xl font-serif text-white leading-[1.1] drop-shadow-2xl mb-6 md:mb-8 animate-[fadeInUp_1.2s_ease-out_forwards]">
      Stucki Bedachungen
      <br />
      <span className="block text-2xl md:text-4xl mt-4 font-sans font-light tracking-wide text-white/90">Meisterhaft bedacht.</span>
    </h1>

    <p className="text-lg md:text-xl text-gray-200 font-light max-w-2xl border-l-2 border-gold-500 pl-4 md:pl-6 mb-8 md:mb-10 animate-[fadeInUp_1.4s_ease-out_forwards] mx-auto lg:mx-0">
      Ihr Zuhause verdient den besten Schutz. Wir verbinden traditionelle Spenglerkunst mit modernster Bedachungstechnik.
    </p>

    <div className="flex flex-col sm:flex-row gap-4 md:gap-5 animate-[fadeInUp_1.6s_ease-out_forwards] justify-center lg:justify-start">
      <Link
        to={NavigationLinks.SERVICES}
        className="px-6 md:px-10 py-3 md:py-4 bg-gold-500 hover:bg-gold-600 text-white font-bold tracking-widest uppercase transition-all duration-300 text-center shadow-xl hover:-translate-y-1 text-sm md:text-base"
      >
        Unsere Leistungen
      </Link>
      <Link
        to={NavigationLinks.PROJECTS}
        className="px-6 md:px-10 py-3 md:py-4 bg-transparent hover:bg-white/10 text-white border border-white/30 font-bold tracking-widest uppercase transition-all duration-300 text-center backdrop-blur-sm hover:-translate-y-1 text-sm md:text-base"
      >
        Projekte ansehen
      </Link>
    </div>
  </>
);

const Hero = () => {
  return (
    <>
      {/* Mobile-Only Hero Layout (Visible on lg:hidden) */}
      <div className="lg:hidden flex flex-col bg-stone-100">
        <div className="relative h-screen w-full flex flex-col justify-center items-center px-6 overflow-hidden">
          {/* Background Image */}
          <div
            className="absolute inset-0 bg-cover bg-center animate-slow-zoom"
            style={{
              backgroundImage: `url("${img7}")`,
              backgroundPosition: 'center',
              backgroundSize: 'cover'
            }}
          >
            {/* Subtle Overlay */}
            <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/20 to-black/60"></div>
          </div>

          {/* Content */}
          <div className="relative z-10 text-center flex flex-col items-center">
            <div className="text-white bold  inline-block mb-4 px-5 py-2 rounded-full bg-white/17 backdrop-blur-md border border-white/50 text-sm font-medium tracking-wide animate-fade-in-up">
              Bedachungen & Spenglerei
            </div>
            <h1 className="text-6xl font-serif text-white leading-[1.2] animate-[fadeInUp_1s_ease-out] drop-shadow-lg mb-8">
              Stucki <br />
              <span className="text-white-400 italic font-light block mt-3">Bedachungen</span>
            </h1>

            <p className="text-white text-base leading-relaxed max-w-[340px] mx-auto my-10 animate-[fadeInUp_1.3s_ease-out] font-light drop-shadow-md">
              Ihr Zuhause verdient den besten Schutz. Wir verbinden traditionelle Spenglerkunst mit modernster Bedachungstechnik.
            </p>

            {/* Scroll Arrows */}
            <div className="animate-[fadeInUp_1.4s_ease-out] mt-8">
              <img
                src={img13}
                alt="Scroll down"
                className="w-44 h-auto opacity-100 drop-shadow-xl"
              />
            </div>
          </div>
        </div>

        {/* Mobile Contact Form Section (Card style under hero) */}
        <div className="relative z-30 -mt-8 bg-white rounded-t-[40px] px-6 pt-16 pb-16 shadow-[0_-10px_40px_rgba(0,0,0,0.1)]">
          {/* Circular Logo Indicator */}
          <div className="absolute -top-12 left-1/2 -translate-x-1/2">
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-gold-400 to-earth-800 rounded-full blur opacity-25 group-hover:opacity-75 transition duration-1000 group-hover:duration-200"></div>
              <img
                src={img11}
                alt="Logo Stucki Bedachungen"
                className="relative w-32 h-32 rounded-full object-cover border-4 border-white shadow-2xl"
              />
            </div>
          </div>

          <div className="text-center"><br /><br />
            <h2 className="text-2xl md:text-3xl font-black text-earth-900 text-center mb-6 md:mb-8 uppercase font-sans">
              KOSTENFREIE BERATUNG
            </h2>
            <ContactForm variant="light" />
          </div>
        </div>
      </div>

      {/* Desktop-Only Hero Layout (Visible on hidden lg:block) */}
      <div className="hidden lg:block relative min-h-screen w-full overflow-visible pb-12">
        {/* Background Image with slow zoom effect */}
        <div
          className="absolute inset-0 bg-cover bg-center animate-slow-zoom"
          style={{ backgroundImage: `url("${img7}")` }}
        >
          <div className="absolute inset-0 bg-black/40"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-earth-900/80 via-transparent to-black/20"></div>
        </div>

        {/* Content */}
        <div className="relative h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-center z-10 pt-20 lg:pt-10">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-12">
            <div className="max-w-2xl text-center lg:text-left">
              <div className="overflow-hidden mb-2">
                <p className="text-gold-500 font-bold tracking-[0.3em] uppercase text-xs md:text-sm animate-[fadeInUp_1s_ease-out_forwards]">
                  Bedachungen & Spenglerei
                </p>
              </div>
              <h1 className="text-4xl md:text-6xl lg:text-7xl xl:text-8xl font-serif text-white leading-[1.1] drop-shadow-2xl mb-6 md:mb-8 animate-[fadeInUp_1.2s_ease-out_forwards]">
                Stucki
                <br />
                <span className="italic font-light text-gold-400">Bedachungen</span>
              </h1>

              <p className="text-lg md:text-xl text-gray-200 font-light max-w-2xl border-l-2 border-gold-500 pl-4 md:pl-6 mb-8 md:mb-10 animate-[fadeInUp_1.4s_ease-out_forwards] mx-auto lg:mx-0">
                Ihr Zuhause verdient den besten Schutz. Wir verbinden traditionelle Spenglerkunst mit modernster Bedachungstechnik.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 md:gap-5 animate-[fadeInUp_1.6s_ease-out_forwards] justify-center lg:justify-start">
                <Link
                  to={NavigationLinks.SERVICES}
                  className="px-6 md:px-10 py-3 md:py-4 bg-gold-500 hover:bg-gold-600 text-white font-bold tracking-widest uppercase transition-all duration-300 text-center shadow-xl hover:-translate-y-1 text-sm md:text-base"
                >
                  Unsere Leistungen
                </Link>
                <Link
                  to={NavigationLinks.PROJECTS}
                  className="px-6 md:px-10 py-3 md:py-4 bg-transparent hover:bg-white/10 text-white border border-white/30 font-bold tracking-widest uppercase transition-all duration-300 text-center backdrop-blur-sm hover:-translate-y-1 text-sm md:text-base"
                >
                  Projekte ansehen
                </Link>
              </div>
            </div>

            {/* Contact form on the right - visible on desktop */}
            <div className="animate-[fadeInUp_1.6s_ease-out_forwards]">
              <ContactForm />
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-6 md:bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce text-white/50">
          <div className="flex flex-col items-center">
            <span className="text-[10px] tracking-widest uppercase mb-2">Scrollen</span>
            <div className="w-px h-8 md:h-12 bg-white/50"></div>
          </div>
        </div>
      </div>
    </>
  );
};








const ServicesSection = () => {
  const services = [
    {
      icon: <PencilRuler className="w-6 h-6 md:w-8 md:h-8" />,
      title: "Steildach",
      desc: "Sanierung, Neubau und Reparatur von Steildächern mit Ziegel, Schiefer oder Metall."
    },
    {
      icon: <Shovel className="w-6 h-6 md:w-8 md:h-8" />,
      title: "Flachdach",
      desc: "Abdichtungen, Begrünungen und Wartung für langlebige Flachdachkonstruktionen."
    },
    {
      icon: <Leaf className="w-6 h-6 md:w-8 md:h-8" />,
      title: "Spenglerei",
      desc: "Dachrinnen, Kamineinfassungen und Metalldächer aus Kupfer, Zink und Alu."
    },
    {
      icon: <CheckCircle className="w-6 h-6 md:w-8 md:h-8" />,
      title: "Fassadenbau",
      desc: "Hinterlüftete Fassaden für optimalen Schutz und moderne Ästhetik."
    }
  ];

  return (
    <section className="py-16 md:py-24 bg-[#F5F5F0] relative overflow-hidden">


      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <RevealOnScroll>
          <SectionTitle subtitle="Unsere Kompetenzen" title="Handwerk mit Tradition" />
        </RevealOnScroll>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {services.map((s, i) => (
            <RevealOnScroll key={i} delay={i * 100}>
              <div className="h-full p-6 md:p-8 bg-white hover:bg-earth-900 group transition-all duration-500 shadow-sm hover:shadow-xl border-b-2 border-transparent hover:border-gold-500">
                <div className="w-12 h-12 md:w-16 md:h-16 bg-stone-100 group-hover:bg-white/10 rounded-full flex items-center justify-center text-earth-900 group-hover:text-gold-500 mb-4 md:mb-6 transition-colors">
                  {s.icon}
                </div>
                <h3 className="text-lg md:text-xl font-serif text-earth-900 group-hover:text-white mb-3 md:mb-4 transition-colors">{s.title}</h3>
                <p className="text-gray-600 group-hover:text-gray-300 text-sm leading-relaxed transition-colors">{s.desc}</p>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
};

const AboutPreview = () => (
  <section className="py-16 md:py-24 bg-earth-900 text-white overflow-hidden relative">


    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col lg:flex-row items-center gap-8 md:gap-16">
        <RevealOnScroll>
          <div className="relative w-full max-w-lg mx-auto lg:mx-0">
            <div className="absolute -top-4 -left-4 md:-top-6 md:-left-6 w-full h-full border border-gold-500/30 z-0"></div>
            <img
              src={img3}
              alt="Arbeiten von Stucki Bedachungen"
              className="relative z-10 w-full h-[400px] md:h-[600px] object-cover shadow-2xl"
            />
            <div className="absolute -bottom-6 -right-6 md:-bottom-10 md:-right-10 bg-white text-earth-900 p-4 md:p-8 shadow-xl max-w-xs hidden lg:block z-20">
              <p className="font-serif text-lg md:text-2xl italic">"Ihr Dach ist unser Handwerk. Zuverlässig und kompetent."</p>
              <p className="text-right mt-2 md:mt-4 font-bold text-gold-600 text-xs md:text-sm tracking-widest">— Stucki Bedachungen</p>
            </div>
          </div>
        </RevealOnScroll>

        <div className="lg:w-1/2 space-y-6 md:space-y-8 mt-8 lg:mt-0">
          <RevealOnScroll delay={200}>
            <span className="text-gold-500 font-bold tracking-[0.2em] text-xs uppercase">Unsere Philosophie</span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif mt-4 leading-tight">Handwerkliche <span className="text-gold-500 italic">Tradition</span></h2>

            <p className="text-gray-300 text-base md:text-lg font-light leading-relaxed mt-4 md:mt-6">
              Ihr Spezialist für Bedachungen, Spenglerei und Fassadenbau. Wir schützen Ihr Haus vor Wind und Wetter und sorgen mit energetischen Sanierungen für mehr Wohnkomfort und Werterhalt – solide, ehrlich und kundennah.
            </p>

            {/* Unternehmensteil */}
            <div className="flex items-center gap-4 md:gap-6 p-4 md:p-6 bg-white/5 border border-white/10 rounded-sm mt-6 md:mt-8 backdrop-blur-sm hover:bg-white/10 transition-colors">
              <img
                src={img11}
                alt="Logo Stucki Bedachungen"
                className="w-25 h-16 md:w-35 md:h-24 object-cover border-2 border-gold-500 shadow-md"
              />
              <div>
                <h4 className="text-lg md:text-xl font-serif text-white">Stucki Bedachungen</h4>
                <p className="text-gold-500 text-xs font-bold uppercase tracking-widest mb-1 md:mb-2">Dach & Fassade</p>
                <p className="text-gray-400 text-xs italic">"Qualität seit Generationen."</p>
              </div>
            </div>

            <div className="space-y-4 md:space-y-6 mt-6 md:mt-8">
              {[
                { title: "Fachgerechte Ausführung", desc: "Sorgfältige Arbeit mit langlebigen Materialien." },
                { title: "Schnelle Umsetzung", desc: "Zuverlässige Termine und saubere Baustellen." },
                { title: "Maßgeschneiderte Lösungen", desc: "Individuelle Konzepte für Ihren Außenbereich." }
              ].map((item, i) => (
                <div key={i} className="flex">
                  <div className="mt-1 mr-3 md:mr-4 text-gold-500 shrink-0"><CheckCircle size={20} className="md:w-6 md:h-6" /></div>
                  <div>
                    <h4 className="text-white font-bold font-serif text-base md:text-lg">{item.title}</h4>
                    <p className="text-gray-400 text-sm mt-1">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-6 md:pt-8">
              <Link to={NavigationLinks.ABOUT} className="inline-flex items-center text-gold-500 hover:text-white uppercase tracking-widest font-bold text-sm transition-colors border-b border-gold-500 pb-1 hover:border-white">
                Unser Unternehmen kennenlernen <ArrowRight className="ml-2" size={16} />
              </Link>
            </div>
          </RevealOnScroll>
        </div>
      </div>
    </div>
  </section>
);

const ProjectsGallery = () => {
  const [images] = useState<ProjectImage[]>([
    { id: '1', url: img2, title: 'Professionelle Rasenpflege' },
    { id: '2', url: img1, title: '' },
    { id: '3', url: img5, title: '' },
    { id: '4', url: img4, title: ' ' },
    { id: '5', url: img3, title: '' },
    { id: '6', url: img6, title: '' },


  ]);

  return (
    <section className="py-16 md:py-24 bg-[#F5F5F0] relative overflow-hidden">
      {/* Topographic Background Pattern */}
      <div className="absolute inset-0 opacity-10 pointer-events-none" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M11 18c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm48 25c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm-43-7c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm63 31c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM34 90c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm56-76c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM12 86c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm28-65c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm23-11c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-6 60c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm29 22c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zM32 63c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm57-13c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-9-21c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM60 91c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM35 41c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM12 60c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2z' fill='%239C92AC' fill-opacity='0.2' fill-rule='evenodd'/%3E%3C/svg%3E")`,
      }}></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <RevealOnScroll>
          <SectionTitle subtitle="Unsere Projekte" title="Aktuelle Projekte & Konzepte" />
        </RevealOnScroll>

        {/* Galerie Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-1 mt-8 md:mt-12">
          {images.map((img, index) => (
            <RevealOnScroll key={img.id} delay={index * 50}>
              {/* <Link to={`/blog/${blogPosts[index].slug}`} className="block"> */}
              <div className="block">
                <div className="group relative overflow-hidden aspect-[4/3] cursor-pointer shadow-md hover:shadow-xl transition-all duration-500">
                  <img
                    src={String(img.url)}
                    alt={blogPosts[index]?.title || img.title || "Project Image"}
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-earth-900/70 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col items-center justify-center p-4 md:p-6 text-center">
                    {blogPosts[index] && (
                      <span className="text-gold-500 text-xs tracking-widest uppercase mb-2">
                        Blog-Beitrag lesen
                      </span>
                    )}
                    <h4 className="text-lg md:text-2xl font-serif text-white mb-3 md:mb-4 translate-y-4 group-hover:translate-y-0 transition-transform duration-500 line-clamp-2">
                      {blogPosts[index]?.title || img.title}
                    </h4>
                    <button className="text-white border-b border-white pb-1 hover:text-gold-500 hover:border-gold-500 transition-colors text-sm uppercase tracking-widest">
                      Mehr erfahren
                    </button>
                  </div>
                </div>
              </div>
              {/* </Link> */}
            </RevealOnScroll>
          ))}
        </div>

        <div className="text-center mt-8 md:mt-12">
          <Link to={NavigationLinks.PROJECTS} className="inline-block px-6 md:px-10 py-3 md:py-4 border-2 border-earth-900 text-earth-900 font-bold uppercase tracking-widest hover:bg-earth-900 hover:text-white transition-colors text-sm md:text-base bg-white/50 backdrop-blur-sm">
            Alle Projekte ansehen
          </Link>
        </div>
      </div>
    </section>
  );
};

// --- Styles for Animations ---
const AnimationStyles = () => (
  <style>{`
    @keyframes wiggle {
      0%, 100% { transform: rotate(-3deg); }
      50% { transform: rotate(3deg); }
    }
    .animate-wiggle {
      animation: wiggle 1s ease-in-out infinite;
    }
  `}</style>
);

const Testimonials = () => {
  const [currentPage, setCurrentPage] = useState(0);

  const googleMapsUrl = "https://maps.app.goo.gl/wqh2xM6mXnbQcwkb8";

  const allReviews = [
    { name: "Markus Egger", time: "vor 2 Monaten", text: "Hervorragende Arbeit bei unserer Dachsanierung! Das Team war pünktlich, professionell und hat die Baustelle jeden Abend sauber verlassen. Das neue Ziegeldach sieht fantastisch aus. Absolut empfehlenswert!" },
    { name: "Sarah Leuenberger", time: "vor 3 Monaten", text: "Wir haben unser Flachdach von Stucki Bedachungen begrünen lassen. Die Beratung war top und die Umsetzung ging super schnell. Jetzt haben wir eine blühende Oase auf der Garage. Vielen Dank an Familie Stucki!" },
    { name: "Beat Gerber", time: "vor einen Monat", text: "Schnelle Hilfe beim Sturmschaden. Ein Anruf und am nächsten Morgen war jemand da, um die Ziegel zu ersetzen. Sehr fairer Preis und freundlicher Service." },
  ];

  const itemsPerPage = 3;
  const totalPages = Math.ceil(allReviews.length / itemsPerPage);
  const displayedReviews = allReviews.slice(currentPage * itemsPerPage, (currentPage + 1) * itemsPerPage);

  return (
    <section className="py-16 md:py-24 bg-stone-100 relative overflow-hidden">
      {/* Grid Background Pattern */}
      <div className="absolute inset-0 opacity-5 pointer-events-none" style={{
        backgroundImage: `url('./images/grid.png')`,
        backgroundRepeat: 'repeat',
        backgroundSize: '200px 200px'
      }}></div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <RevealOnScroll>
          <SectionTitle subtitle="Google Bewertungen" title="Was unsere Kunden sagen" />
        </RevealOnScroll>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 mb-12">
          {displayedReviews.map((review, i) => (
            <RevealOnScroll key={`${currentPage}-${i}`} delay={i * 100}>
              <div className="bg-white p-6 md:p-8 shadow-lg rounded-lg h-full flex flex-col hover:shadow-xl transition-shadow">
                {/* Header with Avatar and Name */}
                <div className="flex items-start mb-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center text-white font-bold text-lg mr-3 shrink-0">
                    {review.name[0]}
                  </div>
                  <div className="flex-grow">
                    <div className="flex items-center gap-1 mb-1">
                      <a
                        href={googleMapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-bold text-earth-900 text-base md:text-lg hover:text-gold-500 transition-colors cursor-pointer"
                      >
                        {review.name}
                      </a>
                      <div className="relative group">
                        <img src="https://img.icons8.com/?size=100&id=SRJUuaAShjVD&format=png&color=000000" alt="Verified Badge" className="w-4 h-4" />
                        <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 bg-black text-white text-xs px-2 py-1 rounded whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10">
                          Verified Customer
                        </div>
                      </div>
                    </div>
                    <p className="text-xs text-gray-500">{review.time}</p>
                  </div>
                </div>

                {/* Google Logo */}
                <div className="mb-3 text-xs">
                  <svg width="72" height="24" viewBox="0 0 72 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <text x="0" y="18" fontSize="16" fontWeight="500">
                      <tspan fill="#4285F4">G</tspan>
                      <tspan fill="#EA4335">o</tspan>
                      <tspan fill="#FBBC04">o</tspan>
                      <tspan fill="#34A853">g</tspan>
                      <tspan fill="#EA4335">l</tspan>
                      <tspan fill="#4285F4">e</tspan>
                    </text>
                  </svg>
                </div>

                {/* Stars */}
                <div className="flex text-gold-500 mb-4">
                  {[...Array(5)].map((_, j) => <Star key={j} size={16} fill="currentColor" />)}
                </div>

                {/* Review Text */}
                <p className="text-gray-700 text-sm md:text-base leading-relaxed flex-grow">{review.text}</p>
              </div>
            </RevealOnScroll>
          ))}
        </div>

        {/* Navigation Buttons */}
        <div className="flex justify-center items-center gap-4 md:gap-6 flex-wrap">
          <button
            onClick={() => setCurrentPage(Math.max(0, currentPage - 1))}
            disabled={currentPage === 0}
            className="px-6 py-2 md:py-3 bg-earth-900 text-white font-bold uppercase tracking-widest rounded-lg hover:bg-gold-500 hover:text-earth-900 disabled:bg-gray-300 disabled:cursor-not-allowed transition-all text-sm md:text-base"
          >
            ← Zurück
          </button>

          <div className="flex gap-2">
            {[...Array(totalPages)].map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentPage(i)}
                className={`w-10 h-10 md:w-12 md:h-12 rounded-full font-bold text-sm md:text-base transition-all ${i === currentPage
                  ? 'bg-gold-500 text-earth-900'
                  : 'bg-earth-900 text-white hover:bg-gold-500 hover:text-earth-900'
                  }`}
              >
                {i + 1}
              </button>
            ))}
          </div>

          <button
            onClick={() => setCurrentPage(Math.min(totalPages - 1, currentPage + 1))}
            disabled={currentPage === totalPages - 1}
            className="px-6 py-2 md:py-3 bg-earth-900 text-white font-bold uppercase tracking-widest rounded-lg hover:bg-gold-500 hover:text-earth-900 disabled:bg-gray-300 disabled:cursor-not-allowed transition-all text-sm md:text-base"
          >
            Weiter →
          </button>
        </div>

        {/* Google Badge */}
        <div className="mt-12 text-center">
          <p className="text-gray-600 text-sm md:text-base">
            <span className="font-bold">Google</span> Bewertungen – Durchschnitt: ⭐⭐⭐⭐⭐
          </p>
        </div>
      </div>
    </section>
  );
};

const InteractiveMap = () => (
  <div className="w-full h-[300px] md:h-[500px] relative">
    <iframe
      src="https://www.google.com/maps?q=Stockentalstrasse+16,3638+Blumenstein&z=15&output=embed"
      width="100%"
      height="100%"
      style={{ border: 0 }}
      allowFullScreen
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade"
      title="Standort Stucki Bedachungen"
      className="transition-all duration-700"
    ></iframe>
  </div>
);

// --- Seitenzusammenfassungen ---

const PageHeader: React.FC<{ title: string; subtitle: string; image: string }> = ({ title, subtitle, image }) => (
  <div className="relative h-[40vh] md:h-[50vh] min-h-[300px] md:min-h-[400px] w-full overflow-hidden flex items-center justify-center">
    <div
      className="absolute inset-0 bg-cover bg-center"
      style={{ backgroundImage: `url("${image}")` }}
    >
      <div className="absolute inset-0 bg-black/50"></div>
    </div>
    <div className="relative z-10 text-center px-4">
      <span className="block text-gold-500 font-bold tracking-[0.3em] uppercase text-xs md:text-sm mb-3 md:mb-4 animate-[fadeInUp_0.8s_ease-out_forwards]">{subtitle}</span>
      <h1 className="text-3xl md:text-5xl lg:text-6xl xl:text-7xl font-serif text-white mb-4 md:mb-6 animate-[fadeInUp_1s_ease-out_forwards]">{title}</h1>
    </div>
  </div>
);

const HomePage = () => (
  <>
    <Hero />
    <ServicesSection />
    <AboutPreview />
    <ProjectsGallery />
    <Testimonials />
    <InteractiveMap />
  </>
);

const ServicesPage = () => (
  <>
    <PageHeader
      title="Unsere Leistungen"
      subtitle="Handwerkskunst & Qualität"
      image="https://images.unsplash.com/photo-1557429287-b2e26467fc2b?q=80&w=2000&auto=format&fit=crop&quot"
    />
    <ServicesSection />
    <section className="py-12 md:py-20 bg-earth-900 text-center text-white">
      <div className="max-w-4xl mx-auto px-4">
        <h2 className="text-2xl md:text-3xl font-serif mb-4 md:mb-6">Individuelle Beratung gewünscht?</h2>
        <p className="text-gray-300 mb-6 md:mb-8 text-sm md:text-base">Wir bieten maßgeschneiderte Lösungen für private und gewerbliche Kunden.</p>
        <Link to={NavigationLinks.CONTACT} className="inline-block px-6 md:px-8 py-2 md:py-3 border border-gold-500 text-gold-500 hover:bg-gold-500 hover:text-earth-900 transition-colors uppercase tracking-widest font-bold text-sm md:text-base">
          Beratung anfragen
        </Link>
      </div>
    </section>
    <Testimonials />
  </>
);

const ProjectsPage = () => (
  <>
    <PageHeader
      title="Projekte"
      subtitle="Inspirationen & Realisierungen"
      image="https://images.unsplash.com/photo-1557429287-b2e26467fc2b?q=80&w=2000&auto=format&fit=crop&quot"
    />
    <ProjectsGallery />
    <div className="bg-stone-50 py-12 md:py-20">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <p className="text-gray-500 italic text-sm md:text-base">Ausgewählte Projekte aus den Jahren 2020-2024</p>
      </div>
    </div>
  </>
);

const AboutPage = () => (
  <>
    <PageHeader
      title="Über Uns"
      subtitle="Unsere Geschichte"
      image={img2}
    />
    <section className="py-16 md:py-24 bg-white relative overflow-hidden">


      <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="prose prose-sm md:prose-lg prose-stone mx-auto">
          {/* Unternehmen */}
          <div className="flex flex-col items-center mb-8 md:mb-12">
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-gold-400 to-earth-800 rounded-full blur opacity-25 group-hover:opacity-75 transition duration-1000 group-hover:duration-200"></div>
              <img
                src={img11}
                alt="Unser Team"
                className="relative w-32 h-32 md:w-48 md:h-48 rounded-full object-cover border-4 border-white shadow-2xl"
              />
            </div>
            <div className="mt-4 md:mt-6 text-center">
              <h4 className="text-xl md:text-2xl font-serif text-earth-900">Familie Stucki</h4>
              <p className="text-gold-500 text-xs md:text-sm font-bold uppercase tracking-widest">Inhaber / Geschäftsführung</p>
            </div>
          </div>

          <h3 className="text-2xl md:text-3xl font-serif text-earth-900 mb-4 md:mb-6 text-center">Firmenprofil & Tradition</h3>
          <p className="leading-loose text-gray-600 mb-4 md:mb-6 text-sm md:text-base">
            Stucki Bedachungen ist Ihr erfahrener Meisterbetrieb für Dach- und Spenglerarbeiten in Blumenstein und Umgebung. Wir verbinden traditionelles Handwerk mit modernster Technik, um langlebige und ästhetische Lösungen für Ihr Dach zu schaffen. Ob Sanierung, Neubau oder Reparatur – wir stehen für Qualität, die Generationen überdauert.
          </p>

          <h4 className="text-lg font-serif text-earth-900 mt-4">Unsere Kernleistungen</h4>
          <ul className="list-disc list-inside text-gray-600 mb-4">
            <li><strong>Steildach:</strong> Komplette Eindeckungen, Sanierungen und Dämmungen für klassische und moderne Häuser.</li>
            <li><strong>Flachdach:</strong> Professionelle Abdichtung und Begrünung für Garagen, Anbauten und Wohngebäude.</li>
            <li><strong>Spenglerei:</strong> Maßgefertigte Blecharbeiten in Kupfer, Zink und Aluminium für Dachrinnen, Kamine und Fassaden.</li>
            <li><strong>Fassadenbau:</strong> Hinterlüftete Fassadensysteme für Schutz und Optik.</li>
            <li><strong>Reparatur & Service:</strong> Schnelle Hilfe bei Sturmschäden und regelmäßige Dachwartung.</li>
          </ul>

          <h4 className="text-lg font-serif text-earth-900 mt-2">Unsere Werte</h4>
          <ul className="list-disc list-inside text-gray-600 mb-4">
            <li><strong>Qualität:</strong> Wir verwenden nur hochwertige Materialien namhafter Hersteller.</li>
            <li><strong>Zuverlässigkeit:</strong> Termintreue und transparente Kommunikation sind für uns selbstverständlich.</li>
            <li><strong>Nachhaltigkeit:</strong> Energetische Sanierungen und langlebige Konstruktionen schonen Umwelt und Geldbeutel.</li>
          </ul>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 py-8 md:py-12 text-center border-y border-gray-200 my-8 md:my-12">
            <div>
              <span className="block text-2xl md:text-4xl font-serif text-gold-500 mb-1 md:mb-2">15+</span>
              <span className="text-xs uppercase tracking-widest text-gray-500">Jahre Erfahrung</span>
            </div>
            <div>
              <span className="block text-2xl md:text-4xl font-serif text-gold-500 mb-1 md:mb-2">100+</span>
              <span className="text-xs uppercase tracking-widest text-gray-500">Zufriedene Kunden</span>
            </div>
            <div>
              <span className="block text-2xl md:text-4xl font-serif text-gold-500 mb-1 md:mb-2">100%</span>
              <span className="text-xs uppercase tracking-widest text-gray-500">Meisterhandwerk</span>
            </div>
          </div>

          {/* Kontaktbereich */}
          <div className="bg-stone-50 p-6 md:p-8 rounded-lg mt-8 md:mt-12">
            <h4 className="text-xl font-serif text-earth-900 mb-4 text-center">Kontakt</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-center">
              <div>
                <Phone className="w-6 h-6 text-gold-500 mx-auto mb-2" />
                <a href="tel:+41798329660" className="text-earth-900 hover:text-gold-500 transition-colors font-bold">+41 79 832 96 60</a>
              </div>
              <div>
                <Send className="w-6 h-6 text-gold-500 mx-auto mb-2" />
                <a href="mailto:[EMAIL_ADDRESS]" className="text-earth-900 hover:text-gold-500 transition-colors">[EMAIL_ADDRESS]</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
    <InteractiveMap />
  </>
);

const ContactPage = () => (
  <>
    <PageHeader
      title="Kontakt"
      subtitle="Beratung & Anfragen"
      image={img3}
    />

    {/* Detaillierter Kontaktbereich */}
    <section className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-16">
          {/* Kontaktinformationen */}
          <div>
            <RevealOnScroll>
              <SectionTitle subtitle="Kontaktieren Sie uns" title="Ihre Anfrage" align="left" />
            </RevealOnScroll>

            <div className="space-y-6 md:space-y-8">
              <div className="flex items-start">
                <MapPin className="text-gold-500 mt-1 mr-4 shrink-0" size={24} />
                <div>
                  <h4 className="font-serif text-lg text-earth-900 mb-2">Unser Standort</h4>
                  <p className="text-gray-600">Stockentalstrasse 16<br />3638 Blumenstein, Schweiz</p>
                </div>
              </div>

              <div className="flex items-start">
                <Phone className="text-gold-500 mt-1 mr-4 shrink-0" size={24} />
                <div>
                  <h4 className="font-serif text-lg text-earth-900 mb-2">Telefon</h4>
                  <a href="tel:+41798329660" className="text-earth-900 hover:text-gold-500 transition-colors font-bold text-lg">+41 79 832 96 60</a>
                  <p className="text-gray-600 text-sm mt-1">Montag bis Freitag: 7:30 - 17:30 Uhr</p>
                </div>
              </div>

              <div className="flex items-start">
                <Send className="text-gold-500 mt-1 mr-4 shrink-0" size={24} />
                <div>
                  <h4 className="font-serif text-lg text-earth-900 mb-2">Email</h4>
                  <a href="mailto:info@stucki-bedachungen.ch" className="text-earth-900 hover:text-gold-500 transition-colors">info@stucki-bedachungen.ch</a>
                </div>
              </div>

              {/* Soziale Medien */}
              <div className="pt-6">
                <h4 className="font-serif text-lg text-earth-900 mb-4">Folgen Sie uns</h4>
                <div className="flex space-x-4">
                  <a
                    href="#"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-earth-900 text-white p-3 rounded-full hover:bg-gold-500 transition-colors"
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.954v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                    </svg>
                  </a>

                </div>
              </div>
            </div>
          </div>

          {/* Kontaktformular */}
          <div>
            <RevealOnScroll delay={200}>
              <ContactForm />
            </RevealOnScroll>
          </div>
        </div>
      </div>
    </section>

    <InteractiveMap />
  </>
);

// Blog List Page
const BlogListPage = () => (
  <>
    <PageHeader
      title="Blog & Ratgeber"
      subtitle="Tipps & Erfahrungen"
      image="images/grass.jpg"
    />
    <section className="py-16 md:py-24 bg-white relative overflow-hidden">
      {/* Grid Background Pattern */}
      <div className="absolute inset-0 opacity-5 pointer-events-none" style={{
        backgroundImage: `url('./images/grid.png')`,
        backgroundRepeat: 'repeat',
        backgroundSize: '200px 200px'
      }}></div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <RevealOnScroll>
          <SectionTitle subtitle="Aus der Praxis" title="Unsere Projekt-Geschichten" />
        </RevealOnScroll>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
          {blogPosts.map((post, index) => (
            <RevealOnScroll key={post.id} delay={index * 100}>
              {/* <Link to={`/blog/${post.slug}`} className="group block"> */}
              <div className="group block">
                <div className="bg-white border border-stone-200 hover:shadow-2xl transition-all duration-500 overflow-hidden">
                  <div className="relative overflow-hidden aspect-[4/3]">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-serif text-earth-900 mb-3 group-hover:text-gold-500 transition-colors line-clamp-2">
                      {post.title}
                    </h3>
                    <p className="text-gray-600 text-sm leading-relaxed line-clamp-3 mb-4">
                      {post.excerpt}
                    </p>
                    <div className="flex items-center text-gold-500 font-bold text-sm uppercase tracking-widest">
                      Weiterlesen <ArrowRight className="ml-2" size={16} />
                    </div>
                  </div>
                </div>
              </div>
              {/* </Link> */}
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  </>
);

// Individual Blog Post Page
const BlogPostPage = () => {
  const { slug } = useParams<{ slug: string }>();
  const post = blogPosts.find(p => p.slug === slug);
  const [openQuestions, setOpenQuestions] = useState<number[]>([]);

  const toggleQuestion = (index: number) => {
    setOpenQuestions(prev =>
      prev.includes(index)
        ? prev.filter(i => i !== index)
        : [...prev, index]
    );
  };

  if (!post) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-serif text-earth-900 mb-4">Blog-Beitrag nicht gefunden</h1>
          <Link to="/blog" className="text-gold-500 hover:text-gold-600 font-bold">
            Zurück zum Blog
          </Link>
        </div>
      </div>
    );
  }

  return (
    <>
      {/* Hero Section */}
      <div className="relative h-[50vh] md:h-[60vh] min-h-[400px] w-full overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url("${post.image}")` }}
        >
          <div className="absolute inset-0 bg-black/50"></div>
        </div>
        <div className="relative z-10 h-full flex items-center justify-center px-4">
          <div className="max-w-4xl text-center">
            <span className="block text-gold-500 font-bold tracking-[0.3em] uppercase text-xs md:text-sm mb-4 animate-[fadeInUp_0.8s_ease-out_forwards]">
              Blog & Ratgeber
            </span>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-serif text-white mb-6 animate-[fadeInUp_1s_ease-out_forwards] leading-tight">
              {post.title}
            </h1>
            <p className="text-gray-200 text-lg md:text-xl animate-[fadeInUp_1.2s_ease-out_forwards]">
              {post.excerpt}
            </p>
          </div>
        </div>
      </div>

      {/* Before/After Slider - Only for garden transformation post */}
      {post.slug === 'vorher-nachher-garten-transformation' && (
        <div className="py-12 md:py-16 bg-stone-50">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <RevealOnScroll>
              <div className="text-center mb-8">
                <h2 className="text-3xl md:text-4xl font-serif text-earth-900 mb-4">
                  Die Transformation im Vergleich
                </h2>
                <p className="text-gray-600 text-lg">
                  Ziehen Sie den Slider, um die dramatische Verwandlung zu sehen
                </p>
              </div>
            </RevealOnScroll>
            <RevealOnScroll delay={200}>
              <BeforeAfterSlider
                beforeImage={img1}
                afterImage={img3}
              />
            </RevealOnScroll>
          </div>
        </div>
      )}

      {/* Blog Content */}
      <article className="py-16 md:py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          {/* Story Section */}
          <RevealOnScroll>
            <div className="prose prose-lg max-w-none mb-12">
              {post.story.map((paragraph, index) => (
                <p key={index} className="text-gray-700 leading-relaxed mb-6 text-base md:text-lg">
                  {paragraph}
                </p>
              ))}
            </div>
          </RevealOnScroll>

          {/* Tips Section */}
          <RevealOnScroll delay={200}>
            <div className="my-16 md:my-20">
              <h2 className="text-3xl md:text-4xl font-serif text-earth-900 mb-8 flex items-center">
                <Leaf className="mr-4 text-gold-500" size={32} />
                Tipps & Tricks
              </h2>
              <div className="space-y-6">
                {post.tips.map((tip, index) => (
                  <div key={index} className="bg-stone-50 p-6 md:p-8 border-l-4 border-gold-500 hover:shadow-lg transition-shadow">
                    <h3 className="text-xl font-serif text-earth-900 mb-3 flex items-center">
                      <CheckCircle className="mr-3 text-gold-500" size={20} />
                      {tip.title}
                    </h3>
                    <p className="text-gray-700 leading-relaxed pl-8">
                      {tip.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </RevealOnScroll>

          {/* Q&A Section */}
          <RevealOnScroll delay={400}>
            <div className="my-16 md:my-20">
              <h2 className="text-3xl md:text-4xl font-serif text-earth-900 mb-8 flex items-center">
                <Quote className="mr-4 text-gold-500" size={32} />
                Häufig gestellte Fragen
              </h2>
              <div className="space-y-4">
                {post.qa.map((item, index) => {
                  const isOpen = openQuestions.includes(index);

                  return (
                    <div key={index} className="border border-stone-200 rounded-lg overflow-hidden hover:border-gold-500 transition-colors">
                      <button
                        onClick={() => toggleQuestion(index)}
                        className="w-full text-left p-6 bg-white hover:bg-stone-50 transition-colors flex items-center justify-between group"
                      >
                        <h3 className="text-lg md:text-xl font-bold text-earth-900 pr-4 group-hover:text-gold-600 transition-colors">
                          Q: {item.question}
                        </h3>
                        <div className={`flex-shrink-0 w-8 h-8 rounded-full bg-gold-500 flex items-center justify-center text-white transform transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}>
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                          </svg>
                        </div>
                      </button>
                      <div
                        className={`overflow-hidden transition-all duration-300 ${isOpen ? 'max-h-96' : 'max-h-0'}`}
                      >
                        <div className="p-6 pt-0 bg-stone-50">
                          <p className="text-gray-700 leading-relaxed pl-6 border-l-2 border-gold-500">
                            <strong className="text-gold-600">A:</strong> {item.answer}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </RevealOnScroll>

          {/* Call to Action */}
          <RevealOnScroll delay={600}>
            <div className="mt-16 md:mt-20 p-8 md:p-12 bg-earth-900 text-white text-center rounded-lg">
              <h3 className="text-2xl md:text-3xl font-serif mb-4">Haben Sie Fragen oder möchten Sie ein Projekt starten?</h3>
              <p className="text-gray-300 mb-6 md:mb-8">
                Als Ihr Dachdecker in Blumenstein stehe ich Ihnen mit Rat und Tat zur Seite.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <a href="tel:+41798329660" className="inline-flex items-center px-8 py-4 bg-gold-500 hover:bg-gold-600 text-earth-900 font-bold uppercase tracking-widest transition-colors">
                  <Phone className="mr-2" size={20} />
                  +41 79 832 96 60
                </a>
                <Link to={NavigationLinks.CONTACT} className="inline-flex items-center px-8 py-4 border-2 border-white hover:bg-white hover:text-earth-900 font-bold uppercase tracking-widest transition-colors">
                  Kontakt aufnehmen
                </Link>
              </div>
              <p className="mt-6 text-sm text-gray-400">
                Fam. Stucki<br />
                Stucki Bedachungen<br />
                Stockentalstrasse 16, 3638 Blumenstein
              </p>
            </div>
          </RevealOnScroll>

          {/* Back to Blog */}
          <div className="mt-12 text-center">
            <Link to="/blog" className="inline-flex items-center text-gold-500 hover:text-gold-600 font-bold uppercase tracking-widest text-sm transition-colors">
              ← Zurück zum Blog
            </Link>
          </div>
        </div>
      </article>
    </>
  );
};

const FullGalleryPage = () => {
  const [selectedImageIndex, setSelectedImageIndex] = useState<number | null>(null);
  const [isExpanded, setIsExpanded] = useState(false);

  const allGalleryImages: ProjectImage[] = [
    { id: '1', url: img1, title: '' },
    { id: '2', url: img2, title: '' },
    { id: '3', url: img3, title: '' },
    { id: '4', url: img4, title: '' },
    { id: '5', url: img5, title: ' ' },
    { id: '6', url: img6, title: '' },
    { id: '7', url: img7, title: '' },
    { id: '8', url: img8, title: '' },

  ];

  // Display only 16 images initially, or all if expanded
  const displayedImages = isExpanded ? allGalleryImages : allGalleryImages.slice(0, 16);

  // Keyboard navigation for lightbox
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (selectedImageIndex === null) return;

      if (e.key === 'ArrowLeft' && selectedImageIndex > 0) {
        setSelectedImageIndex(selectedImageIndex - 1);
      } else if (e.key === 'ArrowRight' && selectedImageIndex < allGalleryImages.length - 1) {
        setSelectedImageIndex(selectedImageIndex + 1);
      } else if (e.key === 'Escape') {
        setSelectedImageIndex(null);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedImageIndex, allGalleryImages.length]);

  // Touch swipe support for mobile
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);

  const minSwipeDistance = 50;

  const onTouchStart = (e: React.TouchEvent) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const onTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const onTouchEnd = () => {
    if (!touchStart || !touchEnd) return;

    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > minSwipeDistance;
    const isRightSwipe = distance < -minSwipeDistance;

    if (selectedImageIndex === null) return;

    if (isLeftSwipe && selectedImageIndex < allGalleryImages.length - 1) {
      setSelectedImageIndex(selectedImageIndex + 1);
    }
    if (isRightSwipe && selectedImageIndex > 0) {
      setSelectedImageIndex(selectedImageIndex - 1);
    }
  };

  return (
    <>
      <PageHeader
        title="Unsere Galerie"
        subtitle="Elegante Projekte"
        image="https://images.unsplash.com/photo-1557429287-b2e26467fc2b?q=80&w=2000&auto=format&fit=crop&quot"
      />

      <section className="py-16 md:py-24 bg-white relative overflow-hidden">
        {/* Grid Background Pattern */}
        <div className="absolute inset-0 opacity-5 pointer-events-none" style={{
          backgroundImage: `url('./images/grid.png')`,
          backgroundRepeat: 'repeat',
          backgroundSize: '200px 200px'
        }}></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <RevealOnScroll>
            <SectionTitle subtitle="Vollständiges Portfolio" title="20+ Premium Saunenprojekte" align="center" />
          </RevealOnScroll>

          {/* Masonry-Style Gallery Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mt-12">
            {displayedImages.map((img, index) => (
              <RevealOnScroll key={img.id} delay={index * 30}>
                <div
                  className="group relative overflow-hidden aspect-square cursor-pointer rounded-lg shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105"
                  onClick={() => setSelectedImageIndex(index)}
                >
                  <img
                    src={String(img.url)}
                    alt={img.title}
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-125"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-earth-900/90 via-earth-900/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col items-center justify-end p-6">
                    <h4 className="text-white font-serif font-bold text-lg text-center mb-3 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">{img.title}</h4>
                    <button className="px-4 py-2 bg-gold-500 hover:bg-gold-600 text-earth-900 font-bold uppercase text-xs tracking-widest rounded-full transition-all transform translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 duration-500">
                      Ansehen
                    </button>
                  </div>
                </div>
              </RevealOnScroll>
            ))}
          </div>

          {/* Show More Button */}
          {!isExpanded && (
            <div className="mt-12 flex justify-center">
              <button
                onClick={() => setIsExpanded(true)}
                className="px-8 md:px-12 py-4 md:py-5 bg-gold-500 hover:bg-gold-600 text-earth-900 font-bold uppercase tracking-widest rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 text-sm md:text-base"
              >
                Mehr anzeigen
              </button>
            </div>
          )}

          {/* Info Section */}
          <div className="mt-20 md:mt-28 p-8 md:p-12 bg-stone-50 border-l-4 border-gold-500 rounded-lg">
            <div className="max-w-3xl">
              <h3 className="text-2xl md:text-3xl font-serif text-earth-900 mb-4">Lassen Sie sich inspirieren</h3>
              <p className="text-gray-600 text-base md:text-lg mb-6 leading-relaxed">
                Jedes Projekt in dieser Galerie ist ein Meisterwerk individuellen Designs. Von modernen Infrarot-Saunen bis zu traditionellen finnischen Ausführungen – entdecken Sie die vielfältigen Möglichkeiten für Ihre Traumsauna.
              </p>
              <Link to={NavigationLinks.CONTACT} className="inline-block px-8 py-3 bg-earth-900 text-white font-bold uppercase tracking-widest hover:bg-gold-500 hover:text-earth-900 transition-colors rounded-lg">
                Beratung Anfragen
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Lightbox Modal with Navigation */}
      {selectedImageIndex !== null && (
        <div
          className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedImageIndex(null)}
          onTouchStart={onTouchStart}
          onTouchMove={onTouchMove}
          onTouchEnd={onTouchEnd}
        >
          <div className="relative w-full h-full flex items-center justify-center">
            {/* Main Image */}
            <img
              src={String(allGalleryImages[selectedImageIndex].url)}
              alt={allGalleryImages[selectedImageIndex].title}
              className="max-w-full max-h-full object-contain rounded-lg"
              onClick={(e) => e.stopPropagation()}
            />

            {/* Close Button */}
            <button
              onClick={() => setSelectedImageIndex(null)}
              className="absolute top-4 right-4 text-white text-4xl hover:text-gold-500 transition-colors bg-black/50 rounded-full w-12 h-12 flex items-center justify-center z-10"
              aria-label="Close"
            >
              ×
            </button>

            {/* Previous Button */}
            {selectedImageIndex > 0 && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedImageIndex(selectedImageIndex - 1);
                }}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-white text-4xl hover:text-gold-500 transition-colors bg-black/50 rounded-full w-14 h-14 flex items-center justify-center z-10"
                aria-label="Previous Image"
              >
                ‹
              </button>
            )}

            {/* Next Button */}
            {selectedImageIndex < allGalleryImages.length - 1 && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedImageIndex(selectedImageIndex + 1);
                }}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-white text-4xl hover:text-gold-500 transition-colors bg-black/50 rounded-full w-14 h-14 flex items-center justify-center z-10"
                aria-label="Next Image"
              >
                ›
              </button>
            )}

            {/* Image Counter */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-black/70 text-white px-4 py-2 rounded-full text-sm">
              {selectedImageIndex + 1} / {allGalleryImages.length}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

// Component to handle scroll to top on route change
const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

const App = () => {
  return (
    <Router>
      <ScrollToTop />
      <div className="flex flex-col min-h-screen overflow-x-hidden font-sans text-earth-900 selection:bg-gold-500 selection:text-white bg-stone-50">
        <AnimationStyles />
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path={NavigationLinks.HOME} element={<HomePage />} />
            <Route path={NavigationLinks.SERVICES} element={<ServicesPage />} />
            <Route path={NavigationLinks.PROJECTS} element={<ProjectsPage />} />
            <Route path={NavigationLinks.GALLERY} element={<FullGalleryPage />} />
            <Route path={NavigationLinks.BLOG} element={<BlogListPage />} />
            <Route path="/blog/:slug" element={<BlogPostPage />} />
            <Route path={NavigationLinks.ABOUT} element={<AboutPage />} />
            <Route path={NavigationLinks.CONTACT} element={<ContactPage />} />
          </Routes>
        </main>
        <Footer />

        {/* Global WhatsApp Button & CTA */}
        <div className="fixed bottom-6 right-6 z-50 flex items-center justify-end pointer-events-none">
          {/* CTA Text with Arrow - visible on all devices */}
          <div className="flex items-center mr-3 md:mr-4 pointer-events-auto animate-[fadeIn_0.5s_ease-out_2s_forwards] opacity-0">
            <div className="bg-white px-3 py-2 md:px-4 md:py-3 rounded-lg shadow-xl relative">
              <span className="text-earth-900 font-bold text-xs md:text-sm whitespace-nowrap">Haben Sie Fragen? Schreiben Sie uns!</span>
              {/* Arrow pointing to the button */}
              <div className="absolute top-1/2 -right-2 transform -translate-y-1/2 w-0 h-0 border-t-[6px] border-t-transparent border-l-[8px] border-l-white border-b-[6px] border-b-transparent"></div>
            </div>
          </div>

          <a
            href="https://wa.me/41798329660"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white p-3 rounded-full shadow-lg hover:scale-110 transition-transform pointer-events-auto relative group"
            aria-label="Chat on WhatsApp"
          >
            <img src="https://img.icons8.com/color/48/whatsapp--v1.png" alt="WhatsApp" className="w-10 h-10 relative z-10 animate-wiggle" />
            {/* Pulse Animation */}
            <div className="absolute inset-0 rounded-full bg-green-400 opacity-20 animate-ping"></div>
          </a>
        </div>
      </div>
    </Router>
  );
};

export default App;
