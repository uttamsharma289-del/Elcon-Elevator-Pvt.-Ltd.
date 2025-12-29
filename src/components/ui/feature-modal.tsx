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
import { ShieldCheck, Clock, Wrench, Users, ArrowRight } from "lucide-react";
import { FormModal } from "./form-modal";

const featureContent = {
  safety: {
    icon: ShieldCheck,
    title: "Safety First – Certified & Secure Elevator Solutions",
    description: "At ELCON Elevator Pvt. Ltd., safety is our highest priority. We design and install safe, reliable, and certified elevators that comply with industry safety standards and elevator regulations in India. Our elevators are equipped with advanced safety systems to ensure smooth and secure vertical transportation.",
    cta: "Book Free Site Visit"
  },
  delivery: {
    icon: Clock,
    title: "Timely Delivery – On-Time Elevator Installation",
    description: "We are known for our on-time elevator installation and project delivery. Our well-planned execution process ensures that elevators are installed, tested, and commissioned within the committed timeline—without compromising quality.",
    cta: "Get a Quote"
  },
  maintenance_core: {
    icon: Wrench,
    title: "Expert Maintenance – AMC & 24×7 Elevator Service",
    description: "ELCON provides professional elevator maintenance services and AMC support to ensure long-term performance and minimum downtime. Our experienced service team offers preventive maintenance, breakdown service, and emergency elevator repair.",
    cta: "Book Maintenance"
  },
  team: {
    icon: Users,
    title: "Skilled Team – Experienced Elevator Engineers & Technicians",
    description: "Our success is driven by a skilled team of elevator engineers and technicians with extensive experience in installation, modernization, and maintenance of all types of elevators.",
    cta: "Get in Touch"
  }
};

export function FeatureModal({ type, open, onOpenChange }: { type: string | null, open: boolean, onOpenChange: (open: boolean) => void }) {
  const [showForm, setShowForm] = useState(false);
  const content = type ? featureContent[type as keyof typeof featureContent] : null;

  if (!content) return null;

  const handleNext = () => {
    onOpenChange(false);
    setShowForm(true);
  };

  return (
    <>
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent className="sm:max-w-[550px]">
          <DialogHeader>
            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-4 text-primary mx-auto">
              <content.icon className="w-8 h-8" />
            </div>
            <DialogTitle className="font-heading uppercase text-2xl text-center leading-tight">
              {content.title}
            </DialogTitle>
          </DialogHeader>
          <div className="py-4">
            <p className="text-gray-600 text-lg leading-relaxed text-center">
              {content.description}
            </p>
          </div>
          <DialogFooter className="sm:justify-center">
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
        type={type === "delivery" ? "quote" : "visit"} 
        open={showForm} 
        onOpenChange={setShowForm} 
      />
    </>
  );
}
