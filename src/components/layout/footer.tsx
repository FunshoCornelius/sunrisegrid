import React from "react";
import { Variants } from "framer-motion";
import { Facebook, Instagram } from "lucide-react";
import { MotionA, MotionDiv, MotionFooter } from "../motion/motion";

interface FooterLink {
  label: string;
  href: string;
}

interface FooterSection {
  title?: string;
  links: FooterLink[];
}

interface ContactInfo {
  address: string;
  phone: string;
  email: string;
}

const year = new Date().getFullYear();

const informationLinks: FooterLink[] = [
  { label: "Home", href: "#" },
  { label: "About", href: "#about" },
  { label: "Features", href: "#features" },
  { label: "Products", href: "#products" },
  { label: "Refer A Friend", href: "#refer-a-friend" },
  { label: "Contact", href: "#contact" },
];

const contactInfo: ContactInfo = {
  address: "32A, Muri Folami Street, Ogudu, Lagos",
  phone: "+234 812 345 6789",
  email: "info@sunrisegrid.gmail.com",
};

const legalLinks: FooterLink[] = [
  { label: "Terms and Conditions", href: "#terms" },
  { label: "Data protection", href: "#privacy" },
  { label: "imprint", href: "#imprint" },
];

const containerVariants: Variants = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut",
      staggerChildren: 0.1,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4 },
  },
};

const SolarFooter: React.FC = () => {
  return (
    <MotionFooter
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={containerVariants}
      className="w-full backdrop-blur-xl bg-primary/20 dark:bg-primary/10 rounded-t-3xl shadow-2xl border border-white/30 dark:border-white/10 p-12"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* About Section */}
          <MotionDiv variants={itemVariants} className="space-y-6">
            <h2 className="text-2xl font-bold text-foreground">
              Solar energy, tailored
              <br />
              for your home.
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Delivering cost-efficient, high-trust solar energy solutions
              engineered for scale. We fuse accessible pricing with dependable,
              full-cycle service delivery to optimize uptime for residential and
              commercial power infrastructure across Nigeria.
            </p>
          </MotionDiv>

          {/* Information Section */}
          <MotionDiv variants={itemVariants} className="space-y-4">
            <h3 className="text-xl font-bold text-foreground mb-6">
              Information
            </h3>
            <nav className="flex flex-col space-y-3">
              {informationLinks.map((link, index) => (
                <a
                  key={index}
                  href={link.href}
                  className="text-muted-foreground hover:text-foreground transition-colors duration-200"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </MotionDiv>

          {/* Contact Section */}
          <MotionDiv variants={itemVariants} className="space-y-4">
            <h3 className="text-xl font-bold text-foreground mb-6">Contact</h3>
            <div className="space-y-3 text-muted-foreground font-semibold">
              <p>{contactInfo.address}</p>
              <p>{contactInfo.phone}</p>
              <a
                href={`mailto:${contactInfo.email}`}
                className="block hover:text-foreground transition-colors duration-200"
              >
                {contactInfo.email}
              </a>
            </div>
          </MotionDiv>
        </div>

        {/* Bottom Bar */}
        <MotionDiv
          variants={itemVariants}
          className="pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4"
        >
          <p className="text-muted-foreground font-medium">
            &copy; {year} Sunrisegrid
          </p>
          <div className="flex gap-6">
            <MotionA
              href="https://www.instagram.com/sunrisegrid/"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className="text-muted-foreground hover:text-foreground transition-colors duration-200"
            >
              <Instagram size={24} />
            </MotionA>
          </div>
        </MotionDiv>
      </div>
    </MotionFooter>
  );
};

export default SolarFooter;
