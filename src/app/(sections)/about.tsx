import { Variants } from "framer-motion";
import { Sun, Zap, Shield, Lightbulb } from "lucide-react";
import { MotionA, MotionDiv } from "@/components/motion/motion";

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
      staggerChildren: 0.2,
      delayChildren: 0.3,
    },
  },
};

const values = [
  {
    icon: Sun,
    title: "Clean Energy",
    description:
      "Zero fuel, zero noise, zero pollution. Harness the power of the sun for sustainable living.",
  },
  {
    icon: Zap,
    title: "Smart Systems",
    description:
      "Intelligent energy independence with off-grid inverters and battery solutions engineered for Nigeria.",
  },
  {
    icon: Shield,
    title: "Reliable Power",
    description:
      "24/7 uninterrupted power supply. Your home stays bright, grid or no grid.",
  },
  {
    icon: Lightbulb,
    title: "Energy Freedom",
    description:
      "Say goodbye to unreliable power. Experience up to 60% lower lifetime energy costs.",
  },
];

const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-20 px-4 bg-background">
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
            Your <span className="text-primary">Smarter</span> Alternative
          </h2>
          <div className="w-20 h-1 bg-primary mx-auto mb-8"></div>
          <p className="text-base text-muted-foreground max-w-3xl mx-auto">
            Affordable solar. Trusted service. Powering homes & businesses
            across Nigeria.
          </p>
        </MotionDiv>

        {/* Main Content */}
        <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
          {/* Left Column - Story */}
          <MotionDiv
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeInUp}
            className="space-y-6"
          >
            <h3 className="text-3xl font-bold text-foreground">
              Power Beyond Limits
            </h3>
            <p className="text-muted-foreground text-sm leading-relaxed">
              At SunriseGrid, we don't just provide solar panels and inverters.
              We deliver intelligent energy independence — seamlessly designed,
              technologically advanced, and built for Africa's most discerning
              homes and businesses.
            </p>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Nigeria has one of the world's best solar resources, yet our
              per-capita solar power capacity is less than 1% of leaders like
              Australia and Chile. The gap is huge — but so is the opportunity.
            </p>
            <p className="text-muted-foreground text-sm leading-relaxed">
              We believe Nigeria can rise to meet this challenge, building
              homes, businesses, and cities powered by clean energy. The sun is
              free. Let's use it.
            </p>
            <div className="pt-4">
              <MotionA
                href="#contact"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-primary hover:bg-primaryDark text-primary-foreground font-semibold px-8 py-4 rounded-full transition-colors duration-300 shadow-lg"
              >
                Join the Movement
              </MotionA>
            </div>
          </MotionDiv>

          {/* Right Column - Mission Statement */}
          <MotionDiv
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeInUp}
            className="backdrop-blur-xl bg-primary/10 dark:bg-primary/5 rounded-3xl p-8 border border-primary/20"
          >
            <h3 className="text-2xl font-bold text-foreground mb-6">
              This is Smart Energy. This is SunriseGrid.
            </h3>
            <div className="space-y-4 text-muted-foreground">
              <p className="text-base">
                <span className="text-foreground font-semibold">
                  Solar isn't complicated.
                </span>
              </p>
              <ul className="space-y-3 text-sm">
                <li>☀️ Sunlight powers your panels.</li>
                <li>⚡ Your inverter converts it.</li>
                <li>🔋 Your batteries store it.</li>
                <li>🏠 Your home stays bright, grid or no grid.</li>
              </ul>
              <p className="text-base font-semibold text-primary pt-4">
                Energy that's reliable.
                <br />
                Energy that's smart.
                <br />
                Energy that's yours.
              </p>
            </div>
          </MotionDiv>
        </div>

        {/* Values Grid */}
        <MotionDiv
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={staggerContainer}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {values.map((value, index) => (
            <MotionDiv
              key={index}
              variants={fadeInUp}
              className="backdrop-blur-xl bg-card/50 dark:bg-card/30 rounded-2xl p-6 border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-lg"
            >
              <div className="w-14 h-14 bg-primary/20 rounded-full flex items-center justify-center mb-4">
                <value.icon className="w-7 h-7 text-primary" />
              </div>
              <h4 className="text-xl font-bold text-foreground mb-3">
                {value.title}
              </h4>
              <p className="text-muted-foreground leading-relaxed text-sm">
                {value.description}
              </p>
            </MotionDiv>
          ))}
        </MotionDiv>

        {/* Stats Section */}
        <MotionDiv
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeInUp}
          className="mt-20 backdrop-blur-xl bg-secondary/20 dark:bg-secondary/10 rounded-3xl p-12 border border-secondary/30"
        >
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <h4 className="text-4xl font-bold text-primary mb-2">60%</h4>
              <p className="text-muted-foreground">
                Lower lifetime energy costs
              </p>
            </div>
            <div>
              <h4 className="text-4xl font-bold text-primary mb-2">24/7</h4>
              <p className="text-muted-foreground">
                Uninterrupted power supply
              </p>
            </div>
            <div>
              <h4 className="text-4xl font-bold text-primary mb-2">100%</h4>
              <p className="text-muted-foreground">Clean, renewable energy</p>
            </div>
          </div>
        </MotionDiv>
      </div>
    </section>
  );
};

export default AboutSection;
