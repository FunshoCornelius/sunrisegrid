"use client";

import React, { useState } from "react";
import { Variants } from "framer-motion";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  CheckCircle,
  AlertCircle,
} from "lucide-react";
import { MotionA, MotionButton, MotionDiv } from "@/components/motion/motion";

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface FormData {
  name: string;
  email: string;
  phone: string;
  propertyType: string;
  message: string;
}

interface FormErrors {
  [key: string]: string;
}

const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2,
    },
  },
};

const contactInfo = [
  {
    icon: MapPin,
    title: "Visit Us",
    content: "32A, Muri Folami Street, Ogudu, Lagos",
    link: "https://maps.google.com/?q=32A+Muri+Folami+Street+Ogudu+Lagos",
  },
  {
    icon: Phone,
    title: "Call Us",
    content: "+234 812 345 6789",
    link: "tel:+2348123456789",
  },
  {
    icon: Mail,
    title: "Email Us",
    content: "info@sunrisegrid.gmail.com",
    link: "mailto:info@sunrisegrid.gmail.com",
  },
];

type SubmitStatus = "idle" | "loading" | "success" | "error";

const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    phone: "",
    propertyType: "residential",
    message: "",
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [submitStatus, setSubmitStatus] = useState<SubmitStatus>("idle");

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email";
    }

    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required";
    } else if (!/^[\d\s+()-]+$/.test(formData.phone)) {
      newErrors.phone = "Please enter a valid phone number";
    }

    if (!formData.message.trim()) {
      newErrors.message = "Message is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setSubmitStatus("loading");

    // Simulate API call - Replace with your actual API endpoint
    try {
      // Example: await fetch('/api/contact', { method: 'POST', body: JSON.stringify(formData) })

      await new Promise((resolve) => setTimeout(resolve, 1500));

      setSubmitStatus("success");
      setFormData({
        name: "",
        email: "",
        phone: "",
        propertyType: "residential",
        message: "",
      });

      setTimeout(() => setSubmitStatus("idle"), 5000);
    } catch (error) {
      setSubmitStatus("error");
      setTimeout(() => setSubmitStatus("idle"), 5000);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    // Clear error when user starts typing
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  return (
    <section id="contact" className="py-20 px-4 bg-background">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <MotionDiv
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeInUp}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Let's <span className="text-secondary">Power</span> Your{" "}
            <span className="text-primary">Future</span>
          </h2>
          <div className="w-20 h-1 bg-primary mx-auto mb-8"></div>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Ready to make the switch to clean, reliable solar energy? Get in
            touch with us today for a free consultation.
          </p>
        </MotionDiv>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Info Cards */}
          <MotionDiv
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={staggerContainer}
            className="space-y-6"
          >
            <div className="space-y-6">
              {contactInfo.map((info, index) => (
                <MotionA
                  key={index}
                  href={info.link}
                  target={info.icon === MapPin ? "_blank" : undefined}
                  rel={info.icon === MapPin ? "noopener noreferrer" : undefined}
                  variants={fadeInUp}
                  whileHover={{ scale: 1.02 }}
                  className="block backdrop-blur-xl bg-card/50 dark:bg-card/30 rounded-2xl p-6 border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-lg"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center shrink-0">
                      <info.icon className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-foreground mb-2">
                        {info.title}
                      </h3>
                      <p className="text-muted-foreground text-sm">
                        {info.content}
                      </p>
                    </div>
                  </div>
                </MotionA>
              ))}
            </div>

            {/* Why Choose Us */}
            <MotionDiv
              variants={fadeInUp}
              className="backdrop-blur-xl bg-secondary/20 dark:bg-secondary/10 rounded-2xl p-8 border border-secondary/30 mt-8"
            >
              <h3 className="text-2xl font-bold text-foreground mb-6">
                Why Choose SunriseGrid?
              </h3>
              <ul className="space-y-4 text-muted-foreground text-sm">
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <span>Free consultation and site assessment</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <span>Manufacturer-independent solutions</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <span>Turnkey installation and maintenance</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <span>24/7 support and monitoring</span>
                </li>
              </ul>
            </MotionDiv>
          </MotionDiv>

          {/* Contact Form */}
          <MotionDiv
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeInUp}
          >
            <div className="backdrop-blur-xl bg-card/50 dark:bg-card/30 rounded-2xl p-8 border border-border">
              <h3 className="text-2xl font-bold text-foreground mb-6">
                Request a Free Quote
              </h3>

              {/* Success Message */}
              {submitStatus === "success" && (
                <MotionDiv
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mb-6 p-4 bg-primary/20 border border-primary/40 rounded-lg flex items-start gap-3"
                >
                  <CheckCircle className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <p className="text-sm text-foreground">
                    Thank you! We'll get back to you within 24 hours.
                  </p>
                </MotionDiv>
              )}

              {/* Error Message */}
              {submitStatus === "error" && (
                <MotionDiv
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mb-6 p-4 bg-destructive/20 border border-destructive/40 rounded-lg flex items-start gap-3"
                >
                  <AlertCircle className="w-5 h-5 text-destructive shrink-0 mt-0.5" />
                  <p className="text-sm text-foreground">
                    Something went wrong. Please try again or contact us
                    directly.
                  </p>
                </MotionDiv>
              )}

              <div className="space-y-5">
                {/* Name Field */}
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-semibold text-foreground mb-2"
                  >
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 bg-input/30 border ${errors.name ? "border-destructive" : "border-border"} rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 text-foreground transition-colors`}
                    placeholder="John Doe"
                  />
                  {errors.name && (
                    <p className="mt-1 text-sm text-destructive">
                      {errors.name}
                    </p>
                  )}
                </div>

                {/* Email Field */}
                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-semibold text-foreground mb-2"
                  >
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 bg-input/30 border ${errors.email ? "border-destructive" : "border-border"} rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 text-foreground transition-colors`}
                    placeholder="john@example.com"
                  />
                  {errors.email && (
                    <p className="mt-1 text-sm text-destructive">
                      {errors.email}
                    </p>
                  )}
                </div>

                {/* Phone Field */}
                <div>
                  <label
                    htmlFor="phone"
                    className="block text-sm font-semibold text-foreground mb-2"
                  >
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 bg-input/30 border ${errors.phone ? "border-destructive" : "border-border"} rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 text-foreground transition-colors`}
                    placeholder="+234 812 345 6789"
                  />
                  {errors.phone && (
                    <p className="mt-1 text-sm text-destructive">
                      {errors.phone}
                    </p>
                  )}
                </div>

                {/* Property Type Field */}
                <div>
                  <label
                    htmlFor="propertyType"
                    className="block text-sm font-semibold text-foreground mb-2"
                  >
                    Property Type *
                  </label>
                  {/* <select
                    id="propertyType"
                    name="propertyType"
                    value={formData.propertyType}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 text-foreground transition-colors"
                  >
                    <option value="residential">Residential</option>
                    <option value="commercial">Commercial</option>
                    <option value="industrial">Industrial</option>
                  </select> */}

                  <Select>
                    <SelectTrigger className="w-[180px]">
                      <SelectValue placeholder="Property Type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="residential">Residential</SelectItem>
                      <SelectItem value="commercial">Commercial</SelectItem>
                      <SelectItem value="industrial">Industrial</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Message Field */}
                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-semibold text-foreground mb-2"
                  >
                    Tell Us About Your Project *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={4}
                    className={`w-full px-4 py-3 bg-input/30 border ${errors.message ? "border-destructive" : "border-border"} rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 text-foreground transition-colors resize-none`}
                    placeholder="Tell us about your energy needs, property size, or any specific requirements..."
                  />
                  {errors.message && (
                    <p className="mt-1 text-sm text-destructive">
                      {errors.message}
                    </p>
                  )}
                </div>

                {/* Submit Button */}
                <MotionButton
                  type="button"
                  onClick={handleSubmit}
                  disabled={submitStatus === "loading"}
                  whileHover={{ scale: submitStatus === "loading" ? 1 : 1.02 }}
                  whileTap={{ scale: submitStatus === "loading" ? 1 : 0.98 }}
                  className={`w-full py-4 px-6 rounded-full font-semibold text-primary-foreground transition-all duration-300 flex items-center justify-center gap-2 ${
                    submitStatus === "loading"
                      ? "bg-primary/60 cursor-not-allowed"
                      : "bg-primary hover:bg-primaryDark shadow-lg hover:shadow-xl"
                  }`}
                >
                  {submitStatus === "loading" ? (
                    <>
                      <div className="w-5 h-5 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin"></div>
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="w-5 h-5" />
                      Get Free Quote
                    </>
                  )}
                </MotionButton>
              </div>

              <p className="mt-4 text-sm text-muted-foreground text-center">
                We typically respond within 24 hours
              </p>
            </div>
          </MotionDiv>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
