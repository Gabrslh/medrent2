
import React, { useState, useEffect } from 'react';
import { 
  ShieldCheck, 
  Search, 
  Calendar, 
  Stethoscope, 
  Wind, 
  Users, 
  Trash2, 
  Sparkles, 
  ChevronDown, 
  ArrowRight,
  CheckCircle2,
  Clock,
  MapPin,
  Check
} from 'lucide-react';

// Sub-components
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import PainSection from './components/PainSection';
import ValueProp from './components/ValueProp';
import HowItWorks from './components/HowItWorks';
import TechnicalFilters from './components/TechnicalFilters';
import TrustSection from './components/TrustSection';
import ReviewSection from './components/ReviewSection';
import FAQ from './components/FAQ';
import LeadMagnet from './components/LeadMagnet';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col selection:bg-blue-100 selection:text-blue-900">
      <Navbar />
      <main>
        <Hero />
        <PainSection />
        <ValueProp />
        <HowItWorks />
        <ReviewSection />
        <TechnicalFilters />
        <TrustSection />
        <FAQ />
        <LeadMagnet />
      </main>
      <Footer />
    </div>
  );
};

export default App;
