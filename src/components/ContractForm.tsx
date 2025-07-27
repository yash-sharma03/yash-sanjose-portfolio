import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import emailjs from '@emailjs/browser';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { Loader2, Send } from "lucide-react";

const contractFormSchema = z.object({
  // Client Information
  clientName: z.string().min(2, "Name must be at least 2 characters"),
  clientEmail: z.string().email("Please enter a valid email address"),
  clientPhone: z.string().min(10, "Please enter a valid phone number"),
  companyName: z.string().min(2, "Company name must be at least 2 characters"),
  
  // Project Details
  projectTitle: z.string().min(5, "Project title must be at least 5 characters"),
  projectDescription: z.string().min(20, "Please provide a detailed project description (minimum 20 characters)"),
  projectType: z.string().min(1, "Please select a project type"),
  
  // Budget and Timeline
  budget: z.string().min(1, "Please select a budget range"),
  timeline: z.string().min(1, "Please select a timeline"),
  startDate: z.string().min(1, "Please provide a preferred start date"),
  
  // Requirements
  specificRequirements: z.string().min(10, "Please provide specific requirements (minimum 10 characters)"),
  additionalNotes: z.string().optional(),
});

type ContractFormData = z.infer<typeof contractFormSchema>;

export const ContractForm = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const form = useForm<ContractFormData>({
    resolver: zodResolver(contractFormSchema),
    defaultValues: {
      clientName: "",
      clientEmail: "",
      clientPhone: "",
      companyName: "",
      projectTitle: "",
      projectDescription: "",
      projectType: "",
      budget: "",
      timeline: "",
      startDate: "",
      specificRequirements: "",
      additionalNotes: "",
    },
  });

  const onSubmit = async (data: ContractFormData) => {
    setIsSubmitting(true);
    
    try {
      // Using EmailJS for email handling
      const templateParams = {
        subject: `New Contract Request: ${data.projectTitle}`,
        client_name: data.clientName,
        client_email: data.clientEmail,
        client_phone: data.clientPhone,
        company_name: data.companyName,
        project_title: data.projectTitle,
        project_description: data.projectDescription,
        project_type: data.projectType,
        budget: data.budget,
        timeline: data.timeline,
        start_date: data.startDate,
        specific_requirements: data.specificRequirements,
        additional_notes: data.additionalNotes || 'None',
        submitted_at: new Date().toLocaleString(),
      };

      await emailjs.send(
        'YOUR_SERVICE_ID', // Replace with your EmailJS service ID
        'YOUR_TEMPLATE_ID', // Replace with your EmailJS template ID
        templateParams,
        'YOUR_PUBLIC_KEY' // Replace with your EmailJS public key
      );

      toast({
        title: "Contract Request Submitted!",
        description: "Thank you for your interest. I'll review your request and get back to you within 24 hours.",
      });
      form.reset();
    } catch (error) {
      toast({
        title: "Submission Failed",
        description: "There was an error submitting your request. Please try again or contact me directly.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Card className="w-full max-w-4xl mx-auto">
      <CardHeader>
        <CardTitle className="text-2xl font-bold text-center">Project Contract Request</CardTitle>
        <CardDescription className="text-center">
          Fill out this form to request a detailed project proposal and contract
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          {/* Client Information Section */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Client Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="clientName">Full Name *</Label>
                <Input
                  id="clientName"
                  {...form.register("clientName")}
                  placeholder="John Doe"
                />
                {form.formState.errors.clientName && (
                  <p className="text-sm text-destructive">{form.formState.errors.clientName.message}</p>
                )}
              </div>
              <div className="space-y-2">
                <Label htmlFor="clientEmail">Email Address *</Label>
                <Input
                  id="clientEmail"
                  type="email"
                  {...form.register("clientEmail")}
                  placeholder="john@company.com"
                />
                {form.formState.errors.clientEmail && (
                  <p className="text-sm text-destructive">{form.formState.errors.clientEmail.message}</p>
                )}
              </div>
              <div className="space-y-2">
                <Label htmlFor="clientPhone">Phone Number *</Label>
                <Input
                  id="clientPhone"
                  {...form.register("clientPhone")}
                  placeholder="+1 (555) 123-4567"
                />
                {form.formState.errors.clientPhone && (
                  <p className="text-sm text-destructive">{form.formState.errors.clientPhone.message}</p>
                )}
              </div>
              <div className="space-y-2">
                <Label htmlFor="companyName">Company Name *</Label>
                <Input
                  id="companyName"
                  {...form.register("companyName")}
                  placeholder="Acme Corporation"
                />
                {form.formState.errors.companyName && (
                  <p className="text-sm text-destructive">{form.formState.errors.companyName.message}</p>
                )}
              </div>
            </div>
          </div>

          {/* Project Details Section */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Project Details</h3>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="projectTitle">Project Title *</Label>
                <Input
                  id="projectTitle"
                  {...form.register("projectTitle")}
                  placeholder="AI-Powered Customer Analytics Dashboard"
                />
                {form.formState.errors.projectTitle && (
                  <p className="text-sm text-destructive">{form.formState.errors.projectTitle.message}</p>
                )}
              </div>
              <div className="space-y-2">
                <Label htmlFor="projectType">Project Type *</Label>
                <Select onValueChange={(value) => form.setValue("projectType", value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select project type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="data-analysis">Data Analysis & Insights</SelectItem>
                    <SelectItem value="ai-ml">AI/ML Development</SelectItem>
                    <SelectItem value="product-strategy">Product Strategy & Management</SelectItem>
                    <SelectItem value="web-development">Web Development</SelectItem>
                    <SelectItem value="consulting">Business Consulting</SelectItem>
                    <SelectItem value="other">Other (specify in description)</SelectItem>
                  </SelectContent>
                </Select>
                {form.formState.errors.projectType && (
                  <p className="text-sm text-destructive">{form.formState.errors.projectType.message}</p>
                )}
              </div>
              <div className="space-y-2">
                <Label htmlFor="projectDescription">Project Description *</Label>
                <Textarea
                  id="projectDescription"
                  {...form.register("projectDescription")}
                  placeholder="Provide a detailed description of your project, including goals, scope, and expected outcomes..."
                  className="min-h-[120px]"
                />
                {form.formState.errors.projectDescription && (
                  <p className="text-sm text-destructive">{form.formState.errors.projectDescription.message}</p>
                )}
              </div>
            </div>
          </div>

          {/* Budget and Timeline Section */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Budget & Timeline</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label htmlFor="budget">Budget Range *</Label>
                <Select onValueChange={(value) => form.setValue("budget", value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select budget" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="under-5k">Under $5,000</SelectItem>
                    <SelectItem value="5k-10k">$5,000 - $10,000</SelectItem>
                    <SelectItem value="10k-25k">$10,000 - $25,000</SelectItem>
                    <SelectItem value="25k-50k">$25,000 - $50,000</SelectItem>
                    <SelectItem value="50k-plus">$50,000+</SelectItem>
                    <SelectItem value="discuss">Let's discuss</SelectItem>
                  </SelectContent>
                </Select>
                {form.formState.errors.budget && (
                  <p className="text-sm text-destructive">{form.formState.errors.budget.message}</p>
                )}
              </div>
              <div className="space-y-2">
                <Label htmlFor="timeline">Project Timeline *</Label>
                <Select onValueChange={(value) => form.setValue("timeline", value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select timeline" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1-2-weeks">1-2 weeks</SelectItem>
                    <SelectItem value="1-month">1 month</SelectItem>
                    <SelectItem value="2-3-months">2-3 months</SelectItem>
                    <SelectItem value="3-6-months">3-6 months</SelectItem>
                    <SelectItem value="6-months-plus">6+ months</SelectItem>
                    <SelectItem value="flexible">Flexible</SelectItem>
                  </SelectContent>
                </Select>
                {form.formState.errors.timeline && (
                  <p className="text-sm text-destructive">{form.formState.errors.timeline.message}</p>
                )}
              </div>
              <div className="space-y-2">
                <Label htmlFor="startDate">Preferred Start Date *</Label>
                <Input
                  id="startDate"
                  type="date"
                  {...form.register("startDate")}
                />
                {form.formState.errors.startDate && (
                  <p className="text-sm text-destructive">{form.formState.errors.startDate.message}</p>
                )}
              </div>
            </div>
          </div>

          {/* Requirements Section */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Project Requirements</h3>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="specificRequirements">Specific Requirements *</Label>
                <Textarea
                  id="specificRequirements"
                  {...form.register("specificRequirements")}
                  placeholder="List any specific technologies, deliverables, or requirements for your project..."
                  className="min-h-[100px]"
                />
                {form.formState.errors.specificRequirements && (
                  <p className="text-sm text-destructive">{form.formState.errors.specificRequirements.message}</p>
                )}
              </div>
              <div className="space-y-2">
                <Label htmlFor="additionalNotes">Additional Notes</Label>
                <Textarea
                  id="additionalNotes"
                  {...form.register("additionalNotes")}
                  placeholder="Any additional information or questions you'd like to share..."
                  className="min-h-[80px]"
                />
              </div>
            </div>
          </div>

          <Button 
            type="submit" 
            className="w-full" 
            size="lg"
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Submitting Request...
              </>
            ) : (
              <>
                <Send className="mr-2 h-4 w-4" />
                Submit Contract Request
              </>
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
};