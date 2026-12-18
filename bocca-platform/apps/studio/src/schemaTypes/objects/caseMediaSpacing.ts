import { defineField } from 'sanity';

export const caseMediaSpacingFields = [
  defineField({
    name: 'removeTopPadding',
    title: 'Fjern luft over blokken',
    type: 'boolean',
    initialValue: false,
  }),
  defineField({
    name: 'removeBottomPadding',
    title: 'Fjern luft under blokken',
    type: 'boolean',
    initialValue: false,
  }),
];
