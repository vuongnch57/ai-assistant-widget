import { motion } from "framer-motion";
import { FiMessageCircle } from "react-icons/fi";

interface Props {
  onClick: () => void;
}

export const FloatingButton: React.FC<Props> = ({ onClick }) => (
  <motion.button
    whileHover={{ scale: 1.1 }}
    onClick={onClick}
    className="bg-linear-to-r from-cyan-400 via-blue-500 to-purple-600 hover:from-cyan-300 hover:via-blue-400 hover:to-purple-500 text-white p-4 rounded-full shadow-widget hover:shadow-glow transition-all duration-300 relative overflow-hidden group mt-4 float-right"
  >
    <div className="absolute inset-0 bg-linear-to-r from-cyan-300/40 to-blue-400/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
    <div className="absolute inset-0 bg-linear-to-br from-cyan-400/30 to-purple-500/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
    <FiMessageCircle size={22} className="relative z-10 drop-shadow-lg" />
  </motion.button>
);
