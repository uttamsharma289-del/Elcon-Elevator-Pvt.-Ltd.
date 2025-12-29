import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroImage from "@assets/generated_images/modern_glass_elevator_in_skyscraper_atrium.png";
import { motion } from "framer-motion";
import { useState } from "react";
import { FormModal } from "@/components/ui/form-modal";

export function Hero() {
  const [modalType, setModalType] = useState<"visit" | "quote" | null>(null);

  return (
    <div className="relative h-screen w-full overflow-hidden bg-primary/20">
      <FormModal 
        type={modalType || "visit"} 
        open={!!modalType} 
        onOpenChange={(open) => !open && setModalType(null)} 
      />
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-primary/90 to-primary/40 md:to-transparent" />
        <div className="absolute inset-0 bg-black/20" />
      </div>

      <div className="container relative z-10 h-full mx-auto px-4 md:px-6 flex flex-col justify-center">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-3xl space-y-6"
        >
          <div className="flex items-center gap-4">
            <div className="h-1 w-20 bg-accent" />
            <span className="text-accent font-bold tracking-widest uppercase text-sm">
              ISO 9001:2008 Certified
            </span>
          </div>
          
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-heading font-bold text-white leading-[0.9]">
            Vertical <br />
            <span className="text-white/90">Transportation</span> <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-white">
              Solutions
            </span>
          </h1>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 py-4">
             {[
               { label: "Installations", val: "1000+" },
               { label: "ISO Certified", val: "9001:2008" },
               { label: "Service", val: "24/7" }
             ].map((stat, i) => (
               <div key={i} className="border-l-2 border-accent pl-4">
                  <div className="text-2xl font-bold text-white">{stat.val}</div>
                  <div className="text-[10px] uppercase tracking-widest text-white/60">{stat.label}</div>
               </div>
             ))}
          </div>

          <p className="text-xl text-white/80 max-w-xl font-light leading-relaxed italic">
            "Choice to Success"
          </p>

          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <Button 
              size="lg" 
              className="bg-accent text-primary hover:bg-white hover:text-primary font-heading uppercase tracking-wider text-lg h-14 px-8 cursor-pointer"
              onClick={() => setModalType("visit")}
            >
              Free Site Visit
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="border-white text-white hover:bg-white hover:text-primary font-heading uppercase tracking-wider text-lg h-14 px-8 cursor-pointer"
              onClick={() => setModalType("quote")}
            >
              Request Quote
            </Button>
          </div>
        </motion.div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute bottom-0 right-0 p-8 hidden md:block">
         <div className="flex gap-2">
            {[1, 2, 3].map((i) => (
              <div key={i} className={`w-3 h-3 rounded-full ${i === 1 ? "bg-accent" : "bg-white/30"}`} />
            ))}
         </div>
      </div>
    </div>
  );
}
