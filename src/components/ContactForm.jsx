import React, { useState } from 'react';
import { Send, CheckCircle, Mail, User, Building } from 'lucide-react';
import { profileData } from '../data/profileData';

export default function ContactForm() {
  const [formData, setFormData] = useState({ name: '', email: '', company: '', message: '' });
  const [status, setStatus] = useState('idle'); // idle, sending, success, error

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setStatus('error');
      return;
    }
    setStatus('sending');
    // Simulate API transport to Akhilesh's email
    setTimeout(() => {
      setStatus('success');
      setFormData({ name: '', email: '', company: '', message: '' });
    }, 1500);
  };

  return (
    <div className="w-full max-w-xl mx-auto bg-black/30 border border-white/5 rounded-2xl p-6 md:p-8 glass-panel relative overflow-hidden">
      {status === 'success' ? (
        <div className="py-10 text-center flex flex-col items-center gap-4 animate-fade-in">
          <div className="p-4 bg-cyber-emerald/10 text-cyber-emerald rounded-full border border-cyber-emerald/20">
            <CheckCircle size={32} />
          </div>
          <h4 className="text-xl font-bold text-white font-display">Transmission Confirmed</h4>
          <p className="text-xs text-zinc-400 max-w-sm leading-relaxed">
            Your message has been securely routed. Akhilesh will respond at <strong>{profileData.email}</strong> shortly.
          </p>
          <button
            onClick={() => setStatus('idle')}
            className="mt-4 px-4 py-2 bg-white/5 border border-white/10 hover:border-cyber-cyan/35 text-xs text-zinc-300 rounded-full transition-all cursor-pointer font-mono"
          >
            Send Another Message
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <div className="border-b border-white/5 pb-3">
            <h3 className="text-lg font-bold text-white font-display">SEND SECURE DISPATCH</h3>
            <p className="text-xs text-zinc-400 mt-1">Direct pipeline to Akhilesh's workspace.</p>
          </div>

          {/* Name & Company */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] uppercase tracking-wider text-zinc-500 font-mono">Your Name *</label>
              <div className="relative">
                <input
                  type="text"
                  required
                  placeholder="e.g. Hiring Manager"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-black/50 border border-white/10 focus:border-cyber-cyan rounded-lg py-2 pl-9 pr-3 text-xs text-white outline-none transition-colors font-mono"
                />
                <User size={12} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-zinc-500" />
              </div>
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] uppercase tracking-wider text-zinc-500 font-mono">Company Name</label>
              <div className="relative">
                <input
                  type="text"
                  placeholder="e.g. Stripe / Vercel"
                  value={formData.company}
                  onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                  className="w-full bg-black/50 border border-white/10 focus:border-cyber-cyan rounded-lg py-2 pl-9 pr-3 text-xs text-white outline-none transition-colors font-mono"
                />
                <Building size={12} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-zinc-500" />
              </div>
            </div>
          </div>

          {/* Email */}
          <div className="flex flex-col gap-1.5">
            <label className="text-[10px] uppercase tracking-wider text-zinc-500 font-mono">Email Address *</label>
            <div className="relative">
              <input
                type="email"
                required
                placeholder="you@domain.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full bg-black/50 border border-white/10 focus:border-cyber-cyan rounded-lg py-2 pl-9 pr-3 text-xs text-white outline-none transition-colors font-mono"
              />
              <Mail size={12} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-zinc-500" />
            </div>
          </div>

          {/* Message */}
          <div className="flex flex-col gap-1.5">
            <label className="text-[10px] uppercase tracking-wider text-zinc-500 font-mono">Message / Project Role *</label>
            <textarea
              required
              rows={4}
              placeholder="Detail your placement criteria, project request, or interview schedule..."
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              className="w-full bg-black/50 border border-white/10 focus:border-cyber-cyan rounded-lg p-3 text-xs text-white outline-none transition-colors font-mono resize-none"
            />
          </div>

          {status === 'error' && (
            <span className="text-[10px] text-cyber-pink font-mono">Error: Please fill in all required fields marked with *.</span>
          )}

          {/* Submit Button */}
          <button
            type="submit"
            disabled={status === 'sending'}
            className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg bg-gradient-to-r from-cyber-cyan to-cyber-violet hover:from-cyber-cyan hover:to-cyber-cyan text-xs text-black font-semibold transition-all cursor-pointer font-mono disabled:opacity-50"
          >
            <Send size={12} />
            <span>{status === 'sending' ? 'Transmitting Data...' : 'Dispatch Message'}</span>
          </button>
        </form>
      )}
    </div>
  );
}
