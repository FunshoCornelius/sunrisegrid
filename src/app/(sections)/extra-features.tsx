import { Check } from "lucide-react";
import { Variants } from "framer-motion";
import { MotionDiv } from "@/components/motion/motion";

export default function SolarFeatures() {
  const features = [
    {
      title: "100% all-inclusive package with installation and service",
    },
    {
      title: "24/7 support all year round",
    },
    {
      title: "Cross-manufacturer offer and secure payment",
    },
  ];

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.7,
        ease: "easeOut",
      },
    },
  };

  return (
    <MotionDiv
      className="w-full mycontainer py-16"
      id="features"
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: false, amount: 0.1 }}
    >
      {/* Features Row */}
      <div className="grid grid-cols-1 lg:place-items-center md:grid-cols-3 gap-8 mb-16">
        {features.map((feature, index) => (
          <MotionDiv
            key={index}
            className="flex items-start gap-4"
            variants={itemVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.1 }}
          >
            <div className="shrink-0 lg:w-8 w-4 lg:h-8 h-4 bg-primary rounded-full flex items-center justify-center mt-1">
              <Check
                className="lg:w-5 w-2 lg:h-5 h-2 text-white"
                strokeWidth={3}
              />
            </div>
            <p className="text-lg font-semibold leading-tight">
              {feature.title}
            </p>
          </MotionDiv>
        ))}
      </div>

      {/* Headings Row */}
      <MotionDiv
        className="grid grid-cols-1 md:grid-cols-2 gap-12 text-lg md:text-3xl font-semibold leading-tight"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
      >
        <MotionDiv variants={itemVariants}>
          <h2>
            Sustainable{" "}
            <span className="before:content-[''] z-50 before:z-0 before:blur-[2px] before:absolute before:rounded-lg relative before:bottom-0 before:w-full before:h-4 before:bg-primary/80">
              Energy
            </span>{" "}
            meets operational excellence—without the complexity.
          </h2>
        </MotionDiv>
        <MotionDiv variants={itemVariants}>
          <h2>
            Solar energy perfectly tailored to your needs – turnkey and
            manufacturer-independent. Everything from a single source.
          </h2>
        </MotionDiv>
      </MotionDiv>
    </MotionDiv>
  );
}
