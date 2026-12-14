import type { PageTransitionProps } from "../types/Common"
import { motion } from "framer-motion"

const PageTransition = ({
    children,
    className = ""
}: PageTransitionProps) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className={className}
        >
            {children}
        </motion.div>
    )
}

export default PageTransition