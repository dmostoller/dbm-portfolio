import { useRef, useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import emailjs from "@emailjs/browser";
import { useFormik } from "formik";
import * as yup from "yup";

interface EmailModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const Email = ({ isOpen, onClose }: EmailModalProps) => {
  const form = useRef<HTMLFormElement>(null);
  const [loading, setLoading] = useState(false);
  const modalRef = useRef<HTMLDivElement>(null);
  const [showSuccess, setShowSuccess] = useState(false);

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [onClose]);

  const handleClickOutside = (e: React.MouseEvent) => {
    if (modalRef.current === e.target) onClose();
  };

  const formSchema = yup.object().shape({
    from_name: yup.string().required("ERR: Name required"),
    reply_to: yup.string().email().required("ERR: Valid email required"),
    message: yup.string().required("ERR: Message required"),
  });

  const formik = useFormik({
    enableReinitialize: true,
    initialValues: {
      from_name: "",
      reply_to: "",
      message: "",
    },
    validationSchema: formSchema,
    onSubmit: () => {
      if (!form.current) return;
      setLoading(true);
      emailjs
        .sendForm("service_jz3d31c", "template_sau8r19", form.current, {
          publicKey: "2CBV5usGCJRMr4WbB",
        })
        .then(
          () => {
            setShowSuccess(true);
            setTimeout(() => {
              setShowSuccess(false);
              onClose();
              formik.resetForm();
            }, 2000);
            setLoading(false);
          },
          (error) => {
            setLoading(false);
            console.error(error);
          },
        );
    },
  });

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="w-full max-w-xl mx-auto mt-12">
          <motion.div
            ref={modalRef}
            onClick={handleClickOutside}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="glass border border-[var(--terminal-color)]/30 p-6 max-w-xl w-full mx-4 shadow-glow"
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
            >
              <AnimatePresence mode="wait">
                {showSuccess ? (
                  <motion.div
                    key="success"
                    className="text-center py-12 font-dos"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                  >
                    <div className="text-[var(--theme-highlight)] text-glow text-xl mb-2">
                      Message sent successfully!
                    </div>
                    <div className="text-[var(--terminal-color)]/60">
                      Closing in a moment...
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    <div className="flex justify-between items-center mb-6">
                      <h2 className="font-display text-lg text-glow">
                        C:\{">"} CONTACT FORM
                      </h2>
                      <motion.button
                        onClick={onClose}
                        className="font-dos hover-glow transition-all duration-200 px-2 py-1"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        [X] CLOSE
                      </motion.button>
                    </div>
                    <form
                      ref={form}
                      onSubmit={formik.handleSubmit}
                      className="w-full font-dos space-y-4"
                      style={{ color: "var(--terminal-color)" }}
                    >
                      <div className="space-y-1">
                        <label className="block text-sm text-[var(--terminal-color)]/70">NAME:</label>
                        <input
                          type="text"
                          name="from_name"
                          placeholder="_"
                          value={formik.values.from_name}
                          onChange={formik.handleChange}
                          className="w-full bg-[var(--theme-bg)] border border-[var(--terminal-color)]/30 p-3 focus:outline-none focus:border-[var(--terminal-color)] focus:shadow-glow-sm font-dos transition-all duration-200 text-[var(--terminal-color)] placeholder:text-[var(--terminal-color)]/40"
                        />
                        {formik.errors.from_name && (
                          <motion.p
                            className="font-dos text-sm"
                            style={{ color: "#ff4444" }}
                            initial={{ opacity: 0, y: -5 }}
                            animate={{ opacity: 1, y: 0 }}
                          >
                            {formik.errors.from_name}
                          </motion.p>
                        )}
                      </div>

                      <div className="space-y-1">
                        <label className="block text-sm text-[var(--terminal-color)]/70">EMAIL:</label>
                        <input
                          type="email"
                          name="reply_to"
                          placeholder="_"
                          value={formik.values.reply_to}
                          onChange={formik.handleChange}
                          className="w-full bg-[var(--theme-bg)] border border-[var(--terminal-color)]/30 p-3 focus:outline-none focus:border-[var(--terminal-color)] focus:shadow-glow-sm font-dos transition-all duration-200 text-[var(--terminal-color)] placeholder:text-[var(--terminal-color)]/40"
                        />
                        {formik.errors.reply_to && (
                          <motion.p
                            className="font-dos text-sm"
                            style={{ color: "#ff4444" }}
                            initial={{ opacity: 0, y: -5 }}
                            animate={{ opacity: 1, y: 0 }}
                          >
                            {formik.errors.reply_to}
                          </motion.p>
                        )}
                      </div>

                      <div className="space-y-1">
                        <label className="block text-sm text-[var(--terminal-color)]/70">MESSAGE:</label>
                        <textarea
                          name="message"
                          placeholder="_"
                          value={formik.values.message}
                          onChange={formik.handleChange}
                          rows={4}
                          className="w-full bg-[var(--theme-bg)] border border-[var(--terminal-color)]/30 p-3 focus:outline-none focus:border-[var(--terminal-color)] focus:shadow-glow-sm font-dos resize-none transition-all duration-200 text-[var(--terminal-color)] placeholder:text-[var(--terminal-color)]/40"
                        />
                        {formik.errors.message && (
                          <motion.p
                            className="font-dos text-sm"
                            style={{ color: "#ff4444" }}
                            initial={{ opacity: 0, y: -5 }}
                            animate={{ opacity: 1, y: 0 }}
                          >
                            {formik.errors.message}
                          </motion.p>
                        )}
                      </div>

                      <motion.button
                        type="submit"
                        disabled={loading}
                        className={`w-full border border-[var(--terminal-color)]/50 p-3 font-dos
                          hover:bg-[var(--terminal-color)] hover:text-[var(--theme-bg)] hover:border-[var(--terminal-color)] transition-all duration-200
                          ${loading ? "animate-pulse" : ""}`}
                        whileHover={{ scale: 1.01 }}
                        whileTap={{ scale: 0.99 }}
                      >
                        {loading ? "SENDING..." : "SEND MESSAGE"}
                      </motion.button>
                    </form>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default Email;
