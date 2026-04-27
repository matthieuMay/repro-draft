import { CollectionConfig } from "payload";

export const Guide: CollectionConfig = {
    slug: 'guide',
    fields: [
      {
        name: 'name',
        type: 'text',
        localized: true,
        required: true,
      },
      {
        name: 'title',
        type: 'text',
        localized: true,
        required: true,
      },
      {
        name: 'content',
        type: 'text',
        localized: true,
        required: true,
      },
    ],
    versions: {
      drafts: true,
    },
  };