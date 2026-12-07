# Civic Influencer Portfolio

An editable, static portfolio prototype based on RMP’s Civic Influencer Fellowship. Jordan and the school bond work sample are fictional examples.

| To edit | Open |
| --- | --- |
| Fellow name, introduction, poem, essay, work sample, and fellowship support | `index.html` |
| Video storyboard captions | Edit the list items inside each `scene-transcript` in `index.html`. Add or remove scenes as needed. |
| Colors, type, spacing, and mobile layout | `styles.css` |
| Storyboard navigation | `portfolio.js` |

## Preview locally

Unzip the download and open `index.html` in your browser. Keep the HTML, CSS, and JavaScript files in the same folder. Refresh after saving an edit.

## Publish with GitHub Pages

1. Create a GitHub repository or open a repository where you intend to host this portfolio.
2. For a new standalone site, upload the extracted files directly to the repository root. Use **Add file → Upload files** and commit them to your publishing branch, such as `main`.
3. Open **Settings → Pages**. Under **Build and deployment**, choose **Deploy from a branch**, select your branch and **/ (root)**, then save.
4. When deployment finishes, open **Settings → Pages → Visit site**.
5. To add this to a site that already has a homepage, upload the three site files together in a new `civic-influencer-portfolio/` folder beneath that site's current publishing source. Keep that source setting and open the new subfolder from your site's URL.

[GitHub Pages publishing settings](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## Replace a storyboard with a real video

Save a fellow-approved video and its captions beside the three site files. Replace the corresponding `figure` with native video controls:

```html
<video controls preload="metadata" width="640" style="max-width: 100%; height: auto;">
  <source src="public-comment.mp4" type="video/mp4">
  <track kind="captions" src="public-comment-en.vtt" srclang="en" label="English" default>
</video>
```

Keep the fictional label until approved fellow content is ready for public use.
