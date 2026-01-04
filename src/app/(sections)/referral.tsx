import { Edit3, Mail, Gift } from "lucide-react";
import { Variants } from "framer-motion";
import { Button } from "@/components/ui/button";

import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { MotionDiv } from "@/components/motion/motion";

const steps = [
  {
    icon: <Edit3 className="w-6 h-6" />,
    title: "Enter contact details",
    description:
      "Enter your contact details and those of the person you would like to recommend. Make sure all information is correct and complete",
  },
  {
    icon: <Mail className="w-6 h-6" />,
    title: "Consent & Confirmation",
    description:
      "Confirm the person's consent to the sharing of their contact details and accept the privacy policy. Confirmation will be sent via email",
  },
  {
    icon: <Gift className="w-6 h-6" />,
    title: "Receive 10% Discount",
    description:
      "After receiving your recommendation, we will begin processing it immediately and prepare a quote. If your application is successful, we will give you a 10% discount",
  },
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
    },
  },
};

export default function Referral() {
  return (
    <section id="referral" className="w-full mycontainer py-16 md:py-24">
      <MotionDiv
        className="space-y-12"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, amount: 0.2 }}
      >
        {/* Header Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          <MotionDiv variants={itemVariants}>
            <p className="text-primary text-sm font-bold uppercase tracking-wider mb-4">
              REFER A FRIEND
            </p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight">
              Refer a Friend – Get your reward in 3 easy steps 💪
            </h2>
          </MotionDiv>

          <MotionDiv variants={itemVariants} className="lg:pt-8">
            <p className="text-foreground/60 text-base leading-relaxed">
              As soon as your referral successfully places an order, you&apos;ll
              receive a thank-you bonus of 10% discount. And the best part: For
              every further successful referral, you&apos;ll receive another 10%
              discount! Join now and benefit together from sustainable solar
              energy.
            </p>
          </MotionDiv>
        </div>

        {/* Steps Cards */}
        <MotionDiv
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
          variants={containerVariants}
        >
          {steps.map((step, index) => (
            <MotionDiv
              key={index}
              className="relative group"
              variants={itemVariants}
              whileHover={{ y: -8 }}
              transition={{ duration: 0.3 }}
            >
              {/* Glassmorphism Card */}
              <div className="relative backdrop-blur-xl bg-background/40 border border-border rounded-2xl p-8 h-full shadow-lg hover:shadow-xl transition-shadow">
                {/* Icon */}
                <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center mb-6 text-primary-foreground">
                  {step.icon}
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold mb-3 text-foreground">
                  {step.title}
                </h3>
                <p className="text-foreground/60 text-sm leading-relaxed">
                  {step.description}
                </p>

                {/* Subtle gradient background */}
                <div className="absolute inset-0 rounded-2xl bg-linear-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity -z-10" />
              </div>
            </MotionDiv>
          ))}
        </MotionDiv>

        {/* CTA Button */}
        <MotionDiv className="flex justify-center pt-8" variants={itemVariants}>
          <Dialog>
            <DialogTrigger asChild>
              <Button variant="default" className="rounded-full cursor-pointer">
                Refer a friend
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
              <DialogHeader>
                <DialogTitle>Refer a Friend</DialogTitle>
                <DialogDescription>
                  Enter your details and your friend's contact information.
                  We&apos;ll reach out to them and you&apos;ll get your reward!
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid gap-3">
                  <Label htmlFor="your-name">Your Name</Label>
                  <Input
                    id="your-name"
                    name="yourName"
                    placeholder="John Doe"
                  />
                </div>
                <div className="grid gap-3">
                  <Label htmlFor="your-email">Your Email</Label>
                  <Input
                    id="your-email"
                    name="yourEmail"
                    type="email"
                    placeholder="john@example.com"
                  />
                </div>
                <div className="grid gap-3">
                  <Label htmlFor="friend-name">Friend&apos;s Name</Label>
                  <Input
                    id="friend-name"
                    name="friendName"
                    placeholder="Jane Smith"
                  />
                </div>
                <div className="grid gap-3">
                  <Label htmlFor="friend-email">Friend&apos;s Email</Label>
                  <Input
                    id="friend-email"
                    name="friendEmail"
                    type="email"
                    placeholder="jane@example.com"
                  />
                </div>
              </div>
              <DialogFooter>
                <DialogClose asChild>
                  <Button variant="outline">Cancel</Button>
                </DialogClose>
                <Button type="submit">Send Referral</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </MotionDiv>
      </MotionDiv>
    </section>
  );
}
