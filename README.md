# Penguinbullshit

This is a home for little websites and experiments. Each site lives in its own folder inside `sites`. You can try changes on your computer first, then publish them on Cloudflare when you're ready.

You don't need to understand all the tools straight away. Most of the time, you'll just edit your files and run one command to see the result.

## Getting set up

Open the project in VS Code, then open a terminal with **Terminal → New Terminal**. Run the commands below from the project folder (the one containing `mise.toml` and `sites`). You can copy and paste them, one at a time.

1. Install [mise](https://mise.jdx.dev/getting-started.html), which manages the tools this project needs. Follow its [shell setup instructions](https://mise.jdx.dev/shell-setup.html) to activate it, then open a new terminal.
2. Set up the project tools and dependencies:

   ```sh
   mise trust
   mise install
   pnpm install
   ```

   `mise trust` tells mise you trust this project's configuration. `mise install` installs Node.js and pnpm; `pnpm install` installs the project's dependencies.

3. Sign in to Cloudflare:

   ```sh
   cf auth login
   ```

   Follow the prompts in your browser and sign in to the Cloudflare account you want to use for your sites.

You only need to do the initial setup once per computer. If the project's dependencies change later, run `pnpm install` again.

## Try a site on your computer

For the site in `sites/areyougay`, run:

```sh
mise run dev areyougay
```

The last part is the name of the site's folder. The command starts a local development server and prints an address, usually starting with `http://localhost:`. Open that address in your browser. As you save changes, the browser will usually update or reload automatically. This is a preview on your computer; it doesn't publish your changes.

Leave the terminal running while you work. To stop the server, click the terminal and press **Ctrl+C**. You can start it again whenever you like.

## Publish a site

When you're happy with your changes, run:

```sh
mise run deploy areyougay
```

Replace `areyougay` with your site's folder name. This builds the site (prepares its files for the web) and deploys it to Cloudflare Workers. Deployment updates the live site, so other people can see the changes. Look at the terminal output for the result and visit the site's address to check it.

Saving a file, committing it to Git, and deploying it are separate steps: saving changes your local copy, Git helps you keep and share a history, and deploying updates the live site.

## Where files go

Here's an example site:

```text
sites/
  my-site/
    cloudflare.config.ts  Cloudflare settings for this site
    index.html            The home page
    about.html            Another page
    style.css             Styles
    script.js             JavaScript
    images/
      penguin.jpg
    public/               Optional files copied as-is
```

The shared build finds HTML files in the site folder and its subfolders, so you can add pages such as `about.html` and link to them with `<a href="./about.html">About</a>`. `index.html` is the usual home page. The `public` folder is for assets, not HTML pages to be processed as pages.

CSS, JavaScript and images are picked up when a page refers to them. For example, in `index.html`:

```html
<link rel="stylesheet" href="./style.css">
<script type="module" src="./script.js"></script>
<img src="./images/penguin.jpg" alt="A penguin">
```

Paths are relative to the HTML file they're written in. Check spelling and capital letters if a file doesn't appear. You can also put assets in `public` to copy them as-is: for example, `public/icon.png` is available at `/icon.png`.

## Make a new site

1. Create a folder inside `sites`, such as `sites/my-site`. A short lowercase name with hyphens is easy to type.
2. Add an `index.html` file. Start small: even a heading and a paragraph are enough to try it out.
3. Add `cloudflare.config.ts` in the same folder. You can copy the one from `sites/areyougay` as a starting point, but give the Worker a **different name** and remove its `domains` line unless you have a domain set up for your new site. Ask for help with the Cloudflare account or domain if needed.
4. Run `mise run dev my-site` to preview it, then `mise run deploy my-site` when you're ready to publish. Use your actual folder name in both commands.

## If something goes wrong

- **`mise` isn't recognised:** check that mise is installed, then reopen the terminal. See the [mise installation guide](https://mise.jdx.dev/installing-mise.html) if it still doesn't work.
- **A command can't find a site:** check that you're in the repository folder and that the name after `dev` or `deploy` matches the folder inside `sites` exactly. You don't need to type `sites/` before the name.
- **A tool or package is missing:** run `mise install`, then `pnpm install` from the project folder. If `pnpm` or `cf` isn't recognised, check that [mise is activated in your shell](https://mise.jdx.dev/shell-setup.html) and open a new terminal.
- **Cloudflare login or deployment fails:** try `cf auth login` again, and check that you're signed in to the right account. Read the error message: it often points to the setting or permission that needs attention.
- **The browser doesn't show your changes:** save the file, check you're looking at the local address printed by the dev server, and refresh the page. Local changes won't appear on the live site until you deploy.
- **A page, image, or stylesheet is missing:** check the link or file path, spelling, and capital letters. Paths are relative to the file containing the link.

It's completely normal to run into errors while learning. If you're stuck, share the command you ran and the error message with a friend; those two things are usually a great starting point.
