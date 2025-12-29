import { motion, AnimatePresence } from "framer-motion";
import { Building, Hospital, Hotel, Factory, School, MapPin } from "lucide-react";
import { useState, useEffect } from "react";

const clientCategories = [
  { icon: Building, name: "Builders & Developers" },
  { icon: Hospital, name: "Hospitals & Healthcare" },
  { icon: Hotel, name: "Hotels & Resorts" },
  { icon: Factory, name: "Industries & Manufacturing" },
  { icon: School, name: "Educational Institutions" },
];

const allClients = [
  { name: "Tata Motors Ltd", location: "Jamshedpur" },
  { name: "Apex Hospital (P) Ltd", location: "Jamshedpur" },
  { name: "BMW Industries Ltd", location: "Gamharia & Adityapur" },
  { name: "Hope Super Speciality Hospital", location: "Purnia" },
  { name: "Prime Multi Speciality Hospital", location: "Bhubaneswar" },
  { name: "H.E.C Plant & Administrative Buildings", location: "Ranchi" },
  { name: "Samay Construction (P) Ltd", location: "Multiple Projects" },
  { name: "Dayal Builder", location: "Dayal City & Trade Centre" },
  { name: "Hotel Gautam International", location: "Bodh Gaya" },
  { name: "Sai Chandan Resort", location: "Puri" },
  { name: "J.R Apartment", location: "Jugsalai" },
  { name: "Sahara Kunj", location: "Kadma" },
  { name: "M/s J.K Home maker", location: "Parsudih" },
  { name: "Alishan Tower", location: "Mango" },
  { name: "Urmila Tower", location: "Jugsalai" },
  { name: "Aditya Construction", location: "Mango" },
  { name: "Sneha Lata Apartment", location: "Cuttack" },
  { name: "Nishan Homes", location: "Mango" },
  { name: "Sur Complex", location: "Cuttack" },
  { name: "Hotel Mohan Plaza", location: "Bhadrak" },
  { name: "Steel city homes Pvt Ltd", location: "Zakirnagar" },
  { name: "Green Land homes (P) Ltd", location: "Mango" },
  { name: "Meena Tower", location: "Mango" },
  { name: "Heaven India Realtech Ltd", location: "Adityapur" },
  { name: "Kalimati Homes (P) ltd", location: "Golmuri" },
  { name: "Moon City (K.K. Awas)", location: "Mango" },
  { name: "Sai Niharika Enterprises", location: "Kadma" },
  { name: "Gokul residency", location: "Kadma" },
  { name: "Rose valley", location: "Patna" },
  { name: "Hotel Khusi (P) Ltd", location: "Purnia" },
  { name: "M/s Brijyoti Engg P ltd", location: "Hill View Colony" },
  { name: "Maa Durga Apartment", location: "Parsudih" },
  { name: "Sun Tower", location: "Parsudih" },
  { name: "Raj Mahal", location: "Mango" },
  { name: "Dev Palace", location: "Sakchi" },
  { name: "Ganga Construction", location: "Golmuri" },
  { name: "Disha Construction", location: "Patna" },
  { name: "Jaipur Marble", location: "Mango" },
  { name: "Disha Construction", location: "Patna" },
  { name: "Odyssa Mat Mart", location: "Bhubaneswar" }
];

export function Clients() {
  const [displayedClients, setDisplayedClients] = useState(allClients.slice(0, 10));

  useEffect(() => {
    const interval = setInterval(() => {
      setDisplayedClients(() => {
        const nextBatch = [];
        const available = [...allClients];
        for (let i = 0; i < 10; i++) {
          const randomIndex = Math.floor(Math.random() * available.length);
          nextBatch.push(available.splice(randomIndex, 1)[0]);
        }
        return nextBatch;
      });
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="clients" className="py-24 bg-gray-50 overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-primary font-bold tracking-widest uppercase text-sm">Our Network</span>
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-gray-900">
            Trusted by <span className="text-primary">1000+</span> Projects
          </h2>
          <p className="text-gray-600 text-lg">
            Our commitment to quality has built long-lasting relationships across Jharkhand, Odisha, Bihar, and beyond.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 mb-16">
          {clientCategories.map((cat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white p-6 rounded-sm border border-gray-100 flex flex-col items-center text-center gap-3 shadow-sm hover:shadow-md transition-shadow"
            >
              <cat.icon className="w-8 h-8 text-primary" />
              <span className="text-xs font-bold uppercase tracking-wider text-gray-700">{cat.name}</span>
            </motion.div>
          ))}
        </div>

        <div className="bg-white rounded-sm border border-gray-100 shadow-xl overflow-hidden min-h-[500px]">
          <div className="bg-primary p-4">
            <h3 className="text-white font-heading font-bold uppercase tracking-wide">Key Client Highlights</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-gray-100">
            <AnimatePresence mode="popLayout">
              {displayedClients.map((client, i) => (
                <motion.div
                  key={`${client.name}-${i}`}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.5, delay: i * 0.05 }}
                  className="p-4 flex items-center justify-between hover:bg-gray-50 transition-colors"
                >
                  <span className="font-medium text-gray-800">{client.name}</span>
                  <span className="text-xs font-bold text-gray-400 uppercase flex items-center gap-1">
                    <MapPin className="w-3 h-3" /> {client.location}
                  </span>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}