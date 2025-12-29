import { CheckCircle2 } from "lucide-react";
import aboutImage from "@assets/generated_images/brushed_steel_elevator_control_panel_detail.png";
import { motion } from "framer-motion";

export function About() {
  return (
    <section id="about" className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Text Content */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            <div className="space-y-4">
              <span className="text-primary font-bold tracking-widest uppercase text-sm flex items-center gap-2">
                <span className="w-8 h-[2px] bg-primary"></span> About Us
              </span>
              <h2 className="text-4xl md:text-5xl font-heading font-bold text-gray-900 leading-tight">
                Engineered for <span className="text-primary">Safety</span> & <span className="text-primary">Reliability</span>
              </h2>
              <p className="text-gray-600 text-lg leading-relaxed">
                ELCON Elevator Pvt. Ltd. is an ISO 9001:2008 certified company engaged in providing complete elevator solutions—from planning and manufacturing to installation, modernization, and maintenance.
              </p>
              <p className="text-gray-600 leading-relaxed">
                We use advanced technology, quality-tested components, and skilled manpower to deliver elevators that ensure safety, comfort, and long-term reliability. Our commitment to quality and timely delivery has helped us build long-lasting relationships with clients across Jharkhand, Odisha, Bihar, and neighboring regions.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {[
                "1000+ Installations",
                "Machine Room-Less Tech",
                "Advanced VVVF Drives",
                "Custom Site Designs"
              ].map((item, index) => (
                <div key={index} className="flex items-center gap-3">
                  <CheckCircle2 className="w-6 h-6 text-accent flex-shrink-0" />
                  <span className="font-medium text-gray-800">{item}</span>
                </div>
              ))}
            </div>

            <div className="pt-4">
              <div className="inline-block bg-gray-100 p-6 rounded-sm border-l-4 border-accent">
                <p className="text-gray-700 italic font-medium">
                  "Time and commitment is the essence of our company. We aim for 360° customer satisfaction."
                </p>
              </div>
            </div>
          </motion.div>

          {/* Image Content */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="absolute -top-10 -right-10 w-64 h-64 bg-accent/10 rounded-full blur-3xl" />
            <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-primary/10 rounded-full blur-3xl" />
            
            <div className="relative z-10">
              <img 
                src={aboutImage} 
                alt="Elevator Control Panel" 
                className="w-full h-auto rounded-sm shadow-2xl grayscale-[20%] hover:grayscale-0 transition-all duration-500"
              />
              
              <div className="absolute -bottom-6 -left-6 bg-primary text-white p-8 shadow-xl max-w-xs hidden md:block">
                <p className="font-heading text-4xl font-bold mb-1">15+</p>
                <p className="uppercase tracking-wide text-sm text-white/80">Years of Engineering Excellence</p>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
