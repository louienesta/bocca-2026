import { defineType } from 'sanity';

export const headingText = defineType({
  name: 'headingText',
  title: 'Overskrift',
  type: 'text',
  rows: 2,
  description: 'Tryk Enter for at indsætte et linjeskift. Skriv ikke HTML.',
});
