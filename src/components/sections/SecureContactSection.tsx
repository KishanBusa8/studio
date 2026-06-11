"use client";

import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import type { SocialLink } from '@/types';
import { Github, Linkedin, Layers, Download, Mail, Phone, MapPin, Send, CheckCircle, AlertCircle, Shield, Lock } from 'lucide-react';
import Link from 'next/link';
import { useState, useEffect, useRef } from 'react';
import ReCAPTCHA from 'react-google-recaptcha';
import emailjs from '@emailjs/browser';
import ScrollReveal from '@/components/ui/ScrollReveal';

const socialLinks: SocialLink[] = [
  { id: '1', name: 'GitHub', url: 'https://github.com/KishanBusa8', icon: Github },
  { id: '2', name: 'LinkedIn', url: 'https://linkedin.com/in/kishanbusa', icon: Linkedin },
  { id: '3', name: 'Stack Overflow', url: 'https://stackoverflow.com/users/10936691/kishan-busa', icon: Layers },
];

const contactInfo = [
  {
    icon: Mail,
    title: 'Email',
    value: 'kishanbusa08@gmail.com',
    link: 'mailto:kishanbusa08@gmail.com'
  },
  {
    icon: Phone,
    title: 'Phone',
    value: '+91 7990907066',
    link: 'tel:+917990907066'
  },
  {
    icon: MapPin,
    title: 'Location',
    value: 'India',
    link: '#'
  }
];

// Security configuration
const SECURITY_CONFIG = {
  MAX_SUBMISSIONS_PER_HOUR: 3,
  MAX_SUBMISSIONS_PER_DAY: 10,
  MIN_MESSAGE_LENGTH: 10,
  MAX_MESSAGE_LENGTH: 1000,
  SUSPICIOUS_KEYWORDS: ['viagra', 'casino', 'loan', 'credit', 'buy now', 'click here', 'free money'],
  ALLOWED_EMAIL_DOMAINS: ['gmail.com', 'yahoo.com', 'hotmail.com', 'outlook.com', 'icloud.com', 'protonmail.com'],
  RATE_LIMIT_WINDOW: 60 * 60 * 1000,
  DAILY_LIMIT_WINDOW: 24 * 60 * 60 * 1000,
};

interface FormSubmission {
  timestamp: number;
  ip?: string;
  userAgent?: string;
}

