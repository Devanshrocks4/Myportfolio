/* eslint-disable react-refresh/only-export-components */
import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import emailjs from '@emailjs/browser';
import { styles } from '../styles';
import { EarthCanvas } from './canvas';
import { SectionWrapper } from '../hoc';
import { slideIn } from '../utils/motion';
import { toast } from 'react-hot-toast';
import { Mail, User, MessageSquare, Send } from 'lucide-react';

// ── EmailJS config (update these in your EmailJS dashboard) ──────────────────
const EJS_SERVICE  = 'service_hsrgwnm';
const EJS_TEMPLATE = 'template_c14yh8h';
const EJS_KEY      = 'AYeMdixZPVL40bPYb';
const MY_EMAIL     = 'devanshgupta52003@gmail.com';

// ── Simple field validation ───────────────────────────────────────────────────
const validateForm = ({ name, email, message }) => {
  if (!name.trim())    return "Please enter your name.";
  if (!email.trim())   return "Please enter your email.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return "Please enter a valid email address.";
  if (!message.trim()) return "Please enter a message.";
  if (message.trim().length < 10) return "Message is too short (min 10 characters).";
  return null;
};

const Contact = () => {
  const formRef = useRef();
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    setIsDark(mq.matches);
    mq.addEventListener('change', e => setIsDark(e.matches));
    return () => mq.removeEventListener('change', () => {});
  }, []);

  const toastStyle = {
    background: isDark ? '#1d1836' : '#fff',
    color:      isDark ? '#fff'    : '#000',
    border:     isDark ? '1px solid #333' : '1px solid #e5e7eb',
  };

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();

    const error = validateForm(form);
    if (error) {
      toast.error(error, { style: toastStyle });
      return;
    }

    setLoading(true);

    try {
      await emailjs.send(
        EJS_SERVICE,
        EJS_TEMPLATE,
        {
          from_name:  form.name.trim(),
          to_name:    'Devansh Gupta',
          from_email: form.email.trim(),
          to_email:   MY_EMAIL,
          message:    form.message.trim(),
          reply_to:   form.email.trim(),
        },
        EJS_KEY
      );

      setSent(true);
      setForm({ name: '', email: '', message: '' });
      toast.success('Message sent! I\'ll get back to you soon 🚀', {
        style: toastStyle,
        duration: 5000,
      });
      setTimeout(() => setSent(false), 6000);

    } catch (err) {
      console.error('EmailJS error:', err);
      toast.error(
        `Failed to send. Email me directly: ${MY_EMAIL}`,
        { style: toastStyle, duration: 7000 }
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full">
      {/* Heading */}
      <motion.div
        variants={slideIn('down', 'tween', 0.1, 1)}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
        className="text-center mb-10"
      >
        <p className={`${styles.sectionSubText} text-gray-600 dark:text-gray-400`}>
          Get in Touch
        </p>
        <h3 className={`${styles.sectionHeadText} text-gray-900 dark:text-white`}>
          Contact
        </h3>
        <a
          href={`mailto:${MY_EMAIL}`}
          className="inline-flex items-center gap-1.5 text-sm text-blue-500 hover:text-blue-700 dark:hover:text-blue-300 mt-2 transition-colors"
        >
          <Mail className="w-4 h-4" />
          {MY_EMAIL}
        </a>
      </motion.div>

      {/* Main box */}
      <div className="xl:mt-12 flex xl:flex-row flex-col-reverse gap-10 overflow-hidden bg-[#f9fafb] dark:bg-[#0d0d1b] p-6 sm:p-8 rounded-2xl shadow-inner">

        {/* Form */}
        <motion.div
          variants={slideIn('left', 'tween', 0.2, 1)}
          className="flex-[0.75] bg-white dark:bg-[#1d1836] p-6 sm:p-8 rounded-2xl shadow-md transition-colors duration-300"
        >
          <form ref={formRef} onSubmit={handleSubmit} className="flex flex-col gap-5" noValidate>

            {/* Name */}
            <label className="flex flex-col gap-1.5">
              <span className="flex items-center gap-2 text-gray-800 dark:text-white text-sm font-semibold">
                <User className="w-4 h-4 text-blue-500" /> Your Name
              </span>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="What's your name?"
                maxLength={80}
                className="bg-gray-50 dark:bg-[#2A2A3B] py-3.5 px-4 placeholder:text-gray-400 text-gray-900 dark:text-white rounded-xl border border-gray-200 dark:border-[#333] focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm transition"
              />
            </label>

            {/* Email */}
            <label className="flex flex-col gap-1.5">
              <span className="flex items-center gap-2 text-gray-800 dark:text-white text-sm font-semibold">
                <Mail className="w-4 h-4 text-blue-500" /> Your Email
              </span>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="your@email.com"
                className="bg-gray-50 dark:bg-[#2A2A3B] py-3.5 px-4 placeholder:text-gray-400 text-gray-900 dark:text-white rounded-xl border border-gray-200 dark:border-[#333] focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm transition"
              />
            </label>

            {/* Message */}
            <label className="flex flex-col gap-1.5">
              <span className="flex items-center gap-2 text-gray-800 dark:text-white text-sm font-semibold">
                <MessageSquare className="w-4 h-4 text-blue-500" /> Your Message
              </span>
              <textarea
                rows={6}
                name="message"
                value={form.message}
                onChange={handleChange}
                placeholder="What would you like to discuss?"
                maxLength={2000}
                className="bg-gray-50 dark:bg-[#2A2A3B] py-3.5 px-4 placeholder:text-gray-400 text-gray-900 dark:text-white rounded-xl border border-gray-200 dark:border-[#333] focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm resize-none transition"
              />
              <span className="text-right text-xs text-gray-400">{form.message.length}/2000</span>
            </label>

            <button
              type="submit"
              disabled={loading}
              className={`flex items-center justify-center gap-2 py-3.5 px-8 w-full sm:w-auto rounded-xl font-semibold text-sm shadow-md transition-all duration-300 ${
                sent
                  ? "bg-green-600 text-white shadow-green-500/30 cursor-default"
                  : loading
                  ? "bg-blue-400 text-white cursor-not-allowed opacity-70"
                  : "bg-blue-600 hover:bg-blue-700 text-white shadow-blue-500/30 hover:shadow-blue-500/50 active:scale-95"
              }`}
            >
              <Send className={`w-4 h-4 ${loading ? "animate-pulse" : ""}`} />
              {sent ? "Message Sent! ✓" : loading ? "Sending…" : "Send Message"}
            </button>
          </form>
        </motion.div>

        {/* Earth */}
        <motion.div
          variants={slideIn('right', 'tween', 0.2, 1)}
          className="xl:flex-1 xl:h-auto md:h-[500px] h-[300px]"
        >
          <div className={`h-full w-full rounded-2xl overflow-hidden shadow-md ${isDark ? '' : 'bg-gradient-to-br from-[#e5e7eb] to-[#f3f4f6]'}`}>
            <EarthCanvas />
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default SectionWrapper(Contact, 'contact');
