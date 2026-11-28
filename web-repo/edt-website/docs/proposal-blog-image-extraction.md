# Proposal: extract embedded images from blog posts (not built yet)

Status: **proposal, waiting for approval** (SEO brief, priority 4).

## Problem

Writers embed body photos as base64 `data:image/jpeg` URIs, so a post is one
self-contained `.html` file. That costs us in three ways:

- **Google Images can't index them.** A `data:` URI has no URL to index or link
  back to, so the photos never appear in image search, and AI tools can't cite them.
- **The HTML is heavy.** In "Why gamified brand activations beat traditional
  event booths", 282 KB of the 313 KB file is base64 images. Every visitor
  downloads all of it before the page can render, including the photos far
  below the fold (they can't be lazy-loaded), and none of it is cached
  separately between visits.
- **No resizing.** A phone gets the same 900 px image as a desktop.

## Approach

Writers keep uploading one HTML file. On save in `/admin/blog`
(`app/api/admin/blog/route.ts`, commit phase, when a new HTML file is uploaded):

1. Parse the HTML (`node-html-parser`, already a dependency) and find every
   `<img src="data:image/(jpeg|png|webp|gif|avif);base64,…">`. Base64 images in
   CSS `url()` and inline `<svg>` infographics are left as they are.
2. Decode each image. Name it by a hash of its content
   (`<post-id>/<upload-folder>/img-<sha256-12>.jpg`) so the same image is stored
   once, and upload it to the `blog` bucket next to the cover.
3. Rewrite `src` to the public storage URL. Keep `alt`, `width`, `height` and
   every other attribute, and add `loading="lazy"` and `decoding="async"`, except
   on the first image, which may be the largest element on screen.
4. Save the rewritten HTML as the post file, so pages serve the light version.
   The original upload can be kept as `original.html` for re-processing.
5. Old images are removed along with the old upload folder when the HTML is
   replaced or the post is deleted (same cleanup as the cover today).

Optional second step: serve the images through Supabase image transformations
(`/render/image/public/...?width=`) with a `srcset`, so phones get smaller
files. This needs Supabase Pro (image transformations are a paid feature);
`next/image` isn't an option here because the post HTML isn't React.

## Effort

About 1 day: extraction and upload (~0.5 day), cleanup and re-save of the 1
existing post with embedded images (~0.25 day), testing with before/after
screenshots (~0.25 day). `srcset` with transforms is about 0.5 day more.

## Risks

- **Body size on save.** The save step runs in a Vercel function, but the HTML
  is already uploaded straight to storage and downloaded server-side, so the
  4.5 MB request limit doesn't apply. Very large posts (dozens of photos) take
  a few seconds longer to save.
- **Visual change.** None expected: same image bytes, same attributes. Checked
  with the same screenshot comparison used for the light-DOM change.
- **Writer workflow.** Unchanged. Editing a post means re-uploading the original
  HTML, as today.
- **Image without width/height.** The first photo in the gamified post has no
  `width`/`height`, which causes layout shift. Extraction could add the real
  dimensions automatically (read from the JPEG header).
