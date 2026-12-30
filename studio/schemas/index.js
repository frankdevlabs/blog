// document schemas
import author from './documents/author'
import category from './documents/category'
import post from './documents/post'
import siteSettings from './documents/siteSettings'
import page from './documents/page'
import dossier from './documents/dossier'
import term from './documents/term'

// Object types
import bodyPortableText from './objects/bodyPortableText'
import bioPortableText from './objects/bioPortableText'
import excerptPortableText from './objects/excerptPortableText'
import mainImage from './objects/mainImage'
import authorReference from './objects/authorReference'
import internalLinkReference from './objects/internalLinkReference'
import externalLinkReference from './objects/externalLinkReference'
import Footnote from './objects/note'
import codeSnippet from './objects/codeSnippet'
import dossierAudience from './objects/dossierAudience'
import dossierMoment from './objects/dossierMoment'
import dossierPosition from './objects/dossierPosition'
import dossierRouteSteps from './objects/dossierRouteSteps'
import dossierSource from './objects/dossierSource'
import dossierTopic from './objects/dossierTopic'
import dossierTracker from './objects/dossierTracker'

export const schemaTypes = [
  siteSettings,
  post,
  page,
  category,
  author,
  dossier,
  term,
  mainImage,
  externalLinkReference,
  internalLinkReference,
  Footnote,
  authorReference,
  bodyPortableText,
  bioPortableText,
  excerptPortableText,
  codeSnippet,
  dossierAudience,
  dossierMoment,
  dossierPosition,
  dossierRouteSteps,
  dossierSource,
  dossierTopic,
  dossierTracker,
]
