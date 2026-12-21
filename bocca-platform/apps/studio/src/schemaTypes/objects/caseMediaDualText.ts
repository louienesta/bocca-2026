import { defineField, defineType } from 'sanity';
import { caseBackgroundColorField } from './caseBackgroundColor';
import { caseMediaSpacingFields } from './caseMediaSpacing';
import { caseTextColorField } from './caseTextColor';

const title = '2 medier + tekst';

export const caseMediaDualText = defineType({
  name: 'caseMediaDualText',
  title,
  type: 'object',
  fields: [
    caseBackgroundColorField('backgroundColor'),
    ...caseMediaSpacingFields,
    caseTextColorField(),
    defineField({
      name: 'leftMedia',
      title: 'Venstre medie · 1:1',
      type: 'media',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'rightMedia',
      title: 'Højre medie · 3:2',
      description: 'Overskrift og brødtekst vises under dette medie.',
      type: 'media',
      initialValue: { corner: 'top-right' },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'heading',
      title: 'Overskrift',
      type: 'headingText',
      validation: (rule) => rule.required().max(100),
    }),
    defineField({
      name: 'body',
      title: 'Brødtekst',
      type: 'text',
      rows: 6,
      validation: (rule) => rule.required().max(800),
    }),
  ],
  preview: {
    select: {
      heading: 'heading',
      image: 'leftMedia.image',
      poster: 'leftMedia.posterImage',
      mediaType: 'leftMedia.mediaType',
    },
    prepare({ heading, image, poster, mediaType }) {
      return {
        title: heading || title,
        subtitle: title,
        media: mediaType === 'video' ? poster : image,
      };
    },
  },
});
