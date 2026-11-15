import React from 'react';
import { Mail, MapPin, Phone, MessageSquare } from 'lucide-react';
import { BrandIcon } from './BrandIcon';
import { motion } from 'framer-motion';
import type { ContactInfo } from '../../types/portfolio';

interface ContactCardProps {
  contact: ContactInfo;
  index?: number;
}

export const ContactCard: React.FC<ContactCardProps> = ({
  contact,
  index = 0,
}) => {
  const renderIcon = () => {
    switch (contact.type) {
      case 'email':
        return <Mail className="w-5 h-5 text-[#EF3F3F]" />;
      case 'phone':
        return <Phone className="w-5 h-5 text-[#EF3F3F]" />;
      case 'whatsapp':
        return <MessageSquare className="w-5 h-5 text-[#22C55E]" />;
      case 'github':
        return <BrandIcon name="github" className="w-5 h-5 text-slate-200 group-hover:text-white" />;
      case 'linkedin':
        return <BrandIcon name="linkedin" className="w-5 h-5 text-[#0077B5]" />;
      case 'location':
        return <MapPin className="w-5 h-5 text-[#EF3F3F]" />;
      default:
        return <Mail className="w-5 h-5 text-[#EF3F3F]" />;
    }
  };

  const CardContent = (
    <div className="flex items-center gap-3.5 p-4 rounded-xl bg-[#090C0F]/90 border border-white/[0.08] hover:border-[#EF3F3F]/35 hover:shadow-[0_4px_20px_rgba(239,63,63,0.1)] transition-all duration-200 group w-full min-w-0">
      <div className="w-10 h-10 rounded-lg bg-white/[0.03] border border-white/[0.06] group-hover:border-[#EF3F3F]/25 group-hover:bg-[#EF3F3F]/5 transition-colors flex items-center justify-center shrink-0">
        {renderIcon()}
      </div>

      <div className="flex flex-col min-w-0 flex-1">
        <span className="text-[11px] font-medium text-[#A7ADB5] uppercase tracking-wider font-sans">
          {contact.label}
        </span>
        <span className="text-xs sm:text-[13px] md:text-sm font-semibold text-white truncate font-sans group-hover:text-white transition-colors">
          {contact.value}
        </span>
      </div>
    </div>
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      whileHover={{ y: -3, transition: { duration: 0.2 } }}
      className="w-full"
    >
      {contact.href ? (
        <a
          href={contact.href}
          target={contact.type === 'email' || contact.type === 'phone' ? undefined : '_blank'}
          rel={contact.type === 'email' || contact.type === 'phone' ? undefined : 'noopener noreferrer'}
          className="block w-full"
        >
          {CardContent}
        </a>
      ) : (
        CardContent
      )}
    </motion.div>
  );
};
