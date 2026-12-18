import { defineField, defineType } from 'sanity';
import { caseBackgroundColorField } from './caseBackgroundColor';
import { caseTextColorField } from './caseTextColor';

export const caseQuote = defineType({
  name: 'caseQuote',
  title: 'Citat',
  type: 'object',
  fields: [
    caseBackgroundColorField('backgroundColor'),
    caseTextColorField(),
    defineField({
      name: 'quote',
      title: 'Citat',
      type: 'text',
      rows: 8,
      validation: (rule) => rule.required().max(1800),
    }),
    defineField({
      name: 'author',
      title: 'Navn',
      type: 'string',
      validation: (rule) => rule.required().max(100),
    }),
    defineField({
      name: 'authorRole',
      title: 'Stilling eller tilknytning',
      type: 'string',
      validation: (rule) => rule.max(120),
    }),
  ],
  preview: {
    select: { title: 'quote', subtitle: 'author' },
    prepare({ title, subtitle }) {
      return {
        title: title || 'Citat uden tekst',
        subtitle: subtitle || 'Citat',
      };
    },
  },
});
