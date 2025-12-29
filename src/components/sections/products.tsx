import { 
  Building2, Activity, Factory, Hotel, Car, 
  Utensils, Flame, Zap, Accessibility, Layout
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { motion } from "framer-motion";
import { useState } from "react";
import { ProductModal } from "@/components/ui/product-modal";

const products = [
  {
    id: "passenger",
    icon: Building2,
    title: "Passenger Lifts",
    description: "Smooth, silent, and energy-efficient lifts for apartments and offices.",
    highlight: "4-26 Passengers"
  },
  {
    id: "hospital",
    icon: Activity,
    title: "Hospital Lifts",
    description: "Hygienic and vibration-free elevators for safe patient movement.",
    highlight: "Stretcher Compatible"
  },
  {
    id: "goods",
    icon: Factory,
    title: "Freight Lifts",
    description: "Heavy-duty industrial material handling up to 5 Tons.",
    highlight: "Up to 5 Tons"
  },
  {
    id: "capsule",
    icon: Hotel,
    title: "Capsule Lifts",
    description: "Premium panoramic glass elevators for malls and hotels.",
    highlight: "Panoramic View"
  },
  {
    id: "car",
    icon: Car,
    title: "Car/Parking Lifts",
    description: "Smart vertical parking solutions for space-optimized buildings.",
    highlight: "Vehicle Movement"
  },
  {
    id: "dumbwaiter",
    icon: Utensils,
    title: "Dumbwaiters",
    description: "Compact service elevators for hotels and restaurants.",
    highlight: "Workflow Efficiency"
  },
  {
    id: "flameproof",
    icon: Flame,
    title: "Flame-Proof Lifts",
    description: "Specialized elevators engineered for hazardous and high-risk environments.",
    highlight: "Industrial Safety"
  },
  {
    id: "mrl",
    icon: Layout,
    title: "MRL Elevators",
    description: "Space-saving, eco-friendly modern Machine Room-Less technology.",
    highlight: "Energy Efficient"
  },
  {
    id: "disabled",
    icon: Accessibility,
    title: "Accessibility Lifts",
    description: "Designed to support inclusive mobility and universal accessibility.",
    highlight: "Disabled-Friendly"
  },
  {
    id: "modernization",
    icon: Zap,
    title: "Modernization",
    description: "Upgrading safety and performance of existing elevators.",
    highlight: "Refurbishment"
  }
];

export function Products() {
  const [activeProduct, setActiveProduct] = useState<string | null>(null);

  return (
    <section id="products" className="py-24 bg-gray-50">
      <ProductModal 
        type={activeProduct} 
        open={!!activeProduct} 
        onOpenChange={(open) => !open && setActiveProduct(null)} 
      />
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-accent font-bold tracking-widest uppercase text-sm">
            Our Product Range
          </span>
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-gray-900">
            Tailored <span className="text-primary">Solutions</span>
          </h2>
          <p className="text-gray-600 text-lg">
            Comprehensive vertical transportation solutions engineered for safety, 
            durability, and operational reliability.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {products.map((product, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              onClick={() => setActiveProduct(product.id)}
              className="cursor-pointer"
            >
              <Card className="h-full border-none shadow-sm hover:shadow-xl transition-all duration-300 group overflow-hidden">
                <div className="h-2 w-full bg-gray-200 group-hover:bg-accent transition-colors duration-300" />
                <CardHeader className="pb-4">
                  <div className="w-12 h-12 bg-primary/5 rounded-sm flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-white transition-colors duration-300 text-primary">
                    <product.icon className="w-6 h-6" />
                  </div>
                  <CardTitle className="font-heading text-xl uppercase tracking-wide">
                    {product.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <CardDescription className="text-base leading-relaxed">
                    {product.description}
                  </CardDescription>
                  <div className="pt-2">
                    <span className="inline-block bg-gray-100 text-gray-600 text-xs font-bold px-2 py-1 uppercase tracking-wider rounded-sm">
                      {product.highlight}
                    </span>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
