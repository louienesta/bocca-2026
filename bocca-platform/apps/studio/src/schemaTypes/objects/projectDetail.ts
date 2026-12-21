import { defineField, defineType } from 'sanity';

export const projectDetail = defineType({
  name: 'projectDetail',
  title: 'Projektdetalje',
  type: 'object',
  fields: [
    defineField({
      name: 'label',
      title: 'Betegnelse',
      description: 'Fx Kunde, Ydelser, ROI, Rækkevidde eller Resultat.',
      type: 'string',
      validation: (rule) => rule.required().max(40),
    }),
    defineField({
      name: 'value',
      title: 'Indhold',
      description:
        'Når betegnelsen er Ydelser: Skriv fx “Grafisk design”, tryk Enter, og skriv “Illustration” på næste linje. Sitet tilføjer automatisk de røde prikker mellem ydelserne.',
      type: 'text',
      rows: 4,
      validation: (rule) => rule.required().max(240),
    }),
  ],
  preview: {
    select: {
      title: 'label',
      subtitle: 'value',
    },
    prepare({ title, subtitle }) {
      return {
        title: title || 'Detalje uden betegnelse',
        subtitle: subtitle || 'Indhold mangler',
      };
    },
  },
});
