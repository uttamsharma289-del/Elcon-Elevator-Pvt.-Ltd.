import { ShieldCheck, Clock, Award, Wrench, Zap, Settings, ClipboardCheck } from "lucide-react";
import { motion } from "framer-motion";
import { useState } from "react";
import { ServiceModal } from "@/components/ui/service-modal";
import { FeatureModal } from "@/components/ui/feature-modal";

const serviceFeatures = [
  {
    id: "warranty",
    icon: ShieldCheck,
    title: "Warranty Support",
    description: "12 Months Comprehensive Warranty on all elevator systems.",
    highlight: "Comprehensive Coverage"
  },
  {
    id: "maintenance",
    icon: Wrench,
    title: "Preventive Maintenance",
    description: "Scheduled inspections to ensure safety and long service life.",
    highlight: "Proactive Care"
  },
  {
    id: "support",
    icon: Clock,
    title: "365-Day Support",
    description: "Professional technical support available 365 days a year.",
    highlight: "Round-the-clock"
  },
  {
    id: "modernization",
    icon: Zap,
    title: "Modernization",
    description: "Upgrading existing systems with latest technology and aesthetics.",
    highlight: "Technology Upgrade"
  },
  {
    id: "repair",
    icon: Settings,
    title: "Repair & Safety",
    description: "Expert repair services using genuine ISO-certified components.",
    highlight: "Expert Repairs"
  },
  {
    id: "amc",
    icon: ClipboardCheck,
    title: "AMC Services",
    description: "Customized Annual Maintenance Contracts for all client needs.",
    highlight: "Cost-Effective"
  }
];

const coreValues = [
  {
    id: "safety",
    icon: ShieldCheck,
    title: "Safety First",
    description: "Certified & secure elevators complying with industry standards."
  },
  {
    id: "delivery",
    icon: Clock,
    title: "Timely Delivery",
    description: "On-time installation and project delivery without quality compromise."
  },
  {
    id: "maintenance_core",
    icon: Wrench,
    title: "Expert Maintenance",
    description: "AMC and 24x7 service to ensure minimum downtime."
  },
  {
    id: "team",
    icon: Settings, // Using Settings icon to represent technical team expertise
    title: "Skilled Team",
    description: "Experienced engineers for precision installation & service."
  }
];

export function Features() {
  const [activeService, setActiveService] = useState<string | null>(null);
  const [activeFeature, setActiveFeature] = useState<string | null>(null);

  return (
    <section id="features">
      {/* Core Values / Feature Section */}
      <div className="py-20 bg-primary text-white">
        <FeatureModal 
          type={activeFeature} 
          open={!!activeFeature} 
          onOpenChange={(open) => !open && setActiveFeature(null)} 
        />
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            {coreValues.map((feature, index) => (
              <button 
                key={index} 
                onClick={() => setActiveFeature(feature.id)}
                className="flex flex-col items-center text-center space-y-4 group cursor-pointer focus:outline-none"
              >
                <div className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center mb-2 group-hover:bg-accent group-hover:text-primary transition-all duration-300">
                  <feature.icon className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-heading font-bold uppercase tracking-wider">
                  {feature.title}
                </h3>
                <p className="text-white/70 leading-relaxed">
                  {feature.description}
                </p>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Service & Support Section */}
      <div className="py-24 bg-white relative overflow-hidden">
        <ServiceModal 
          type={activeService} 
          open={!!activeService} 
          onOpenChange={(open) => !open && setActiveService(null)} 
        />
        
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="text-primary font-bold tracking-widest uppercase text-sm">
              Service & Support
            </span>
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-gray-900">
              360° Customer <span className="text-accent">Satisfaction</span>
            </h2>
            <p className="text-gray-600 text-lg">
              Complete end-to-end support ensuring safe, reliable, and 
              uninterrupted elevator operation throughout its lifecycle.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {serviceFeatures.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                onClick={() => setActiveService(feature.id)}
                className="group cursor-pointer"
              >
                <div className="p-8 border border-gray-100 rounded-sm hover:border-accent transition-all duration-300 hover:shadow-xl bg-white h-full flex flex-col">
                  <div className="w-14 h-14 bg-gray-50 rounded-sm flex items-center justify-center mb-6 group-hover:bg-accent group-hover:text-white transition-colors duration-300 text-accent">
                    <feature.icon className="w-7 h-7" />
                  </div>
                  <h3 className="text-xl font-heading font-bold uppercase mb-3 tracking-wide group-hover:text-accent transition-colors duration-300">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed mb-6 flex-grow">
                    {feature.description}
                  </p>
                  <div className="pt-4 border-t border-gray-50 flex items-center justify-between">
                    <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">
                      {feature.highlight}
                    </span>
                    <div className="text-accent opacity-0 group-hover:opacity-100 transform translate-x-[-10px] group-hover:translate-x-0 transition-all duration-300">
                      <Award className="w-5 h-5" />
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Commitment Badges */}
          <div className="mt-20 pt-10 border-t border-gray-100 grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { label: "15+ Years Technical Expertise", icon: Award },
              { label: "Safety & Quality Compliant", icon: ShieldCheck },
              { label: "Custom Engineering Solutions", icon: Settings },
              { label: "Reliable AMC Support", icon: ClipboardCheck }
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-3 justify-center text-center md:text-left">
                <item.icon className="w-5 h-5 text-accent shrink-0" />
                <span className="text-xs font-bold uppercase tracking-wider text-gray-500">{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
