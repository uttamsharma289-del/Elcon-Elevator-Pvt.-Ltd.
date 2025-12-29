import { Wrench, Zap, Shield, RotateCcw } from "lucide-react";
import { motion } from "framer-motion";

const services = [
  {
    icon: Wrench,
    title: "Preventive Maintenance",
    description: "Regular check-ups and lubrication to prevent breakdowns and extend the life of your elevator system.",
    points: ["365-day support", "Scheduled inspections", "Safety testing"]
  },
  {
    icon: Zap,
    title: "Modernization",
    description: "Upgrading existing elevators with state-of-the-art controllers, motors, and aesthetic cabin finishes.",
    points: ["Energy efficiency", "Improved ride quality", "Compliance updates"]
  },
  {
    icon: Shield,
    title: "Repair & Safety",
    description: "Expert repair services using high-quality components from ISO certified suppliers for fail-proof operation.",
    points: ["Genuine parts", "Expert technicians", "Emergency response"]
  },
  {
    icon: RotateCcw,
    title: "AMC Services",
    description: "Comprehensive Annual Maintenance Contracts tailored to the specific needs of residential and commercial units.",
    points: ["Cost-effective", "Priority service", "Detailed reporting"]
  }
];

export function Services() {
  return (
    <section id="services" className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl space-y-4">
            <span className="text-primary font-bold tracking-widest uppercase text-sm flex items-center gap-2">
              <span className="w-8 h-[2px] bg-primary"></span> Our Expertise
            </span>
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-gray-900 leading-tight">
              Comprehensive <span className="text-primary">Service</span> & Support
            </h2>
            <p className="text-gray-600 text-lg">
              We provide total 360° customer satisfaction with our workmanship and after-sales 
              support available 365 days a year.
            </p>
          </div>
          <div className="hidden lg:block">
            <div className="bg-accent/10 border border-accent/20 p-4 rounded-sm">
              <p className="text-primary font-bold text-sm uppercase tracking-tighter">12 Months Warranty on all products</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group p-8 border border-gray-100 bg-gray-50/50 hover:bg-white hover:shadow-2xl hover:border-transparent transition-all duration-500 rounded-sm"
            >
              <div className="flex flex-col md:flex-row gap-6">
                <div className="w-14 h-14 bg-primary text-white flex items-center justify-center shrink-0 rounded-sm group-hover:scale-110 transition-transform duration-500">
                  <service.icon className="w-7 h-7" />
                </div>
                <div className="space-y-4">
                  <h3 className="text-2xl font-heading font-bold uppercase tracking-wide group-hover:text-primary transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {service.description}
                  </p>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2">
                    {service.points.map((point, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-sm font-medium text-gray-500">
                        <div className="w-1.5 h-1.5 bg-accent rounded-full" />
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
