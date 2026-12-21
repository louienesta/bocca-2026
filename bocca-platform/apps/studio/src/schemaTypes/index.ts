import type { SchemaTypeDefinition } from 'sanity';

import { aboutPage } from './documents/aboutPage';
import { caseStudy } from './documents/caseStudy';
import { casesPage } from './documents/casesPage';
import { employee } from './documents/employee';
import { homePage } from './documents/homePage';
import { siteSettings } from './documents/siteSettings';
import { address } from './objects/address';
import { caseMediaDualText } from './objects/caseMediaDualText';
import { caseMediaEditorial } from './objects/caseMediaEditorial';
import { caseMediaHorizontal } from './objects/caseMediaHorizontal';
import { caseMediaSingle } from './objects/caseMediaSingle';
import { caseMediaSplit } from './objects/caseMediaSplit';
import { caseMediaText } from './objects/caseMediaText';
import { caseQuote } from './objects/caseQuote';
import { caseTextSplit } from './objects/caseTextSplit';
import { clientLogo } from './objects/clientLogo';
import { headingText } from './objects/headingText';
import { homeHero } from './objects/homeHero';
import { homeServices } from './objects/homeServices';
import { media } from './objects/media';
import { navigationLink } from './objects/navigationLink';
import { projectDetail } from './objects/projectDetail';
import { seo } from './objects/seo';
import { serviceItem } from './objects/serviceItem';
import { socialLink } from './objects/socialLink';

export const schemaTypes: SchemaTypeDefinition[] = [
  aboutPage,
  caseStudy,
  casesPage,
  employee,
  homePage,
  siteSettings,
  address,
  caseMediaSingle,
  caseMediaSplit,
  caseMediaHorizontal,
  caseMediaEditorial,
  caseMediaText,
  caseMediaDualText,
  caseQuote,
  caseTextSplit,
  clientLogo,
  headingText,
  homeHero,
  homeServices,
  media,
  navigationLink,
  projectDetail,
  socialLink,
  seo,
  serviceItem,
];
