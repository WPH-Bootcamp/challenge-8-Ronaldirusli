import type {
  NavItem,
  BranchItem,
  ResultData,
  ProcessStep,
  ServiceCardItem,
  IndustryItem,
  ProjectItem,
  Testimonial,
  FaqItem,
} from '../types/index';

export const navItems: NavItem[] = [
  { label: 'About', href: '/' },
  { label: 'Service', href: '/' },
  { label: 'Projects', href: '/' },
  { label: 'Testimonials', href: '/' },
  { label: 'FAQ', href: '/' },
];
export const branchItem: BranchItem[] = [
  { name: 'Adobe', icon: '../assets/Adobe.png' },
  { name: 'Upwork', icon: '../assets/Upwork.png' },
  { name: 'Zoom', icon: '../assets/Zoom.png' },
  { name: 'Postman', icon: '../assets/Postman.png' },
  { name: 'Databricks', icon: '../assets/Databricks.png' },
  { name: 'Airbnb', icon: '../assets/Airbnb.png' },
  { name: 'Dropbox', icon: '../assets/Dropbox.png' },
  { name: 'Paypal', icon: '../assets/Paypal.png' },
  { name: 'Netflix', icon: '../assets/Netflix.png' },
];
export const resultData: ResultData[] = [
  { number: '50+', label: 'Projects Delivered' },
  { number: '5+', label: 'Years of Experience' },
  { number: '10+', label: 'Industry Awards Won' },
  { number: '100%', label: 'Client Satisfaction Rate' },
];
export const processStep: ProcessStep[] = [
  {
    number: 1,
    title: 'Discovery & Consultation',
    description: 'Understand Your Needs & Goals.',
  },
  {
    number: 2,
    title: 'Planning & Strategy',
    description: 'Build a Clear, Scalable Roadmap.',
  },
  {
    number: 3,
    title: 'Design & Prototyping',
    description: 'Craft UX That Converts.',
  },
  {
    number: 4,
    title: 'Development & Implementation',
    description: 'Deliver With Speed & Precision.',
  },
  {
    number: 5,
    title: 'Testing & Optimization',
    description: 'Ensure Quality at Every Step.',
  },
  {
    number: 6,
    title: 'Launch & Growth',
    description: 'Scale, Measure & Improve Continously.',
  },
];

export const serviceCardItem: ServiceCardItem[] = [
  {
    icon: '../assets/website.png',
    title: 'Web Development',
    description: 'Build fast, scalable, and SEO friendly websites.',
  },
  {
    icon: '../assets/Mobile App Development.png',
    title: 'Mobile App Development',
    description: 'Native & cross-platform apps tailored to user needs.',
  },
  {
    icon: '../assets/UX Design.png',
    title: 'UI/UX Design',
    description: 'Delight users with intuitive and beautiful interfaces.',
  },
  {
    icon: '../assets/Cloud Solutions.png',
    title: 'Cloud Solutions',
    description: 'Secure and flexible cloud infrastructure for your growth.',
  },
  {
    icon: '../assets/Software Development.png',
    title: 'Software Development',
    description: 'Custom solutions built around your business logic.',
  },
  {
    icon: '../assets/Icon.png',
    title: 'Cybersecurity Services',
    description: 'Stay protected with enterprise-grade security.',
  },
  {
    icon: '../assets/QA Solutions.png',
    title: 'QA Solutions',
    description: 'Ensure performance with rigorous testing frameworks.',
  },
  {
    icon: '../assets/IT Consulting & Supporting.png',
    title: 'IT Consulting & Support',
    description: 'Make smarter tech decisions with expert guidance.',
  },
];
export const industryItems: IndustryItem[] = [
  {
    id: 'Fintech',
    name: 'Fintech',
    title:
      'We build secure, scalable, and compliant fintech solutions — from digital wallets to core banking systems — tailored to modern financial needs.',
    imageURL: '../assets/imgfintech.png',
  },
  {
    id: 'E-Commerce',
    name: 'E-Commerce',
    title:
      'Boost your online sales with fast, reliable platforms designed for seamless shopping experiences, inventory management, and payment integration.',
    imageURL: '../assets/imgecommerce.png',
  },
  {
    id: 'Healthcare',
    name: 'Healthcare',
    title:
      'Empowering healthcare providers with digital solutions that improve patient care, ensure data privacy, and streamline operational workflows.',
    imageURL: '../assets/imghealthcare.png',
  },
];
export const projectItems: ProjectItem[] = [
  {
    title: 'Portofolio 1',
    tag: 'Landing Page',
    imageURL: '../assets/portofolio1.png',
  },
  {
    title: 'Portofolio 2',
    tag: 'Landing Page',
    imageURL: '../assets/portofolio2.png',
  },
  {
    title: 'Portofolio 3',
    tag: 'Landing Page',
    imageURL: '../assets/portofolio3.png',
  },
];
export const testimonials: Testimonial[] = [
  {
    rating: 5,
    quote:
      '“The team delivered exactly what we needed — on time and with outstanding quality. Their attention to detail and communication were top-notch.”',
    name: 'Sarah Tan',
    role: 'Product Manager at Finovate',
    avatarURL: '../assets/sarahtan.png',
  },
  {
    rating: 2,
    quote:
      '“The collaboration was seamless, and the results surpassed our expectations. Their expertise transformed our ideas into a successful product.”',
    name: 'Emily Chen',
    role: 'Marketing Head at Tech Solutions',
    avatarURL: '../assets/emilychen.png',
  },
  {
    rating: 2,
    quote:
      '“Working with this team was a game-changer for our project. They understood our vision and turned it into reality efficiently and effectively.”',
    name: 'John Lee',
    role: 'Creative Director at Innovate Corp',
    avatarURL: '../assets/Johnlee.png',
  },
];
export const faqItems: FaqItem[] = [
  {
    question: 'What services do you offer?',
    answer:
      'We provide custom web/app development, cloud solutions, UX/UI design, and more.',
  },
  {
    question: 'How do I know if this is right for my business?',
    answer:
      'Book a free consult — we’ll assess your goals and recommend the right approach.',
  },
  {
    question: 'How much does a project cost?',
    answer:
      'Every project is different. Let’s talk about your needs to get a tailored estimate.',
  },
  {
    question: 'How long does it take?',
    answer:
      'Depends on scope — but we always prioritize quality and deadlines.',
  },
  {
    question: 'Can I start with a small project first?',
    answer: 'Absolutely. We often begin with MVPs or pilot projects.',
  },
];
