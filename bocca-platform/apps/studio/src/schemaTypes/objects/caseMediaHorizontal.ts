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
