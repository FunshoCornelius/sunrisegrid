import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { MotionDiv } from "@/components/motion/motion";
import Link from "next/link";

export default function CTABanner() {
  return (
    <div className="w-full mycontainer py-16">
      <MotionDiv
        className="relative bg-[url('/images/cta-banner.jpg')] bg-cover bg-top-left rounded-3xl overflow-hidden"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.3 }}
        transition={{ duration: 0.6 }}
      >
        {/* Secondary gradient overlay - fades from left to right, more opaque on right */}
        <div className="absolute inset-0 bg-linear-to-r from-primary/10 via-primary/80 to-primary/95 z-0" />

        <div className="relative z-10 flex justify-between items-center min-h-[400px]">
          {/* Left Empty Space - where image subject is */}
          <div className="flex-1"></div>

          {/* Right Content */}
          <MotionDiv
            className="p-8 md:p-12 lg:p-16 space-y-6 max-w-xl"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-semibold text-white leading-tight">
              Ready to Power Your Future with Solar?
            </h2>
            <p className="text-white/70 text-lg">
              Expert installation and maintenance for sustainable energy
              solutions
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4 pt-4">
              <Link href="#contact">
                <Button className="bg-secondary cursor-pointer text-[#222] hover:bg-white/90 font-semibold">
                  Get Free Quote
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
              <Link href="#products">
                <Button
                  variant="outline"
                  className="bg-white/20 backdrop-blur-sm cursor-pointer text-white font-semibold hover:bg-white/30 border-white/30"
                >
                  Our Products
                </Button>
              </Link>
            </div>
          </MotionDiv>
        </div>
      </MotionDiv>
    </div>
  );
}
