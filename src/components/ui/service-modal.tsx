import { useState } from "react";
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogFooter
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { 
  ShieldCheck, Wrench, Clock, Zap, Settings, 
  ClipboardCheck, ArrowRight, CheckCircle2
} from "lucide-react";
import { FormModal } from "./form-modal";

const serviceContent = {
  warranty: {
    icon: ShieldCheck,
    title: "Warranty Support",
    description: "12 Months Comprehensive Warranty on all supplied and installed elevator systems.",
    features: [
      "Covers manufacturing defects & workmanship",
      "Standard component replacement",
      "Prompt service by trained engineers"
    ],
    cta: "Register Warranty"
  },
  maintenance: {
    icon: Wrench,
    title: "Preventive Maintenance",
    description: "Regular inspections to ensure safety, performance, and long service life of elevators.",
    features: [
      "Scheduled inspections & routine servicing",
      "Lubrication of mechanical components",
      "Early fault detection to prevent breakdowns",
      "Safety checks and functional testing"
    ],
    cta: "Schedule Maintenance"
  },
  support: {
    icon: Clock,
    title: "365-Day Technical Support",
    description: "Our service infrastructure ensures continuous operational support throughout the year.",
    features: [
      "365-day service availability",
      "Planned and scheduled inspections",
      "Periodic safety testing",
      "Performance checks"
    ],
    cta: "Contact Support"
  },
  modernization: {
    icon: Zap,
    title: "Modernization & Upgradation",
    description: "Complete solutions to upgrade existing elevators with latest technology.",
    features: [
      "Replacement of controllers & drive systems",
      "Energy-efficient motors",
      "Cabin interior refurbishment",
      "Compliance with updated safety norms"
    ],
    cta: "Get Upgrade Quote"
  },
  repair: {
    icon: Settings,
    title: "Repair & Safety Services",
    description: "Expert repair services ensuring fail-proof operation and maximum safety.",
    features: [
      "Genuine ISO-certified components",
      "Trained experienced technicians",
      "Emergency breakdown response",
      "Safety-first repair protocols"
    ],
    cta: "Request Repair"
  },
  amc: {
    icon: ClipboardCheck,
    title: "AMC Services",
    description: "Comprehensive and Non-Comprehensive plans customized for all client needs.",
    features: [
      "Cost-effective maintenance solutions",
      "Priority service & faster response",
      "Preventive maintenance scheduling",
      "Detailed service reports & records"
    ],
    cta: "Inquire AMC"
  }
};

export function ServiceModal({ type, open, onOpenChange }: { type: string | null, open: boolean, onOpenChange: (open: boolean) => void }) {
  const [showForm, setShowForm] = useState(false);
  const content = type ? serviceContent[type as keyof typeof serviceContent] : null;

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
            <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center mb-4 text-accent mx-auto">
              <content.icon className="w-8 h-8" />
            </div>
            <DialogTitle className="font-heading uppercase text-2xl text-center">
              {content.title}
            </DialogTitle>
          </DialogHeader>
          <div className="py-4 space-y-6">
            <p className="text-gray-600 text-center text-lg leading-relaxed">
              {content.description}
            </p>
            
            <div className="bg-gray-50 p-6 rounded-sm">
              <h4 className="font-heading font-bold uppercase text-xs mb-4 text-accent tracking-widest">Key Features & Benefits</h4>
              <ul className="space-y-3">
                {content.features.map((feature, i) => (
                  <li key={i} className="flex items-center gap-3 text-sm text-gray-700">
                    <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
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
              className="w-full sm:w-auto font-heading uppercase tracking-wider h-12 bg-accent hover:bg-accent/90"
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
