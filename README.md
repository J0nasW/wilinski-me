# wilinski.me

Personal portfolio website for Jonas Wilinski - Researcher, Developer & Founder.

## Tech Stack

- **Framework:** [Astro 7](https://astro.build/) (Static Site Generation)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/)
- **Internationalization:** English & German (prefix-based routing)
- **Math Rendering:** KaTeX via remark-math & rehype-katex
- **Deployment:** Docker + nginx (optimized for Coolify)

## Project Structure

```
/
├── public/
│   ├── assets/img/       # Images and logos
│   └── assets/pdf/       # Publication PDFs
├── src/
│   ├── components/       # Astro components
│   │   ├── layout/       # Navigation, Menu
│   │   ├── sections/     # Hero, CTA, Featured
│   │   └── ui/           # Badge, Button, ImageLabel
│   ├── content/
│   │   ├── blog/en/      # English blog posts
│   │   └── publications/ # Research publications
│   ├── i18n/             # Translations (en.json, de.json)
│   ├── layouts/          # Page layouts
│   └── pages/
│       └── [lang]/       # Localized pages (en/de)
├── Dockerfile            # Production build config
└── package.json
```

## Development

```bash
# Install dependencies
npm install

# Start dev server (localhost:4321)
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## CV data

CV, projects, publications, profile links and the contact card come from a
separate private repo, **career-jw**. It also builds the
application letters and the CVs with phone and photo, which never come here.

    cd ../career-jw && npm run export

writes `src/data/career.generated.ts`, `src/content/publications/*.md` and
`public/jonas-wilinski-cv.pdf` / `jonas-wilinski-lebenslauf.pdf`. Don't edit
those files here; change the YAML in career-jw, export, then commit here.

## Deployment

The project includes a Dockerfile for containerized deployment:

```bash
# Build Docker image
docker build -t wilinski-me .

# Run container
docker run -p 80:80 wilinski-me
```

For Coolify: Connect your GitHub repository and Coolify will auto-detect the Dockerfile.

## Pages

- `/` - Redirects to `/en/`
- `/en/` or `/de/` - Homepage
- `/en/blog/` or `/de/blog/` - Blog listing
- `/en/publications/` - Research publications
- `/en/cv/` - Professional experience
- `/en/contact/` - Contact information
- `/en/impressum/` - Legal notice

## License

All rights reserved.
