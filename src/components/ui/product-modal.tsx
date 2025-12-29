import { useState } from "react";
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogDescription,
  DialogFooter
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { 
  Building2, Activity, Factory, Hotel, Car, 
  Utensils, Flame, Zap, Accessibility, ArrowRight,
  ShieldCheck, Layout
} from "lucide-react";
import { FormModal } from "./form-modal";

const productContent = {
  passenger: {
    icon: Building2,
    title: "Passenger Elevators",
    description: "Passenger elevators designed for residential, commercial, and institutional buildings, offering smooth operation and long-term reliability.",
    features: [
      "Capacity ranging from 4 to 26 passengers",
      "Manual and automatic door options",
      "MRL and conventional traction systems",
      "Energy-efficient drives and noise-free operation"
    ],
    cta: "Request Quote"
  },
  hospital: {
    icon: Activity,
    title: "Hospital / Bed & Stretcher Elevators",
    description: "Engineered to ensure safe, smooth, and hygienic transportation of patients, stretchers, and medical staff.",
    features: [
      "Capacity suitable for 10–26 passengers",
      "Stretcher-compatible wide cabins",
      "Auto doors with precise leveling",
      "Jerk-free and vibration-free movement"
    ],
    cta: "Request Quote"
  },
  goods: {
    icon: Factory,
    title: "Goods & Freight Elevators",
    description: "Heavy-duty elevators designed for industrial material handling and continuous operation.",
    features: [
      "Load capacity from 1 Ton up to 5 Tons",
      "Robust mechanical structure",
      "Manual or automatic shutter doors",
      "Designed for high-cycle usage"
    ],
    cta: "Request Quote"
  },
  capsule: {
    icon: Hotel,
    title: "Capsule / Glass Elevators",
    description: "Architectural elevators that combine performance with premium aesthetics.",
    features: [
      "Panoramic glass cabins (3-side or 5-side)",
      "Custom interior finishes and lighting",
      "Smooth and stable ride quality"
    ],
    cta: "Request Quote"
  },
  car: {
    icon: Car,
    title: "Car / Parking Elevators",
    description: "Space-efficient vertical transportation systems for safe vehicle movement.",
    features: [
      "High load-bearing capacity",
      "Advanced safety locking mechanisms",
      "Traction or hydraulic systems available"
    ],
    cta: "Request Quote"
  },
  dumbwaiter: {
    icon: Utensils,
    title: "Dumbwaiters",
    description: "Compact service elevators intended exclusively for material transportation.",
    features: [
      "Designed for food, files, medical supplies",
      "Low maintenance and efficient operation",
      "Improves workflow efficiency"
    ],
    cta: "Request Quote"
  },
  flameproof: {
    icon: Flame,
    title: "Flame-Proof Elevators",
    description: "Specialized elevators engineered for hazardous and high-risk environments.",
    features: [
      "Flame-proof electrical components",
      "Enhanced safety controls",
      "Designed as per industrial safety norms"
    ],
    cta: "Request Quote"
  },
  mrl: {
    icon: Layout,
    title: "Machine Room-Less (MRL) Elevators",
    description: "Modern, space-saving elevator solutions with lower energy consumption.",
    features: [
      "No separate machine room required",
      "Reduced civil construction cost",
      "Environment-friendly and efficient"
    ],
    cta: "Request Quote"
  },
  disabled: {
    icon: Accessibility,
    title: "Accessibility / Disabled-Friendly Elevators",
    description: "Designed to support inclusive mobility and universal accessibility.",
    features: [
      "Wheelchair-friendly cabin design",
      "Braille buttons and audio announcements",
      "Smooth leveling for user safety"
    ],
    cta: "Request Quote"
  },
  modernization: {
    icon: Zap,
    title: "Modernization & Retrofit Solutions",
    description: "Upgradation of existing elevators to meet current safety and performance standards.",
    features: [
      "Control panel and VVVF drive replacement",
      "Auto door conversion",
      "Safety system enhancement",
      "Improved ride comfort and reliability"
    ],
    cta: "Request Quote"
  }
};

export function ProductModal({ type, open, onOpenChange }: { type: string | null, open: boolean, onOpenChange: (open: boolean) => void }) {
  const [showForm, setShowForm] = useState(false);
  const content = type ? productContent[type as keyof typeof productContent] : null;

  if (!content) return null;

  const handleNext = () => {
    onOpenChange(false);
    setShowForm(true);
  };

  return (
    <>
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-4 text-primary mx-auto">
              <content.icon className="w-8 h-8" />
            </div>
            <DialogTitle className="font-heading uppercase text-2xl text-center leading-tight">
              {content.title}
            </DialogTitle>
          </DialogHeader>
          <div className="py-4 space-y-6">
            <p className="text-gray-600 text-lg leading-relaxed text-center">
              {content.description}
            </p>
            
            <div className="bg-gray-50 p-6 rounded-sm">
              <h4 className="font-heading font-bold uppercase text-sm mb-4 text-primary tracking-widest">Specifications & Features</h4>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {content.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
                    <ShieldCheck className="w-4 h-4 text-accent mt-0.5 shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <DialogFooter className="sm:justify-center pt-2">
            <Button 
              onClick={handleNext} 
              size="lg" 
              className="w-full sm:w-auto font-heading uppercase tracking-wider h-12 px-8"
            >
              {content.cta} <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <FormModal 
        type="quote" 
        open={showForm} 
        onOpenChange={setShowForm} 
      />
    </>
  );
}
