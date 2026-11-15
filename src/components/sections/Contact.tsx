import React from 'react';
import { Send, Mail, Download } from 'lucide-react';
import { motion } from 'framer-motion';
import { contactData, profile } from '../../data/portfolioData';
import { Button } from '../ui/Button';
import { GlassPanel } from '../ui/GlassPanel';
import { ContactCard } from '../ui/ContactCard';

export const Contact: React.FC = () => {
  return (
    <section id="contact" className="relative scroll-mt-28">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-50px' }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
      >
        <GlassPanel className="p-6 md:p-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
            <div className="flex items-center gap-3">
              <div className="text-[#EF3F3F] flex items-center justify-center shrink-0">
                <Send className="w-5 h-5" />
              </div>
              <h2 className="text-base md:text-lg font-bold tracking-wider uppercase text-white font-sans m-0">
                CONTACT
              </h2>
            </div>
            <p className="text-xs md:text-sm text-[#A7ADB5] font-sans">
              Open to Python Django Developer roles. Immediate joiner. Call, WhatsApp or email.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {contactData.map((contact, index) => (
              <ContactCard
                key={contact.type}
                contact={contact}
                index={index}
              />
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3 mt-6 pt-5 border-t border-white/[0.06]">
            <Button
              href={`mailto:${profile.email}?subject=Python%20Django%20Developer%20opportunity`}
              variant="primary"
              size="md"
              icon={<Mail className="w-4 h-4" />}
              className="rounded-xl"
            >
              Email Me
            </Button>
            <Button
              href={profile.resumeUrl}
              download={profile.resumeFileName}
              variant="secondary"
              size="md"
              icon={<Download className="w-4 h-4 text-slate-300" />}
              className="rounded-xl"
            >
              Download Resume
            </Button>
          </div>
        </GlassPanel>
      </motion.div>
    </section>
  );
};
