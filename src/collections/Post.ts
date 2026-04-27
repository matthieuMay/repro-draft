import { CollectionConfig } from "payload";

export const Post: CollectionConfig = {
    slug: 'post',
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
      drafts: {
        localizeStatus: true,
      },
    },
  };
  export default Post;
  