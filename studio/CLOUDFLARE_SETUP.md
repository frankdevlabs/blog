# Cloudflare Pages Configuration for Sanity Studio

## Required Settings

Update your Cloudflare Pages project settings with these values:

### Build Configuration
- **Framework preset**: None
- **Build command**: `npm run build`
- **Build output directory**: `dist`
- **Root directory**: `studio`

### Environment Variables
Make sure these environment variables are set in Cloudflare Pages:
- `SANITY_STUDIO_PROJECT_ID`
- `SANITY_STUDIO_DATASET`
- `SANITY_DEPLOY_STUDIO_TOKEN` (for GraphQL deployment)
- Any other SANITY_STUDIO_* variables referenced in sanity.config.js

## Changes Made
- Updated `basePath` from `/production` to `/` so the studio is accessible at the root URL
- The studio will now be accessible at `https://adfs.franksblog.nl/` instead of `https://adfs.franksblog.nl/production/`

## Note
After updating the Cloudflare Pages settings and redeploying, your studio should be accessible without 404 errors.
