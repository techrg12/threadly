import { motion } from "framer-motion";
import type { ReactNode } from "react";

interface FadeInProps {
    children: ReactNode;
    delay?: number;
    direction?: "up" | "down" | "left" | "right" | "none";
    className?: string;
}

const FadeIn = ({
    children,
    delay = 0,
    direction = "up",
    className = ""
}: FadeInProps) => {
    const directions = {
        up: { y: 25 },
        down: { y: -25 },
        left: { x: 25 },
        right: { x: -25 },
        none: { x: 0, y: 0 }
    };

    return (
        <motion.div
            initial={{ opacity: 0, ...directions[direction] }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{ duration: 0.4, delay, ease: "easeOut" }}
            className={className}
        >
            {children}
        </motion.div>
    );
};

export default FadeIn;
