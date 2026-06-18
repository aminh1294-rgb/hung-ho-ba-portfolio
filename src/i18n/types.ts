export type Locale = 'vi' | 'en';

export interface NavItem {
  id: string;
  labelKey: keyof Pick<Translations, 'navHome' | 'navAbout' | 'navServices' | 'navContact'>;
}

export interface SkillItem {
  nameKey: keyof Pick<Translations, 'skillFigma' | 'skillJira' | 'skillBpmn' | 'skillUx'>;
  percent: number;
}

export interface ExperienceItem {
  titleKey: keyof Pick<Translations, 'expBaTitle' | 'expPoTitle' | 'expBa2Title'>;
  companyKey: keyof Pick<Translations, 'expBaCompany' | 'expPoCompany' | 'expBa2Company'>;
  descriptionKey: keyof Pick<Translations, 'expBaDesc' | 'expPoDesc' | 'expBa2Desc'>;
}

export interface ServiceItem {
  id: string;
  icon: string;
  color: 'primary' | 'secondary' | 'danger' | 'success';
  titleKey: keyof Pick<Translations, 'svc1Title' | 'svc2Title' | 'svc3Title' | 'svc4Title'>;
  descKey: keyof Pick<Translations, 'svc1Desc' | 'svc2Desc' | 'svc3Desc' | 'svc4Desc'>;
}

export interface Translations {
  brand: string;
  navHome: string;
  navAbout: string;
  navServices: string;
  navContact: string;
  navDownloadCv: string;
  heroPrefix: string;
  heroBio: string;
  heroDownloadCv: string;
  heroLearnMore: string;
  roleBa: string;
  rolePo: string;
  roleReq: string;
  aboutTitle: string;
  aboutDesc: string;
  educationTitle: string;
  eduDegree: string;
  eduSchool: string;
  eduPeriod: string;
  awardsTitle: string;
  award1Title: string;
  award1Org: string;
  award2Title: string;
  award2Org: string;
  skillsTitle: string;
  skillsDesc: string;
  skillFigma: string;
  skillJira: string;
  skillBpmn: string;
  skillUx: string;
  experienceTitle: string;
  expBaTitle: string;
  expBaCompany: string;
  expBaDesc: string;
  expPoTitle: string;
  expPoCompany: string;
  expPoDesc: string;
  expBa2Title: string;
  expBa2Company: string;
  expBa2Desc: string;
  servicesTitle: string;
  servicesDesc: string;
  svc1Title: string;
  svc1Desc: string;
  svc2Title: string;
  svc2Desc: string;
  svc3Title: string;
  svc3Desc: string;
  svc4Title: string;
  svc4Desc: string;
  servicesCtaTitle: string;
  servicesCtaBtn: string;
  contactTitle: string;
  contactDesc: string;
  contactPhone: string;
  contactAddress: string;
  contactEmail: string;
  formName: string;
  formEmail: string;
  formSubject: string;
  formMessage: string;
  formSubmit: string;
  formError: string;
  formSuccess: string;
  footerText: string;
  backToTop: string;
  loading: string;
}

export const navItems: NavItem[] = [
  { id: 'home', labelKey: 'navHome' },
  { id: 'about-me', labelKey: 'navAbout' },
  { id: 'services', labelKey: 'navServices' },
  { id: 'contact', labelKey: 'navContact' },
];

export const typedRoles: (keyof Pick<Translations, 'roleBa' | 'rolePo' | 'roleReq'>)[] = [
  'roleBa',
  'rolePo',
  'roleReq',
];

export const skills: SkillItem[] = [
  { nameKey: 'skillFigma', percent: 90 },
  { nameKey: 'skillJira', percent: 85 },
  { nameKey: 'skillBpmn', percent: 80 },
  { nameKey: 'skillUx', percent: 85 },
];

export const experiences: ExperienceItem[] = [
  {
    titleKey: 'expBaTitle',
    companyKey: 'expBaCompany',
    descriptionKey: 'expBaDesc',
  },
  {
    titleKey: 'expPoTitle',
    companyKey: 'expPoCompany',
    descriptionKey: 'expPoDesc',
  },
  {
    titleKey: 'expBa2Title',
    companyKey: 'expBa2Company',
    descriptionKey: 'expBa2Desc',
  },
];

export const services: ServiceItem[] = [
  { id: 's1', icon: '📋', color: 'primary', titleKey: 'svc1Title', descKey: 'svc1Desc' },
  { id: 's2', icon: '⚡', color: 'secondary', titleKey: 'svc2Title', descKey: 'svc2Desc' },
  { id: 's3', icon: '✏️', color: 'danger', titleKey: 'svc3Title', descKey: 'svc3Desc' },
  { id: 's4', icon: '📐', color: 'success', titleKey: 'svc4Title', descKey: 'svc4Desc' },
];

export const profile = {
  name: 'Hồ Thị Thanh Hùng',
  brand: 'Hưng Hồ',
  email: 'thanhhung.htth.99@gmail.com',
  phone: '0783599073',
  location: 'Da Nang, Vietnam',
  avatar: '/profilekit/images/avatars/avatar-1.jpg',
  heroBg: '/profilekit/images/photos/photo-3.jpg',
  cvUrl: '/HO-THI-THANH-HUNG-IT-BA.pdf',
};
