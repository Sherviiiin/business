import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const Modal = ({ onClose, children }) => {
  const [isVisible, setIsVisible] = useState(true);

  const handleClose = () => {
    setIsVisible(false); // اول انیمیشن خروج اجرا شه
  };

  // وقتی انیمیشن خروج تموم شد، onClose رو صدا بزن
  const handleAnimationComplete = () => {
    if (!isVisible) {
      onClose(); 
    }
  };

  const handleBackdropClick = (e) => {
    if (e.target.classList.contains("modal-backdrop")) {
      handleClose();
    }
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          className="fixed inset-0 flex justify-center items-center z-50 backdrop-blur-md bg-[#E30E0E]/60 modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={handleBackdropClick}
        >
          <motion.div
            className="p-6 rounded-lg relative w-[90%] max-w-md "
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            onAnimationComplete={handleAnimationComplete}
          >
            <button
              className="absolute top-2 right-3 text-gray-600 text-xl"
              onClick={handleClose}
            >
              ×
            </button>
            {children}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Modal;
