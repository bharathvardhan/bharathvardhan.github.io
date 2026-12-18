# Bharath Vardhan Reddy — Portfolio

Personal site styled as a dark, single-page portfolio. Content comes from Bharath’s resume. It is a static site: HTML, CSS, and JavaScript, with no build step.

## Preview locally

From this folder:

```bash
python3 -m http.server 8080
```

Open [http://localhost:8080](http://localhost:8080).

## Publish on GitHub Pages

Asset paths are relative, so the same files work for a user site or a project site.

1. Create a GitHub repository.
   - User site: name the repo `<username>.github.io`. It will be served at `https://<username>.github.io/`.
   - Project site: any repo name. It will be served at `https://<username>.github.io/<repo>/`.
2. Push this folder to the `main` branch.
3. In the repository, open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select branch `main` and folder `/ (root)`, then save.

GitHub will publish the site at the URL above after a minute or two. This folder includes `.nojekyll` so GitHub Pages serves the files as-is.

## What’s inside

- `index.html` — About, Resume, Portfolio, and Contact
- `assets/css/style.css` — layout and theme
- `assets/js/main.js` — tabs, project filter, project details, and the contact form
- `assets/images/bharath.jpg` — portrait
The contact form opens the visitor’s email app addressed to `ravulabharathvardhanreddy@gmail.com`. It does not need a server.

To add a GitHub profile icon, add another link in the social list in `index.html`.
