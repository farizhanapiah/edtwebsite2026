import type { PreparedPost } from '@/lib/blog'

// Renders an uploaded post in the normal DOM, so its text is in the HTML that
// crawlers and AI tools read. Its CSS was scoped to the .edt-post wrapper and
// placed in its own cascade layer by prepareBlogHtml (lib/blog-html.ts), and
// the site's own CSS skips .edt-post, so neither can restyle the other.
export default function PostBody({ post }: { post: PreparedPost }) {
  return (
    <>
      {post.fontHrefs.map((href) => (
        <link key={href} rel="stylesheet" href={href} precedence="default" />
      ))}
      {post.documentCss && (
        <style href={`blog-post-${post.documentCss.length}`} precedence="default">
          {post.documentCss}
        </style>
      )}
      <div dangerouslySetInnerHTML={{ __html: post.html }} />
    </>
  )
}
