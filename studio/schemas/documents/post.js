import { defineField, defineType } from 'sanity'
import { format, parseISO } from 'date-fns'

export default defineType({
  name: 'post',
  type: 'document',
  title: 'Blog BlogPost',
  fields: [
    defineField({
      name: 'title',
      type: 'string',
      title: 'Title',
      description: 'Titles should be catchy, descriptive, and not too long',
    }),
    defineField({
      name: 'slug',
      type: 'slug',
      title: 'Slug',
      description: 'Some frontends will require a slug to be set to be able to show the post',
      options: {
        source: 'title',
        maxLength: 96,
      },
    }),
    defineField({
      name: 'publishedAt',
      type: 'datetime',
      title: 'Published at',
      description: 'This can be used to schedule post for publishing',
    }),
    defineField({
      name: 'updatedAt',
      type: 'date',
      title: 'Laatst bijgewerkt',
      description:
        'The day you last revised the content of the post. The page shows it as "bijgewerkt op" and search engines read it. Leave it empty for a post you have not revised, and do not set it for a typo.',
    }),
    defineField({
      name: 'externalUrl',
      type: 'url',
      title: 'External URL',
      description: 'The URL of the post on the external website',
    }),
    defineField({
      name: 'mainImage',
      type: 'mainImage',
      title: 'Main image',
    }),
    defineField({
      name: 'excerpt',
      type: 'excerptPortableText',
      title: 'Excerpt',
      description:
        'This ends up on summary pages, on Google, when people share your post in social media.',
    }),
    defineField({
      name: 'authors',
      title: 'Authors',
      type: 'array',
      of: [
        {
          type: 'authorReference',
        },
      ],
    }),
    defineField({
      name: 'categories',
      type: 'array',
      title: 'Categories',
      description:
        'The homepage groups posts by the category titles AI, Privacyrecht, Cookies & advertenties and Server-side tagging. The first match counts.',
      of: [
        {
          type: 'reference',
          to: {
            type: 'category',
          },
        },
      ],
    }),
    defineField({
      name: 'keyPoints',
      type: 'array',
      title: 'In het kort',
      description:
        'Two to four points with the conclusion. They end up in a box above the article. Without points there is no box.',
      of: [{ type: 'string' }],
    }),
    defineField({
      name: 'intro',
      type: 'bodyPortableText',
      title: 'Introduction',
      description: 'This the introduction of the subject (in the band below the title)',
    }),
    defineField({
      name: 'body',
      type: 'bodyPortableText',
      title: 'Body',
    }),
  ],
  orderings: [
    {
      name: 'publishingDateAsc',
      title: 'Publishing date new–>old',
      by: [
        {
          field: 'publishedAt',
          direction: 'asc',
        },
        {
          field: 'title',
          direction: 'asc',
        },
      ],
    },
    {
      name: 'publishingDateDesc',
      title: 'Publishing date old->new',
      by: [
        {
          field: 'publishedAt',
          direction: 'desc',
        },
        {
          field: 'title',
          direction: 'asc',
        },
      ],
    },
  ],
  preview: {
    select: {
      title: 'title',
      publishedAt: 'publishedAt',
      slug: 'slug',
      media: 'mainImage',
    },
    prepare({ title = 'No title', publishedAt, slug = {}, media }) {
      const dateSegment = format(parseISO(publishedAt), 'yyyy/MM')
      const path = `/${dateSegment}/${slug.current}/`
      return {
        title,
        media,
        subtitle: publishedAt ? path : 'Missing publishing date',
      }
    },
  },
})
