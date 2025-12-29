import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { MapPin, Phone, Mail, Clock, ExternalLink } from "lucide-react";

export function Contact() {
  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formElement = e.currentTarget;
    const formData = new FormData(formElement);
    
    // Google Form Action URL
    const GOOGLE_FORM_URL = "https://docs.google.com/forms/d/e/1FAIpQLScj0baDEoUQUn7Owad0ty_alYMDPjicmQgWxxr0J28FdrGB6A/formResponse";
    
    // Mapping our form fields to Google Form entry IDs
    // Note: These IDs need to be verified from the Google Form source
    const googleFormData = new FormData();
    googleFormData.append("entry.123456789", formData.get("name") as string);
    googleFormData.append("entry.987654321", formData.get("email") as string);
    googleFormData.append("entry.112233445", formData.get("service") as string);
    googleFormData.append("entry.556677889", formData.get("message") as string);

    try {
      // Use no-cors mode to submit to Google Forms without redirection
      await fetch(GOOGLE_FORM_URL, {
        method: "POST",
        body: googleFormData,
        mode: "no-cors",
      });

      import("sonner").then(({ toast }) => {
        toast.success("Message Sent Successfully!", {
          description: "Our team will contact you within 24 hours.",
        });
      });

      formElement.reset();
    } catch (error) {
      // Fallback to mailto if Google Form fails
      const data = Object.fromEntries(formData.entries());
      const emailAddress = "elconelevatorinfo@gmail.com";
      const subject = `New Contact Message - ${data.name}`;
      let body = `New Contact Message details:\n\n`;
      Object.entries(data).forEach(([key, value]) => {
        if (value) body += `${key.charAt(0).toUpperCase() + key.slice(1)}: ${value}\n`;
      });
      window.location.href = `mailto:${emailAddress}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    }
  }

  return (
    <section id="contact" className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          <div className="space-y-8">
            <div className="space-y-4">
              <span className="text-accent font-bold tracking-widest uppercase text-sm">
                Get In Touch
              </span>
              <h2 className="text-4xl font-heading font-bold text-gray-900">
                Start Your Project
              </h2>
              <p className="text-gray-600 text-lg">
                Ready to elevate your infrastructure? Contact us for quotes, consultations, or maintenance requests.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-gray-100 rounded-sm flex items-center justify-center flex-shrink-0 text-primary">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-heading font-bold uppercase text-lg mb-1">Headquarters</h4>
                  <p className="text-gray-600">Sakti Apartment, 1st Floor, Block-A,</p>
                  <p className="text-gray-600">New Purulia Road, Near Mango Chowk,</p>
                  <p className="text-gray-600">Jamshedpur – 831012</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-gray-100 rounded-sm flex items-center justify-center flex-shrink-0 text-primary">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-heading font-bold uppercase text-lg mb-1">Phone</h4>
                  <a href="https://wa.me/918447784401" target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-accent block">+91 84477 84401 (WhatsApp)</a>
                  <p className="text-gray-600">+91 96351 31727 /+91 94308 73647</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-gray-100 rounded-sm flex items-center justify-center flex-shrink-0 text-primary">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-heading font-bold uppercase text-lg mb-1">Email</h4>
                  <a href="mailto:elconelevatorinfo@gmail.com" className="text-gray-600 hover:text-accent block">elconelevatorinfo@gmail.com</a>
                  <a href="mailto:elconelevator.sales@gmail.com" className="text-gray-600 hover:text-accent block">elconelevator.sales@gmail.com</a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-gray-100 rounded-sm flex items-center justify-center flex-shrink-0 text-primary text-accent">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-heading font-bold uppercase text-lg mb-1">Working Hours</h4>
                  <p className="text-gray-600">7 Days | 09:00 AM – 05:00 PM</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gray-50 p-8 md:p-10 rounded-sm shadow-sm border border-gray-100">
            <h3 className="text-2xl font-heading font-bold mb-6 uppercase">Send us a message</h3>
            <form className="space-y-6" onSubmit={onSubmit}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium uppercase tracking-wide text-gray-700">Name</label>
                  <Input name="name" placeholder="John Doe" className="bg-white" required />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium uppercase tracking-wide text-gray-700">Email</label>
                  <Input name="email" placeholder="john@example.com" type="email" className="bg-white" required />
                </div>
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-medium uppercase tracking-wide text-gray-700">Service Interest</label>
                <select name="service" className="w-full h-10 px-3 rounded-md border border-input bg-white text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
                  <option>New Installation</option>
                  <option>Maintenance / Repair</option>
                  <option>Modernization</option>
                  <option>Consultation</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium uppercase tracking-wide text-gray-700">Message</label>
                <Textarea name="message" placeholder="Tell us about your project requirements..." className="bg-white min-h-[120px]" required />
              </div>

              <Button type="submit" className="w-full h-12 text-lg font-heading uppercase tracking-wider bg-primary hover:bg-primary/90">
                Send Message
              </Button>
              <p className="text-center text-xs text-muted-foreground mt-4 italic">
                “Your request has been received. Our team will contact you within 24 hours.”
              </p>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
}