export default function SecureContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    honeypot: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState('');
  const [captchaToken, setCaptchaToken] = useState<string | null>(null);
  const [submissionCount, setSubmissionCount] = useState(0);
  const [lastSubmissionTime, setLastSubmissionTime] = useState(0);
  const recaptchaRef = useRef<ReCAPTCHA>(null);

  useEffect(() => {
    emailjs.init(process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || 'YOUR_PUBLIC_KEY');
    loadSubmissionHistory();
  }, []);

  const loadSubmissionHistory = () => {
    try {
      const history = localStorage.getItem('contactFormHistory');
      if (history) {
        const submissions: FormSubmission[] = JSON.parse(history);
        const now = Date.now();
        const recentSubmissions = submissions.filter(
          sub => now - sub.timestamp < SECURITY_CONFIG.DAILY_LIMIT_WINDOW
        );
        setSubmissionCount(recentSubmissions.length);
        if (recentSubmissions.length > 0) {
          setLastSubmissionTime(recentSubmissions[recentSubmissions.length - 1].timestamp);
        }
      }
    } catch (error) {
      console.error('Error loading submission history:', error);
    }
  };

  const saveSubmission = () => {
    try {
      const history = localStorage.getItem('contactFormHistory');
      const submissions: FormSubmission[] = history ? JSON.parse(history) : [];
      const now = Date.now();
      submissions.push({ timestamp: now, userAgent: navigator.userAgent });
      const recentSubmissions = submissions.filter(
        sub => now - sub.timestamp < SECURITY_CONFIG.DAILY_LIMIT_WINDOW
      );
      localStorage.setItem('contactFormHistory', JSON.stringify(recentSubmissions));
      setSubmissionCount(recentSubmissions.length);
      setLastSubmissionTime(now);
    } catch (error) {
      console.error('Error saving submission:', error);
    }
  };

  const checkRateLimit = (): { allowed: boolean; message?: string } => {
    const now = Date.now();
    if (now - lastSubmissionTime < SECURITY_CONFIG.RATE_LIMIT_WINDOW) {
      const timeLeft = Math.ceil((SECURITY_CONFIG.RATE_LIMIT_WINDOW - (now - lastSubmissionTime)) / 60000);
      return { allowed: false, message: `Too many submissions. Please wait ${timeLeft} minutes before trying again.` };
    }
    if (submissionCount >= SECURITY_CONFIG.MAX_SUBMISSIONS_PER_DAY) {
      return { allowed: false, message: 'Daily submission limit reached. Please try again tomorrow.' };
    }
    return { allowed: true };
  };

  const validateInput = (): { valid: boolean; message?: string } => {
    if (formData.honeypot) return { valid: false, message: 'Invalid submission detected.' };
    if (formData.name.length < 2 || formData.name.length > 50) return { valid: false, message: 'Name must be between 2 and 50 characters.' };
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) return { valid: false, message: 'Please enter a valid email address.' };
    if (formData.subject.length < 5 || formData.subject.length > 100) return { valid: false, message: 'Subject must be between 5 and 100 characters.' };
    if (formData.message.length < SECURITY_CONFIG.MIN_MESSAGE_LENGTH || formData.message.length > SECURITY_CONFIG.MAX_MESSAGE_LENGTH) {
      return { valid: false, message: `Message must be between ${SECURITY_CONFIG.MIN_MESSAGE_LENGTH} and ${SECURITY_CONFIG.MAX_MESSAGE_LENGTH} characters.` };
    }
    const suspiciousContent = SECURITY_CONFIG.SUSPICIOUS_KEYWORDS.some(keyword =>
      formData.message.toLowerCase().includes(keyword) || formData.subject.toLowerCase().includes(keyword)
    );
    if (suspiciousContent) return { valid: false, message: 'Message contains suspicious content.' };
    return { valid: true };
  };

  const handleCaptchaChange = (token: string | null) => { setCaptchaToken(token); };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError('');
    try {
      const rateLimitCheck = checkRateLimit();
      if (!rateLimitCheck.allowed) throw new Error(rateLimitCheck.message);
      const validationCheck = validateInput();
      if (!validationCheck.valid) throw new Error(validationCheck.message);
      if (!captchaToken) throw new Error('Please complete the reCAPTCHA verification.');

      const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || 'YOUR_SERVICE_ID';
      const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID || 'YOUR_TEMPLATE_ID';
      const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || 'YOUR_PUBLIC_KEY';

      const templateParams = {
        from_name: formData.name,
        from_email: formData.email,
        subject: formData.subject,
        message: formData.message,
        to_name: 'Kishan Busa',
        reply_to: formData.email,
        security_info: `Submission #${submissionCount + 1} | Time: ${new Date().toISOString()} | User-Agent: ${navigator.userAgent.substring(0, 100)}`,
      };

      const response = await emailjs.send(serviceId, templateId, templateParams, publicKey);
      if (response.status === 200) {
        saveSubmission();
        setIsSubmitted(true);
        setFormData({ name: '', email: '', subject: '', message: '', honeypot: '' });
        setCaptchaToken(null);
        recaptchaRef.current?.reset();
        setTimeout(() => setIsSubmitted(false), 5000);
      } else {
        throw new Error('Failed to send message');
      }
    } catch (err) {
      console.error('Contact Form Error:', err);
      setError(err instanceof Error ? err.message : 'Failed to send message. Please try again.');
      recaptchaRef.current?.reset();
      setCaptchaToken(null);
      setTimeout(() => setError(''), 5000);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <section id="contact" className="py-20 md:py-28 relative">
      <div className="absolute inset-0 bg-grid-scifi opacity-15 pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10">
        <ScrollReveal>
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-headline font-bold mb-4 tracking-wider">
              <span className="bg-gradient-to-r from-primary via-accent to-neon-purple bg-clip-text text-transparent">
                Get In Touch
              </span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto font-body">
              I'm always open to discussing new projects, creative ideas, or opportunities to be part of something great.
              Let's build something amazing together!
            </p>
          </div>
        </ScrollReveal>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Form */}
          <ScrollReveal variant="fadeLeft">
            <div className="glass-card rounded-xl p-6 md:p-8 holo-border">
              {/* Header */}
              <div className="mb-6">
                <div className="flex items-center gap-2 mb-2">
                  <Shield className="w-5 h-5 text-primary" />
                  <h3 className="font-headline text-lg font-semibold text-primary tracking-wide">
                    Secure Transmission
                  </h3>
                </div>
                <div className="flex items-center gap-2 text-xs font-code text-muted-foreground tracking-wider">
                  <Lock className="w-3 h-3" />
                  <span>Protected with reCAPTCHA & rate limiting</span>
                </div>
              </div>

              {isSubmitted ? (
                <div className="text-center py-12">
                  <CheckCircle className="w-16 h-16 text-neon-green mx-auto mb-4 drop-shadow-[0_0_15px_hsla(142,71%,45%,0.5)]" />
                  <h3 className="text-xl font-headline font-bold text-primary mb-2 neon-text">
                    Transmission Successful!
                  </h3>
                  <p className="text-muted-foreground font-body">
                    Thank you for reaching out. I'll get back to you within 24 hours!
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  {error && (
                    <div className="p-3 glass-panel rounded-lg border border-red-500/20 flex items-center gap-3">
                      <AlertCircle className="w-4 h-4 text-red-400 flex-shrink-0" />
                      <p className="text-red-400 text-sm font-body">{error}</p>
                    </div>
                  )}

                  {/* Honeypot */}
                  <div className="absolute -left-[9999px]">
                    <input name="honeypot" value={formData.honeypot} onChange={handleInputChange} tabIndex={-1} autoComplete="off" />
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="name" className="block text-xs font-code text-muted-foreground mb-2 tracking-wider uppercase">
                        Name *
                      </label>
                      <Input
                        id="name"
                        name="name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="Your name"
                        className="glass-input rounded-lg text-sm font-body text-foreground placeholder:text-muted-foreground/40 focus:ring-primary/30"
                        disabled={isSubmitting}
                        maxLength={50}
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-xs font-code text-muted-foreground mb-2 tracking-wider uppercase">
                        Email *
                      </label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="your.email@example.com"
                        className="glass-input rounded-lg text-sm font-body text-foreground placeholder:text-muted-foreground/40 focus:ring-primary/30"
                        disabled={isSubmitting}
                        maxLength={100}
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="subject" className="block text-xs font-code text-muted-foreground mb-2 tracking-wider uppercase">
                      Subject *
                    </label>
                    <Input
                      id="subject"
                      name="subject"
                      type="text"
                      required
                      value={formData.subject}
                      onChange={handleInputChange}
                      placeholder="What's this about?"
                      className="glass-input rounded-lg text-sm font-body text-foreground placeholder:text-muted-foreground/40 focus:ring-primary/30"
                      disabled={isSubmitting}
                      maxLength={100}
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-xs font-code text-muted-foreground mb-2 tracking-wider uppercase">
                      Message *
                    </label>
                    <Textarea
                      id="message"
                      name="message"
                      required
                      value={formData.message}
                      onChange={handleInputChange}
                      placeholder="Tell me about your project or idea..."
                      rows={6}
                      className="glass-input rounded-lg text-sm font-body text-foreground placeholder:text-muted-foreground/40 resize-none focus:ring-primary/30"
                      disabled={isSubmitting}
                      maxLength={SECURITY_CONFIG.MAX_MESSAGE_LENGTH}
                    />
                    <div className="text-[10px] font-code text-muted-foreground/50 mt-1 tracking-wider">
                      {formData.message.length}/{SECURITY_CONFIG.MAX_MESSAGE_LENGTH} CHARS
                    </div>
                  </div>

                  <div className="flex justify-center">
                    <ReCAPTCHA
                      ref={recaptchaRef}
                      sitekey={process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY || 'YOUR_RECAPTCHA_SITE_KEY'}
                      onChange={handleCaptchaChange}
                      theme="dark"
                    />
                  </div>

                  <button
                    type="submit"
                    className="btn-electric w-full py-3 rounded-lg glass-card border border-primary/30 text-primary font-headline text-sm tracking-wider uppercase transition-all duration-300 hover:border-primary/60 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                    disabled={isSubmitting || !captchaToken}
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-4 h-4 border-2 border-primary/30 border-t-primary rounded-full animate-spin" />
                        Transmitting...
                      </>
                    ) : (
                      <>
                        <Shield className="w-4 h-4" />
                        Send Secure Transmission
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </ScrollReveal>

          {/* Contact Info */}
          <ScrollReveal variant="fadeRight">
            <div className="space-y-8">
              {/* Contact Details */}
              <div className="space-y-4">
                <h3 className="font-headline text-lg font-semibold text-primary tracking-wide neon-text">
                  Contact Information
                </h3>
                <div className="space-y-3">
                  {contactInfo.map((info) => (
                    <div
                      key={info.title}
                      className="glass-card rounded-xl p-4 flex items-center gap-4 neon-glow-hover transition-all duration-300 group"
                    >
                      <div className="p-2.5 rounded-lg bg-primary/5 group-hover:bg-primary/10 border border-primary/10 transition-colors">
                        <info.icon className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <h4 className="text-sm font-body font-medium text-foreground">{info.title}</h4>
                        <Link
                          href={info.link}
                          className="text-sm text-muted-foreground hover:text-primary transition-colors font-body"
                        >
                          {info.value}
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Quick Actions */}
              <div className="space-y-3">
                <h3 className="font-headline text-base font-semibold text-primary tracking-wide">
                  Quick Actions
                </h3>
                <div className="flex flex-col sm:flex-row gap-3">
                  <Link
                    href="mailto:kishanbusa08@gmail.com"
                    className="btn-electric glass-card flex-1 flex items-center justify-center gap-2 px-5 py-3 rounded-lg border border-primary/20 text-primary font-body text-sm tracking-wide hover:border-primary/50 transition-all duration-300"
                  >
                    <Mail className="h-4 w-4" />
                    Email Me
                  </Link>
                  <a
                    href="/Kishan_Busa_Resume.pdf"
                    download="Kishan_Busa_Resume.pdf"
                    className="btn-electric glass-card flex-1 flex items-center justify-center gap-2 px-5 py-3 rounded-lg border border-accent/20 text-accent font-body text-sm tracking-wide hover:border-accent/50 transition-all duration-300"
                  >
                    <Download className="h-4 w-4" />
                    Download Resume
                  </a>
                </div>
              </div>

              {/* Social Links */}
              <div className="space-y-3">
                <h3 className="font-headline text-base font-semibold text-primary tracking-wide">
                  Connect With Me
                </h3>
                <div className="flex gap-3">
                  {socialLinks.map((link) => (
                    <Link
                      key={link.id}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={link.name}
                      className="group w-12 h-12 flex items-center justify-center rounded-xl glass-card border border-primary/10 hover:border-primary/40 transition-all duration-300 hover:neon-shadow"
                    >
                      <link.icon className="h-5 w-5 text-primary/60 group-hover:text-primary group-hover:scale-110 transition-all duration-300" />
                    </Link>
                  ))}
                </div>
              </div>

              {/* Availability */}
              <div className="glass-card rounded-xl p-4 border border-neon-green/15 bg-neon-green/5">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 bg-neon-green rounded-full animate-pulse-dot" />
                  <div>
                    <h4 className="text-sm font-body font-medium text-foreground">Available for new projects</h4>
                    <p className="text-xs text-muted-foreground font-code tracking-wider">Response time: ~24 hours</p>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}