import type { PageModule } from './types';
import Privacy from './modules/privacy';
import Terms from './modules/terms';
import Cookies from './modules/cookies';
import Contact from './modules/contact';
import Reviews from './modules/reviews.tsx';
import Pricing from './modules/pricing';
import AboutUs from './modules/about-us';
import Sitemap from './modules/sitemap.tsx';
import Status from './modules/status';
import Changelog from './modules/changelog.tsx';
import ApiDocs from './modules/api-docs';
import Features from './modules/features';
import Services from './modules/services';
import HelpCenter from './modules/help-center.tsx';
import FAQs from './modules/faqs';
import Careers from './modules/careers.tsx';
import Press from './modules/press';
import Home from './modules/home.tsx';
import Blogs from './modules/blogs';
import Guides from './modules/guides.tsx';
import Partner from './modules/partner';
import Tutorials from './modules/tutorials.tsx';
import CaseStudies from './modules/case-studies';
import Account from './modules/account';
import Tools from './modules/tools';

export const PAGES: Record<string, PageModule> = {
  'privacy': Privacy,
  'terms': Terms,
  'cookies': Cookies,
  'contact': Contact,
  'reviews': Reviews,
  'pricing': Pricing,
  'account': Account,
  'about-us': AboutUs,
  'partner': Partner,
  'tutorials': Tutorials,
  'sitemap': Sitemap,
  'status': Status,
  'changelog': Changelog,
  'api-docs': ApiDocs,
  'features': Features,
  'services': Services,
  'help-center': HelpCenter,
  'faqs': FAQs,
  'careers': Careers,
  'press': Press,
  'home': Home,
  'blogs': Blogs,
  'guides': Guides,
  'case-studies': CaseStudies,
  'tools': Tools,
};
