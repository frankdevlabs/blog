// sanity.config.js
import { defineConfig } from 'sanity'
import { structureTool } from 'sanity/structure'
import { dashboardTool, projectUsersWidget, projectInfoWidget } from '@sanity/dashboard'
import { netlifyWidget } from 'sanity-plugin-dashboard-widget-netlify'
import { schemaTypes } from './schemas'
import { documentListWidget } from 'sanity-plugin-dashboard-widget-document-list'
import { codeInput } from '@sanity/code-input'
import DossierPreview from './components/DossierPreview'

import {
  MdSettings,
  MdPerson,
  MdDescription,
  MdLocalOffer,
  MdFolder,
  MdGavel,
  MdMenuBook,
  MdRateReview,
} from 'react-icons/md'

export const projectId = process.env.SANITY_STUDIO_PROJECT_ID
export const dataset = process.env.SANITY_STUDIO_DATASET

// Dossiers that have a draft. The Studio lists documents with drafts laid over the published
// versions, and then a draft carries the id of the published document: only `_originalId` still
// says it is a draft. `_id` covers a list that reads the raw documents.
const DOSSIERS_TO_REVIEW =
  '_type == "dossier" && (_id in path("drafts.**") || _originalId in path("drafts.**"))'
const DOSSIERS_TO_REVIEW_API_VERSION = '2025-02-19'

export default defineConfig({
  name: 'default',
  title: "Frank's Blog",
  projectId: projectId,
  dataset: dataset,
  basePath: '/', // URL path to the studio when deployed
  plugins: [
    structureTool({
      name: 'desk',
      title: 'Desk',
      // A dossier has a second tab that shows the page as the website will show it
      defaultDocumentNode: (S, { schemaType }) =>
        schemaType === 'dossier'
          ? S.document().views([
              S.view.form(),
              S.view.component(DossierPreview).title('Voorvertoning'),
            ])
          : S.document(),
      structure: (S) =>
        S.list()
          .title('Content')
          .items([
            S.listItem()
              .title('Settings')
              .icon(MdSettings)
              .child(
                S.editor().id('siteSettings').schemaType('siteSettings').documentId('siteSettings'),
              ),
            S.divider(),
            S.listItem()
              .title('Blog posts')
              .icon(MdDescription)
              .schemaType('post')
              .child(S.documentTypeList('post').title('Blog posts')),
            S.listItem()
              .title('Dossiers')
              .icon(MdGavel)
              .schemaType('dossier')
              .child(
                S.documentTypeList('dossier')
                  .title('Dossiers')
                  .defaultOrdering([{ field: 'order', direction: 'asc' }]),
              ),
            // Dossiers with changes that are not published yet: a new dossier, your own edits, or a
            // draft that the routine prepared from the tracker.
            S.listItem()
              .title('Te beoordelen')
              .icon(MdRateReview)
              .child(
                S.documentList()
                  .id('dossiersToReview')
                  .title('Te beoordelen')
                  .schemaType('dossier')
                  .apiVersion(DOSSIERS_TO_REVIEW_API_VERSION)
                  .filter(DOSSIERS_TO_REVIEW),
              ),
            S.listItem()
              .title('Begrippen')
              .icon(MdMenuBook)
              .schemaType('term')
              .child(
                S.documentTypeList('term')
                  .title('Begrippen')
                  .defaultOrdering([{ field: 'title', direction: 'asc' }]),
              ),
            S.listItem()
              .title('Pages')
              .icon(MdFolder)
              .schemaType('page')
              .child(S.documentTypeList('page').title('Pages')),
            S.listItem()
              .title('Authors')
              .icon(MdPerson)
              .schemaType('author')
              .child(S.documentTypeList('author').title('Authors')),
            S.listItem()
              .title('Categories')
              .icon(MdLocalOffer)
              .schemaType('category')
              .child(S.documentTypeList('category').title('Categories')),
            // `S.documentTypeListItems()` returns an array of all the document types
            // defined in schema.js. We filter out those that we have
            // defined the structure above.
            ...S.documentTypeListItems().filter(
              (listItem) =>
                !['category', 'author', 'post', 'page', 'siteSettings', 'dossier', 'term'].includes(
                  listItem.getId(),
                ),
            ),
          ]),
    }),
    codeInput(),
    dashboardTool({
      widgets: [
        netlifyWidget({
          title: 'Netlify sites',
          sites: [
            {
              title: 'Sanity Studio',
              apiId: process.env.SANITY_STUDIO_ADMIN_SITE_ID,
              buildHookId: process.env.SANITY_STUDIO_ADMIN_BUILD_HOOK_ID,
              name: process.env.SANITY_STUDIO_ADMIN_NAME,
              url: process.env.SANITY_STUDIO_ADMIN_URL,
            },
            {
              title: 'Blog Website',
              apiId: process.env.SANITY_STUDIO_BLOG_SITE_ID,
              buildHookId: process.env.SANITY_STUDIO_BLOG_BUILD_HOOK_ID,
              name: process.env.SANITY_STUDIO_BLOG_NAME,
              url: process.env.SANITY_STUDIO_BLOG_URL,
            },
          ],
        }),
        documentListWidget({
          title: 'Recent blogs',
          order: '_updatedAt desc',
          types: ['post'],
        }),
        projectUsersWidget({ title: 'Project users' }),
        projectInfoWidget({ title: 'Project info' }),
      ],
    }),
  ],
  schema: {
    types: schemaTypes,
  },
})
