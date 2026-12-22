import { sanityClient } from './client';
import { ABOUT_PAGE_QUERY } from './queries';
import type { AboutPage, EmployeeData } from './types';

interface AboutPageQueryResult {
  page: AboutPage | null;
  allEmployees: EmployeeData[];
}

export const fallbackAboutPage: AboutPage = {
  _id: 'aboutPage-fallback',
  heading: 'Mød BOCCA',
  introduction:
    'Vi er et partnerdrevet reklamebureau stiftet 1. januar 2002. Vi hjælper vores kunder med at finde, fortælle og formidle historier, som målgruppen husker.',
  middleStory: {
    heading: 'At samarbejde med BOCCA',
    body: 'Et langt liv i branchen har gjort os meget bevidste om, at de mest værdiskabende fortællinger skabes som et resultat af tætte og transparente samarbejder.\n\nOg måske også derfor, at vi er så priviligerede, at vi har haft mange af vores kunder i over 10 år.',
  },
  finalStory: {
    heading: 'Det er nemt at være kunde hos BOCCA',
    body: 'Vi stræber os på at være ligefremme og ukomplicerede i vores rådgivning, og vi nærer en uhørt omsorg for vores kunder.\n\nAf samme grund ser vi os selv som en stor familie med mange medlemmer og flere generationer. Og vi værdsætter de tætte faglige og venskabelige relationer, vi har med hinanden – og ikke mindst med vores kunder.',
  },
  friendsBody:
    'På BOCCA arbejder vi sammen. Alt vi producerer er et resultat af mange dygtige menneskers indsats. Vi samler de rette mennesker omkring opgaven og trækker på et netværk af selvstændige specialister og bureauer, der supplerer vores egne kompetencer. Det er dem, vi kalder vores friends. Vi arbejder sammen om opgaver, når det giver mening og vi gør brug af hinandens viden og netværk.',
  teamHeading: 'Medarbejdere',
  employees: [],
};

export async function getAboutPage(): Promise<AboutPage> {
  if (!sanityClient) return fallbackAboutPage;

  const result =
    await sanityClient.fetch<AboutPageQueryResult>(ABOUT_PAGE_QUERY);
  const page = result.page;
  const curatedEmployees = page?.employees?.filter(Boolean) || [];

  return {
    ...fallbackAboutPage,
    ...page,
    heading: page?.heading || fallbackAboutPage.heading,
    introduction: page?.introduction || fallbackAboutPage.introduction,
    middleStory: {
      ...fallbackAboutPage.middleStory,
      ...page?.middleStory,
    },
    finalStory: {
      ...fallbackAboutPage.finalStory,
      ...page?.finalStory,
    },
    friendsBody: page?.friendsBody || fallbackAboutPage.friendsBody,
    teamHeading: page?.teamHeading || fallbackAboutPage.teamHeading,
    employees: curatedEmployees.length
      ? curatedEmployees
      : result.allEmployees?.filter(Boolean) || [],
  };
}
