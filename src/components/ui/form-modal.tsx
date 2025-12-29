import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogDescription 
} from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { Mail } from "lucide-react";

const siteVisitSchema = z.object({
  fullName: z.string().min(2, "Name is required"),
  mobile: z.string().min(10, "Valid mobile number is required"),
  email: z.string().email().optional().or(z.string().length(0)),
  location: z.string().min(2, "Location is required"),
  buildingType: z.string().min(1, "Please select building type"),
  projectType: z.string().min(1, "Please select project type"),
  preferredDate: z.string().min(1, "Preferred date is required"),
  preferredTime: z.string().min(1, "Preferred time is required"),
});

const quoteSchema = z.object({
  fullName: z.string().min(2, "Name is required"),
  mobile: z.string().min(10, "Valid mobile number is required"),
  email: z.string().email("Valid email is required"),
  location: z.string().min(2, "Location is required"),
  elevatorType: z.string().min(1, "Please select elevator type"),
  floors: z.string().min(1, "Number of floors is required"),
  capacity: z.string().optional(),
  quantity: z.string().min(1, "Quantity is required"),
  doorType: z.string().min(1, "Please select door type"),
  projectStage: z.string().min(1, "Please select project stage"),
  message: z.string().optional(),
});

interface FormModalProps {
  type: "visit" | "quote";
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function FormModal({ type, open, onOpenChange }: FormModalProps) {
  const isVisit = type === "visit";
  
  const form = useForm<any>({
    resolver: zodResolver(isVisit ? siteVisitSchema : quoteSchema),
    defaultValues: isVisit ? {
      fullName: "",
      mobile: "",
      email: "",
      location: "",
      buildingType: "",
      projectType: "",
      preferredDate: "",
      preferredTime: "",
    } : {
      fullName: "",
      mobile: "",
      email: "",
      location: "",
      elevatorType: "",
      floors: "",
      capacity: "",
      quantity: "1",
      doorType: "",
      projectStage: "",
      message: "",
    },
  });

  async function onSubmit(data: any) {
    const GOOGLE_FORM_URL = "https://docs.google.com/forms/d/e/1FAIpQLScj0baDEoUQUn7Owad0ty_alYMDPjicmQgWxxr0J28FdrGB6A/formResponse";
    
    const googleFormData = new FormData();
    Object.entries(data).forEach(([key, value]) => {
      // These entry IDs are placeholders and should be replaced with actual ones
      googleFormData.append(`entry.${key}`, value as string);
    });

    try {
      await fetch(GOOGLE_FORM_URL, {
        method: "POST",
        body: googleFormData,
        mode: "no-cors",
      });

      toast.success("Request Sent Successfully!", {
        description: "Our team will contact you within 24 hours.",
      });

      onOpenChange(false);
      form.reset();
    } catch (error) {
      // Fallback to mailto
      const emailAddress = "elconelevatorinfo@gmail.com";
      const subject = `New ${isVisit ? "Site Visit" : "Quote"} Request - ${data.fullName}`;
      let body = `New ${isVisit ? "Site Visit" : "Quote"} Request details:\n\n`;
      Object.entries(data).forEach(([key, value]) => {
        if (value) {
          const label = key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase());
          body += `${label}: ${value}\n`;
        }
      });
      window.location.href = `mailto:${emailAddress}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      onOpenChange(false);
      form.reset();
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="font-heading uppercase text-2xl">
            {isVisit ? "Book Free Site Visit" : "Get a Quote"}
          </DialogTitle>
          <DialogDescription>
            {isVisit 
              ? "Fill out the details below and our team will visit your site for a free inspection."
              : "Provide your requirements and we'll get back to you with a detailed quotation."}
          </DialogDescription>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 py-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="fullName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Full Name</FormLabel>
                    <FormControl><Input placeholder="John Doe" {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="mobile"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Mobile Number</FormLabel>
                    <FormControl><Input placeholder="+91" {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email Address {isVisit && "(Optional)"}</FormLabel>
                    <FormControl><Input placeholder="john@example.com" {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="location"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>City / Site Location</FormLabel>
                    <FormControl><Input placeholder="Jamshedpur" {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            {isVisit ? (
              <>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="buildingType"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Type of Building</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger><SelectValue placeholder="Select type" /></SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="residential">Residential</SelectItem>
                            <SelectItem value="commercial">Commercial</SelectItem>
                            <SelectItem value="hospital">Hospital</SelectItem>
                            <SelectItem value="hotel">Hotel</SelectItem>
                            <SelectItem value="industrial">Industrial</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="projectType"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Project Type</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger><SelectValue placeholder="Select type" /></SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="new">New Construction</SelectItem>
                            <SelectItem value="existing">Existing Building (Repair/Modernization)</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="preferredDate"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Preferred Date</FormLabel>
                        <FormControl><Input type="date" {...field} /></FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="preferredTime"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Preferred Time Slot</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger><SelectValue placeholder="Select slot" /></SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="morning">Morning</SelectItem>
                            <SelectItem value="afternoon">Afternoon</SelectItem>
                            <SelectItem value="evening">Evening</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              </>
            ) : (
              <>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="elevatorType"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Type of Elevator Required</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger><SelectValue placeholder="Select type" /></SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="passenger">Passenger Elevator</SelectItem>
                            <SelectItem value="hospital">Hospital / Bed Elevator</SelectItem>
                            <SelectItem value="goods">Goods / Freight Elevator</SelectItem>
                            <SelectItem value="capsule">Capsule / Glass Elevator</SelectItem>
                            <SelectItem value="car">Car / Parking Elevator</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="floors"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Number of Floors</FormLabel>
                        <FormControl><Input placeholder="e.g. G+5" {...field} /></FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="capacity"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Load Capacity (Optional)</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger><SelectValue placeholder="Select capacity" /></SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="6p">6 Passenger</SelectItem>
                            <SelectItem value="8p">8 Passenger</SelectItem>
                            <SelectItem value="10p">10 Passenger</SelectItem>
                            <SelectItem value="15p">15 Passenger / Bed Lift</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="quantity"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Number of Elevators</FormLabel>
                        <FormControl><Input type="number" {...field} /></FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="doorType"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Preferred Door Type</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger><SelectValue placeholder="Select door type" /></SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="automatic">Automatic Door</SelectItem>
                            <SelectItem value="manual">Manual Door</SelectItem>
                            <SelectItem value="no-preference">No Preference</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="projectStage"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Project Stage</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger><SelectValue placeholder="Select stage" /></SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="planning">Planning Stage</SelectItem>
                            <SelectItem value="construction">Construction in Progress</SelectItem>
                            <SelectItem value="ready">Ready Building</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                <FormField
                  control={form.control}
                  name="message"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Additional Requirements (Optional)</FormLabel>
                      <FormControl><Textarea placeholder="Any specific requirements..." {...field} /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </>
            )}

            <div className="pt-4">
              <Button type="submit" className="w-full h-12 text-lg font-heading uppercase tracking-wider">
                {isVisit ? "Book Free Site Visit" : "Get a Quote"}
              </Button>
              <p className="text-center text-xs text-muted-foreground mt-4 italic">
                “Your request has been received. Our team will contact you within 24 hours.”
              </p>
            </div>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
