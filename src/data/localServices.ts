import {developerProfile} from './portfolioData';

export const businessLocation = {
  locality: 'Chanchal',
  district: 'Malda',
  region: 'West Bengal',
  postalCode: '732123',
  country: 'IN',
};

export const localServices = [
  {
    id: 'software-development',
    title: 'Software and website development',
    description: 'I build custom business websites and web applications with React.js and Next.js, develop React Native mobile apps, and help local businesses maintain and troubleshoot their websites.',
    action: 'Hire Me',
    href: '#contact',
  },
  {
    id: 'doorstep-support',
    title: 'Doorstep and on-site IT support',
    description: 'Book a visit in Chanchal for computer and software troubleshooting, software installation, or configuration at your home or business. Share your locality and PIN code so I can confirm a visit.',
    action: 'Book Doorstep Support',
    href: `https://wa.me/${developerProfile.whatsappNumber}?text=${encodeURIComponent('Hi Masum, I would like to book doorstep technical support. My locality and PIN code are: ')}`,
  },
  {
    id: 'remote-support',
    title: 'Remote technical assistance',
    description: 'Get remote help with software setup, application errors, or website problems. Share what you are trying to do and any error messages so I can confirm how I can help.',
    action: 'Request Technical Assistance',
    href: `mailto:${developerProfile.email}?subject=${encodeURIComponent('Remote technical assistance request')}`,
  },
];

export const localFaq = [
  {
    question: 'What can you build for my business?',
    answer: 'I build business websites, custom web applications, and React Native mobile apps. I can also update or troubleshoot an existing website. Share what you need and I can help define the scope.',
  },
  {
    question: 'How do I book doorstep computer or software support?',
    answer: 'Send your locality, PIN code, device or software issue, and preferred time by WhatsApp. I will confirm whether I can visit and discuss the scope and cost before you book.',
  },
  {
    question: 'Can I get technical support remotely?',
    answer: 'Yes. Remote assistance is available for suitable software setup, configuration, application, and website issues. Send the software name and a description of the problem to get started.',
  },
  {
    question: 'Where are doorstep visits available?',
    answer: 'Doorstep visits are available by arrangement in Chanchal (732123). For nearby areas in Malda district, share your locality and PIN code to confirm availability. You can also request remote help.',
  },
];
