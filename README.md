# ScaleNext Website

The ScaleNext website, adapted from the AFRIGROW Website 2.0 source. It preserves the original five routes, responsive layout, and supplied Tally form connections while carrying forward the venture strategy under the ScaleNext identity.

## Brand system
- Positioning: The Business Growth Infrastructure for Africa
- Midnight Navy: `#14243A`
- Electric Blue: `#3768E8`
- Warm Amber: `#F0A64A`
- Warm Ivory: `#F5F3EE`
- Logo assets: `public/scalenext-logo.png`, `public/scalenext-logo-white.png`, and `public/scalenext-icon.png`

## Pages
- Home
- About
- For Businesses (Tally: `Z9apAy`)
- For Consultants (Tally: `e5RdGO`)
- Contact (Tally: `xVYe8G`)

The site describes ScaleNext as developing and validating its model. It does not claim the service, matching, or proposed economics are already generally available or proven.

## UI and motion
shadcn/ui is configured with the project-local Button and Card components in `components/ui`. Sections and key cards reveal as they enter the viewport; users who prefer reduced motion see all content without animation.

## Local preview
Requires Node.js. Run `npm install`, then `npm run dev` and open the local URL shown by Next.js.

## Deployment
This is a source project. Connect it to the intended Git repository and hosting project when ready. Verify the deployment and embedded Tally forms after publishing. The intended domain recorded for the brand is ScaleNext.africa; its registration was not verified here.
