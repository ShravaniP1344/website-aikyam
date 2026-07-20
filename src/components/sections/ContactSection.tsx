import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { AnimatedSection } from '../motion/AnimatedSection';
import { SectionHeading } from '../ui/SectionHeading';
import { GlassCard } from '../ui/GlassCard';
import { MagneticButton } from '../ui/MagneticButton';
import { Mail, Phone } from 'lucide-react';
import { companyContent } from '../../data/companyContent';

const formSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email'),
  company: z.string().optional(),
  phone: z.string().optional(),
  message: z.string().min(10, 'Message must be at least 10 characters'),
});

type FormData = z.infer<typeof formSchema>;

export const ContactSection = () => {
  const { contact } = companyContent;
  
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<FormData>({
    resolver: zodResolver(formSchema),
  });

  const onSubmit = async (data: FormData) => {
    console.log('Form submitted:', data);
    alert('Thank you for your message! We will get back to you soon.');
    reset();
  };

  return (
    <AnimatedSection id="contact" className="py-32">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16">
          <div>
            <SectionHeading
              subtitle={contact.subtitle}
              title={contact.title}
              align="left"
            />
            <p className="text-xl text-silver/80 mb-12">
              {contact.supportingText}
            </p>

            <div className="space-y-8">
              {[
                { icon: Mail, title: 'Email', value: contact.email },
                { icon: Phone, title: 'Phone', value: contact.phone },
              ].map((item, index) => (
                <div key={index} className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full glass flex items-center justify-center">
                    <item.icon className="w-6 h-6 text-cyan-400" />
                  </div>
                  <div>
                    <div className="text-silver/50 text-sm">{item.title}</div>
                    <div className="text-lg">{item.value}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <GlassCard className="p-8 md:p-12">
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm text-silver/70 mb-2">Name</label>
                <input
                  id="name"
                  type="text"
                  {...register('name')}
                  className="w-full bg-transparent border border-silver/20 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-cyan-400 transition-colors"
                  placeholder="Your name"
                />
                {errors.name && <p className="text-red-400 text-sm mt-2">{errors.name.message}</p>}
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="email" className="block text-sm text-silver/70 mb-2">Email</label>
                  <input
                    id="email"
                    type="email"
                    {...register('email')}
                    className="w-full bg-transparent border border-silver/20 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-cyan-400 transition-colors"
                    placeholder="your@email.com"
                  />
                  {errors.email && <p className="text-red-400 text-sm mt-2">{errors.email.message}</p>}
                </div>
                <div>
                  <label htmlFor="phone" className="block text-sm text-silver/70 mb-2">Phone (Optional)</label>
                  <input
                    id="phone"
                    type="tel"
                    {...register('phone')}
                    className="w-full bg-transparent border border-silver/20 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-cyan-400 transition-colors"
                    placeholder="Your phone number"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="company" className="block text-sm text-silver/70 mb-2">Company (Optional)</label>
                <input
                  id="company"
                  type="text"
                  {...register('company')}
                  className="w-full bg-transparent border border-silver/20 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-cyan-400 transition-colors"
                  placeholder="Your company"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm text-silver/70 mb-2">Message</label>
                <textarea
                  id="message"
                  rows={5}
                  {...register('message')}
                  className="w-full bg-transparent border border-silver/20 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-cyan-400 transition-colors resize-none"
                  placeholder="Tell us about your project..."
                />
                {errors.message && <p className="text-red-400 text-sm mt-2">{errors.message.message}</p>}
              </div>

              <MagneticButton type="submit" disabled={isSubmitting}>
                {isSubmitting ? 'Sending...' : 'Send Message'}
              </MagneticButton>
            </form>
          </GlassCard>
        </div>
      </div>
    </AnimatedSection>
  );
};
