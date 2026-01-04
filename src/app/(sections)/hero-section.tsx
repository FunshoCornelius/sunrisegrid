import { DatabaseZap, SolarPanel } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Icon } from "@iconify/react";

import { TextEffect } from "@/components/ui/text-effect";
import { AnimatedGroup } from "@/components/ui/animated-group";
import Link from "next/link";

const transitionVariants = {
  item: {
    hidden: {
      opacity: 0,
      filter: "blur(12px)",
      y: 12,
    },
    visible: {
      opacity: 1,
      filter: "blur(0px)",
      y: 0,
      transition: {
        type: "spring" as const,
        bounce: 0.3,
        duration: 1.5,
      },
    },
  },
};

export default function HeroSection() {
  return (
    <main className="overflow-hidden">
      <section className="pb-16 md:pb-32 relative mycontainer">
        <div className="relative pt-24 md:pt-36">
          <div className="max-w-7xl mx-auto text-center px-4 sm:px-6">
            <div className="">
              <AnimatedGroup variants={transitionVariants} className="w-full">
                <p className="flex items-center gap-2 mx-auto text-xs bg-secondary rounded-full px-4 py-2 w-fit text-primaryDarker font-semibold uppercase tracking-widest mb-4">
                  <SolarPanel size={16} className="animate-pulse" />
                  <span className="animate-pulse">
                    SOLAR SYSTEM WITH STORAGE
                  </span>
                  <DatabaseZap size={16} className="animate-pulse" />
                </p>
              </AnimatedGroup>
              <AnimatedGroup variants={transitionVariants}>
                <div className="rounded-3xl relative overflow-hidden">
                  <div className="relative z-10">
                    <TextEffect
                      preset="fade-in-blur"
                      speedSegment={0.3}
                      as="h1"
                      className="mx-auto max-w-5xl font-semibold w-full text-balance text-4xl md:text-6xl xl:text-[5rem] text-white"
                    >
                      Your Smarter Alternative for Clean, Sustainable Energy
                    </TextEffect>
                    <TextEffect
                      per="line"
                      preset="fade-in-blur"
                      speedSegment={0.3}
                      delay={0.5}
                      as="p"
                      className="mx-auto mt-8 max-w-2xl text-balance text-lg text-white/70"
                    >
                      Delivering cost-efficient, high-trust solar energy
                      solutions engineered for scale. We fuse accessible pricing
                      with dependable, full-cycle service delivery to optimize
                      uptime for residential and commercial power infrastructure
                      across Nigeria.
                    </TextEffect>

                    <AnimatedGroup
                      variants={{
                        container: {
                          visible: {
                            transition: {
                              staggerChildren: 0.05,
                              delayChildren: 0.75,
                            },
                          },
                        },
                        ...transitionVariants,
                      }}
                      className="mt-12 flex flex-col items-center justify-center gap-2 md:flex-row"
                    >
                      <div
                        key={1}
                        className="rounded-[calc(var(--radius-xl)+0.125rem)] space-x-4 p-0.5"
                      >
                        <Link href="#contact">
                          <Button
                            size="lg"
                            className="bg-secondary border-2 border-secondary cursor-pointer text-primaryDarker hover:bg-primary hover:border-primary hover:text-secondaryLighter transition rounded-full px-8"
                          >
                            Get Started
                          </Button>
                        </Link>
                        <Link href="#referral">
                          <Button
                            size="lg"
                            variant="outline"
                            className="border-2 border-secondary bg-transparent text-secondaryLighter hover:text-primaryDarker hover:bg-secondary rounded-full px-8"
                          >
                            Refer a Friend
                          </Button>
                        </Link>
                      </div>
                    </AnimatedGroup>
                  </div>
                </div>
              </AnimatedGroup>
            </div>
          </div>

          <AnimatedGroup
            variants={{
              container: {
                visible: {
                  transition: {
                    staggerChildren: 0.05,
                    delayChildren: 0.75,
                  },
                },
              },
              ...transitionVariants,
            }}
          >
            <div className="relative flex flex-col md:flex-row gap-10 mt-8 overflow-hidden px-2 sm:mt-12 md:mt-20">
              <div className="relative mx-auto w-fit h-[60vh] overflow-hidden rounded-2xl border border-white/20 p-4 shadow-lg bg-white/10 backdrop-blur-sm">
                <video
                  src="/videos/gelb-solar-header.mp4"
                  className="h-full hover:scale-105 transition-transform duration-500"
                  autoPlay
                  loop
                  muted
                ></video>
              </div>
              <div className="bg-secondary rounded-3xl flex-1 p-8 md:p-12">
                <h2 className="text-2xl md:text-3xl font-semibold mb-3 text-[#222]">
                  Free direct inquiry
                </h2>
                <p className="text-[#222] mb-8">
                  What shape is the roof of your house?
                </p>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { icon: "clarity:house-line", label: "Gable roof" },
                    { icon: "tdesign:houses-1", label: "flat roof" },
                    { icon: "ph:warehouse", label: "pitched roof" },
                    { icon: "line-md:question", label: "Miscellaneous" },
                  ].map((option, index) => (
                    <button
                      key={index}
                      className="bg-white rounded-2xl p-6 flex flex-col items-center justify-center gap-3 hover:shadow-lg transition-shadow border-2 border-transparent hover:border-yellow-400"
                    >
                      <Icon
                        icon={option.icon}
                        width="54"
                        height="54"
                        className="text-black"
                      />
                      <span className="text-sm font-medium text-black text-center">
                        {option.label}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
              {/* <div className="absolute top-6 right-6 bg-yellow-400 rounded-full p-6 shadow-xl transform rotate-12">
                <div className="text-center -rotate-12">
                  <p className="text-xs font-semibold text-black leading-tight">
                    Free panel until
                  </p>
                  <p className="text-xs font-semibold text-black">
                    November 30, 2025
                  </p>
                </div>
              </div> */}
            </div>
          </AnimatedGroup>
        </div>
      </section>

      {/* <section className="bg-background/30 text-foreground backdrop-blur-sm pb-16 pt-16 md:pb-32">
        <div className="group relative m-auto max-w-5xl px-6">
          <div className="absolute inset-0 z-10 flex scale-95 items-center justify-center opacity-0 duration-500 group-hover:scale-100 group-hover:opacity-100">
            <Link
              href="/"
              className="block text-sm duration-150 hover:opacity-75"
            >
              <span>Meet Our Customers</span>
              <ChevronRight className="ml-1 inline-block size-3" />
            </Link>
          </div>
          <div className="group-hover:blur-xs mx-auto mt-12 grid max-w-2xl grid-cols-4 gap-x-12 gap-y-8 transition-all duration-500 group-hover:opacity-50 sm:gap-x-16 sm:gap-y-14">
            <div className="flex relative h-5">
              <Image
                className="mx-auto object-contain dark:invert"
                src={"/images/essenza.png"}
                alt="Essenza Logo"
                fill
              />
            </div>
            <div className="flex relative h-4">
              <Image
                className="mx-auto object-contain dark:invert"
                src={"/images/knowles-collins.png"}
                alt="Knowles Collins Logo"
                fill
              />
            </div>
            <div className="flex relative h-4">
              <Image
                className="mx-auto object-contain dark:invert"
                src={"/images/smellgood"}
                alt="Smell Good"
                fill
              />
            </div>
            <div className="flex relative h-5">
              <Image
                className="mx-auto object-contain dark:invert"
                src="https://html.tailus.io/blocks/customers/nike.svg"
                alt="Nike Logo"
                fill
              />
            </div>
            <div className="flex relative h-5">
              <Image
                className="mx-auto object-contain dark:invert"
                src="https://html.tailus.io/blocks/customers/lemonsqueezy.svg"
                alt="Lemon Squeezy Logo"
                fill
              />
            </div>
            <div className="flex relative h-4">
              <Image
                className="mx-auto object-contain dark:invert"
                src="https://html.tailus.io/blocks/customers/laravel.svg"
                alt="Laravel Logo"
                fill
              />
            </div>
            <div className="flex relative h-7">
              <Image
                className="mx-auto object-contain dark:invert"
                src="https://html.tailus.io/blocks/customers/lilly.svg"
                alt="Lilly Logo"
                fill
              />
            </div>
            <div className="flex relative h-6">
              <Image
                className="mx-auto object-contain dark:invert"
                src="https://html.tailus.io/blocks/customers/openai.svg"
                alt="OpenAI Logo"
                fill
              />
            </div>
          </div>
        </div>
      </section> */}
    </main>
  );
}
