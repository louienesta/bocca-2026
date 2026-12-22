import { defineField, defineType } from 'sanity';
import { caseBackgroundColorField } from './caseBackgroundColor';
import { caseMediaSpacingFields } from './caseMediaSpacing';

export const caseMediaHorizontal = defineType({
  name: 'caseMediaHorizontal',
  title: '3 medier – horisontal',
  type: 'object',
  fields: [
    caseBackgroundColorField('backgroundColor'),
    ...caseMediaSpacingFields,
    defineField({
      name: 'keepRowOnMobile',
      title: 'Behold tre medier på én række på mobil',
      description:
        'Når dette er slået fra, vises medierne under hinanden på mobil.',
      type: 'boolean',
      initialValue: false,
    }),
    defineField({
      name: 'portraitFormat',
      title: 'Mediernes format',
      type: 'string',
      initialValue: '3:4',
      options: {
        list: [
          { title: 'Stående (3:4)', value: '3:4' },
          { title: 'Mobilskærm (9:16)', value: '9:16' },
        ],
        layout: 'radio',
      },
    }),
    defineField({
      name: 'leftMedia',
      title: 'Venstre medie',
      type: 'media',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'centerMedia',
      title: 'Midterste medie',
      type: 'media',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'rightMedia',
      title: 'Højre medie',
      type: 'media',
      validation: (rule) => rule.required(),
    }),
  ],
  preview: {
    select: {
      mediaType: 'leftMedia.mediaType',
      image: 'leftMedia.image',
      posterImage: 'leftMedia.posterImage',
    },
    prepare({ mediaType, image, posterImage }) {
      return {
        title: '3 medier – horisontal',
        subtitle: 'Tre stående mediefelter i én række',
        media: mediaType === 'video' ? posterImage : image,
      };
    },
  },
});
