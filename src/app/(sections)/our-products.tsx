import { Check, ArrowUpRight } from "lucide-react";
import { Variants } from "framer-motion";
import { Icon } from "@iconify/react";
import { MotionDiv, MotionP } from "@/components/motion/motion";

const features = [
  "Brand new and used Solar panels",
  "Lasting and Durable Batteries",
  "Efficient and Reliable Inverters",
  "Maintanance and Installation",
];

const products = [
  {
    title: "Solar panel",
    description: "Available in different sizes",
    icon: "ph:solar-panel-fill",
    color: "from-primaryDarker to-primaryLighter",
  },
  {
    title: "Battery",
    description: "Available in different wattage",
    icon: "la:car-battery",
    color: "from-teal-900 to-teal-700",
  },
  {
    title: "Inverter",
    description: "Available in different capacity",
    icon: "la:car-battery",
    color: "from-secondaryDarker to-secondaryLighter",
  },
  {
    title: "Maintanance and Installation",
    description: "24/7 Customer Support",
    icon: "icon-park-outline:spanner",
    color: "from-orange-900 to-orange-700",
  },
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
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

export default function ApiProductsSection() {
  return (
    <section id="products" className=" w-full bg-background relative">
      {/* Bottom Fade Grid Background */}
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `
      linear-gradient(to right, hsl(var(--foreground) / 0.1) 1px, transparent 1px),
      linear-gradient(to bottom, hsl(var(--foreground) / 0.1) 1px, transparent 1px)
    `,
          backgroundSize: "20px 30px",
          WebkitMaskImage:
            "radial-gradient(ellipse 70% 60% at 50% 100%, #000 60%, transparent 100%)",
          maskImage:
            "radial-gradient(ellipse 70% 60% at 50% 100%, #000 60%, transparent 100%)",
        }}
      />
      <div className="w-full bg-background text-foreground py-20">
        <div className="mycontainer">
          <MotionDiv
            className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            {/* Left Content */}
            <div className="space-y-8 text-center lg:text-left">
              <MotionDiv variants={itemVariants}>
                <p className="text-primary text-sm font-semibold uppercase tracking-wider mb-4">
                  OUR PRODUCTS
                </p>
                <h2 className="text-2xl md:text-3xl lg:text-5xl font-semibold leading-tight">
                  Modern Clean and{" "}
                  <span className="bg-linear-to-r from-secondaryLighter to-secondaryDark bg-clip-text text-transparent">
                    Sustainable Energy
                  </span>
                </h2>
              </MotionDiv>

              <MotionP
                className="text-foreground/80 leading-relaxed"
                variants={itemVariants}
              >
                Show the right logo, autofill brand names, and onboard users
                faster with the best dataset on brands.
              </MotionP>

              <MotionDiv className="space-y-4" variants={itemVariants}>
                {features.map((feature, index) => (
                  <MotionDiv
                    key={index}
                    className="flex items-center gap-3"
                    variants={itemVariants}
                  >
                    <div className="shrink-0 w-4 h-4 rounded-full border border-primary flex items-center justify-center">
                      <Check className="w-2 h-2 text-primary" strokeWidth={3} />
                    </div>
                    <p className="text-foreground text-sm font-medium">
                      {feature}
                    </p>
                  </MotionDiv>
                ))}
              </MotionDiv>
            </div>

            {/* Right Content - Product Cards */}
            <MotionDiv
              className="grid grid-cols-1 sm:grid-cols-2 gap-4"
              variants={containerVariants}
            >
              {products.map((product, index) => (
                <MotionDiv
                  key={index}
                  className={`relative rounded-2xl p-6 bg-linear-to-br ${product.color} overflow-hidden group cursor-pointer md:h-64 h-auto flex flex-col justify-between`}
                  variants={itemVariants}
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="relative z-10 flex justify-between items-start">
                    <h3 className="text-xl font-semibold text-white">
                      {product.title}
                    </h3>
                    <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center group-hover:bg-white/30 transition-colors">
                      <ArrowUpRight className="w-5 h-5 text-white" />
                    </div>
                  </div>
                  <Icon icon={product.icon} className="text-white w-24 h-24" />
                  <p className="relative z-10 text-white/90 text-sm">
                    {product.description}
                  </p>

                  {/* Gradient overlay for depth */}
                  <div className="absolute inset-0 bg-linear-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                </MotionDiv>
              ))}
            </MotionDiv>
          </MotionDiv>
        </div>
      </div>
    </section>
  );
}
