import { defineArrayMember, defineField, defineType } from 'sanity';

const initialTeaser = {
  heading: 'Mød BOCCA',
  body: 'Vi hjælper vores kunder med at finde og fortælle deres historier. De bedste løsninger skaber vi sammen – i tætte og ærlige samarbejder.',
  buttonLabel: 'Mød os',
};

export const aboutPage = defineType({
  name: 'aboutPage',
  title: 'Mød BOCCA',
  type: 'document',
  groups: [
    { name: 'content', title: 'Indhold', default: true },
    { name: 'teaser', title: 'Teaser' },
    { name: 'team', title: 'Medarbejdere' },
    { name: 'partners', title: 'Samarbejdspartnere' },
    { name: 'seo', title: 'SEO' },
  ],
  initialValue: {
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
    teaser: initialTeaser,
    teamHeading: 'Medarbejdere',
  },
  fields: [
    defineField({
      name: 'heading',
      title: 'Sidens overskrift',
      type: 'headingText',
      group: 'content',
      validation: (rule) => rule.required().max(80),
    }),
    defineField({
      name: 'introduction',
      title: 'Introduktion',
      type: 'text',
      rows: 3,
      group: 'content',
      validation: (rule) => rule.required().max(400),
    }),
    defineField({
      // Keep the existing field path so any saved media is retained.
      name: 'firstStory',
      title: 'Medie i sidens topsektion',
      type: 'object',
      group: 'content',
      fields: [
        defineField({
          name: 'heading',
          title: 'Overskrift',
          type: 'headingText',
          hidden: true,
        }),
        defineField({
          name: 'body',
          title: 'Tekst',
          type: 'text',
          hidden: true,
        }),
        defineField({
          name: 'media',
          title: 'Billede eller video · 3:2',
          type: 'media',
          initialValue: null,
          description: 'Hvis feltet er tomt, vises prototypens billede.',
        }),
      ],
    }),
    defineField({
      name: 'middleStory',
      title: 'Første fortælling · to medier og tekst',
      type: 'object',
      group: 'content',
      fields: [
        defineField({
          name: 'leftMedia',
          title: 'Venstre medie · 1:1',
          type: 'media',
          initialValue: null,
          description: 'Hvis feltet er tomt, vises prototypens billede.',
        }),
        defineField({
          name: 'rightMedia',
          title: 'Højre medie · 3:2',
          type: 'media',
          initialValue: null,
          description: 'Hvis feltet er tomt, vises prototypens billede.',
        }),
        defineField({
          name: 'heading',
          title: 'Overskrift',
          type: 'headingText',
          validation: (rule) => rule.required().max(100),
        }),
        defineField({
          name: 'body',
          title: 'Tekst',
          type: 'text',
          rows: 5,
          validation: (rule) => rule.required(),
        }),
      ],
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'finalStory',
      title: 'Sidste fortælling · tekst og billede',
      type: 'object',
      group: 'content',
      fields: [
        defineField({
          name: 'heading',
          title: 'Overskrift',
          type: 'headingText',
          validation: (rule) => rule.required().max(100),
        }),
        defineField({
          name: 'body',
          title: 'Tekst',
          type: 'text',
          rows: 5,
          validation: (rule) => rule.required(),
        }),
        defineField({
          name: 'media',
          title: 'Billede eller video · 3:2',
          type: 'media',
          initialValue: null,
          description: 'Hvis feltet er tomt, vises prototypens billede.',
        }),
      ],
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'friendsBody',
      title: 'BOCCA & Friends · tekst',
      type: 'text',
      rows: 8,
      group: 'content',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'partnerSection',
      title: 'Samarbejdspartnere',
      description:
        'Vises under BOCCA & Friends. Du kan trække profilerne i den ønskede rækkefølge.',
      group: 'partners',
      type: 'object',
      fields: [
        defineField({
          name: 'heading',
          title: 'Overskrift',
          description: 'Hvis feltet er tomt, bruges “Samarbejdspartnere”.',
          type: 'headingText',
          validation: (rule) => rule.max(80),
        }),
        defineField({
          name: 'introduction',
          title: 'Introduktion (valgfri)',
          type: 'text',
          rows: 3,
          validation: (rule) => rule.max(400),
        }),
        defineField({
          name: 'entries',
          title: 'Partnerprofiler',
          type: 'array',
          of: [
            defineArrayMember({
              name: 'partnerProfile',
              title: 'Partnerprofil',
              type: 'object',
              fields: [
                defineField({
                  name: 'name',
                  title: 'Navn',
                  type: 'string',
                  validation: (rule) => rule.required().min(1).max(100),
                }),
                defineField({
                  name: 'description',
                  title: 'Kort beskrivelse',
                  type: 'text',
                  rows: 4,
                  validation: (rule) => rule.required().min(1).max(600),
                }),
                defineField({
                  name: 'website',
                  title: 'Hjemmeside (valgfri)',
                  type: 'url',
                  validation: (rule) => rule.uri({ scheme: ['http', 'https'] }),
                }),
              ],
              preview: { select: { title: 'name', subtitle: 'description' } },
            }),
          ],
        }),
      ],
    }),
    defineField({
      name: 'teaser',
      title: 'Mød BOCCA-teaser',
      description:
        'Samme sektion vises på forsiden og efter alle cases på cases-oversigten.',
      type: 'object',
      group: 'teaser',
      initialValue: initialTeaser,
      fields: [
        defineField({
          name: 'heading',
          title: 'Overskrift',
          type: 'headingText',
          validation: (rule) => rule.required().max(80),
        }),
        defineField({
          name: 'body',
          title: 'Tekst',
          type: 'text',
          rows: 3,
          validation: (rule) => rule.required().max(400),
        }),
        defineField({
          name: 'buttonLabel',
          title: 'Knaptekst',
          description: 'Knappen fører til Mød BOCCA-siden.',
          type: 'string',
          validation: (rule) => rule.required().max(40),
        }),
        defineField({
          name: 'leftMedia',
          title: 'Venstre medie · 1:1',
          hidden: true,
          type: 'media',
        }),
        defineField({
          name: 'rightMedia',
          title: 'Teasermedie · 3:2',
          description: 'Hvis feltet er tomt, vises prototypens billede.',
          type: 'media',
          initialValue: null,
        }),
      ],
    }),
    defineField({
      name: 'teamHeading',
      title: 'Overskrift til medarbejdere',
      type: 'headingText',
      group: 'team',
      validation: (rule) => rule.required().max(80),
    }),
    defineField({
      name: 'employees',
      title: 'Medarbejdere',
      description:
        'Vælg, hvem der skal vises. Hvis listen er tom, vises alle publicerede medarbejdere. Medarbejdere vises alfabetisk efter det fulde navn.',
      type: 'array',
      group: 'team',
      of: [
        defineArrayMember({ type: 'reference', to: [{ type: 'employee' }] }),
      ],
      validation: (rule) => rule.unique(),
    }),
    defineField({
      name: 'seo',
      title: 'SEO-overskrivning',
      description:
        'Valgfrit. Hvis feltet er tomt, bruges sidens overskrift og introduktion.',
      type: 'seo',
      group: 'seo',
    }),
  ],
  preview: {
    prepare() {
      return { title: 'Mød BOCCA' };
    },
  },
});
