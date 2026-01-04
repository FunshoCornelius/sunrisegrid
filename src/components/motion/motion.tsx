"use client";

import { HTMLMotionProps, motion } from "motion/react";

export function MotionDiv(props: HTMLMotionProps<"div">) {
  return <motion.div {...props}>{props.children}</motion.div>;
}

export function MotionP(props: HTMLMotionProps<"p">) {
  return <motion.p {...props}>{props.children}</motion.p>;
}

export function MotionFooter(props: HTMLMotionProps<"footer">) {
  return <motion.footer {...props}>{props.children}</motion.footer>;
}

export function MotionButton(props: HTMLMotionProps<"button">) {
  return <motion.button {...props}>{props.children}</motion.button>;
}

export function MotionA(props: HTMLMotionProps<"a">) {
  return <motion.a {...props}>{props.children}</motion.a>;
}
