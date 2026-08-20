# Dev Portfolio

A single-page developer portfolio built with React + Vite. Coding-themed
terminal boot preloader, terminal-styled hero, a "now screening" theatre
reveal for projects, flip-card certifications, an autoplaying testimonials
carousel, a blog grid, and a small grey cat that wanders the bottom of the
page on its own schedule.

Every piece of content — your name, bio, skills, experience, projects, and
contact links — lives in **`src/data.json`**. Nothing personal is hardcoded
into the components; edit that one file and the whole site updates.

## Getting started

```bash
npm install
npm run dev
```

Open the local URL Vite prints (usually `http://localhost:5173`).

## Project structure

```
src/
  data.json             ← all site content — edit this to make it yours
  App.jsx               ← assembles the sections + preloader
  index.css             ← design tokens + all component styles
  components/
    Preloader.jsx        ← terminal boot-sequence loading screen
    Navbar.jsx
    Hero.jsx
    About.jsx
    Skills.jsx            ← click a tag to copy it
    Experience.jsx
    Education.jsx
    Certifications.jsx    ← click a card to flip it
    Projects.jsx          ← theatre-curtain project carousel
    Testimonials.jsx      ← autoplaying quote carousel
    Blog.jsx
    Contact.jsx
    Footer.jsx
    CatMascot.jsx          ← the wandering cat mascot
  hooks/
    useInView.js          ← scroll-reveal animations
    useActiveSection.js   ← highlights the active nav tab
```

## Customizing `data.json`

Every field maps directly to something on the page:

| Key | What it controls |
|---|---|
| `meta` | Your name, role, tagline, subline, location |
| `nav` | The tabs in the sticky nav bar |
| `about.paragraphs` | The about section copy |
| `skills.categories` | Skill groups, each with an `icon` (`code`, `laptop`, `cpu`, `terminal`) and a list of `items` |
| `experience` | Work history entries with `role`, `org`, `period`, `points` |
| `education` | Same shape as experience, for degrees |
| `activities` | Clubs/societies, each with an `icon` (`mic`, `award`) |
| `certifications` | Flip cards — `name`, `issuer`, `date`, `note`, optional `credentialUrl` |
| `projects` | The "now screening" carousel — `title`, `tag`, `tagline`, `description`, `tech[]`, `role`, optional `repo` (GitHub URL) and `demo` (live site URL) — omit or leave empty to hide that button |
| `testimonials` | Quote carousel — `quote`, `name`, `role` |
| `blog` | Post cards — `title`, `excerpt`, `date`, `tag`, optional `url` (omit to render a card with no link) |
| `contact` | Blurb + email/GitHub/LinkedIn shown in the contact section |
| `cat` | `enabled` toggles the mascot, `name` is used in its accessible label, `color` sets its fur |
| `preloader` | `enabled` toggles the boot-sequence loading screen, `lines` are the terminal lines it types out |

Add or remove projects, skill categories, or timeline entries freely — every
list in `data.json` maps to a loop in its component, so the layout adjusts
automatically.

## Wiring up the contact form (EmailJS)

The form validates input and shows a success state, but doesn't send email
until you connect a provider. The recommended approach is
[EmailJS](https://www.emailjs.com/docs/user-guide/pre-built-email-templates):

1. `npm install @emailjs/browser`
2. Create a service + template on the EmailJS dashboard.
3. Copy `.env.example` to `.env` and fill in your Service ID, Template ID,
   and Public Key. `.env` is already git-ignored — never commit real keys.
4. In `src/components/Contact.jsx`, uncomment the `emailjs.send(...)` block
   inside `submit()` and remove the placeholder `setSent(true)` timing if
   you want the success state to reflect the real send result.

## Deployment

Any static host works since this is a plain Vite build:

```bash
npm run build
```

This outputs a `dist/` folder you can deploy to:

- **Vercel** — `vercel deploy` or connect the GitHub repo in the dashboard.
- **Netlify** — drag-and-drop `dist/`, or connect the repo (build command
  `npm run build`, publish directory `dist`).
- **GitHub Pages** — push `dist/` to a `gh-pages` branch, or use the
  `gh-pages` npm package.

Remember to set your EmailJS environment variables in the host's dashboard
too — `.env` files aren't deployed with your code.

## Git workflow

Initialize the repo and commit incrementally as you build, rather than one
final upload:

```bash
git init
git add .
git commit -m "Scaffold Vite project and data-driven layout"
```

## Credits

Cat mascot idle/walk-cycle animation inspired by the running-fox loader on
the [SLIIT Mozilla Campus Club site](https://www.sliitmozilla.org/).
