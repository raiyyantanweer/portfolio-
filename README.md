
    # Raiyyan Tanweer — Portfolio

    Personal portfolio website built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, and **Framer
    Motion**. Styled with a neo-brutalist cream/yellow editorial layout, dark mode, individual project write-up
    pages, and an interactive draggable desktop canvas.

    **Live site:** <https://portfolio-eta-sooty-jklmbdv2pu.vercel.app/>

    ---

    ## Features

    - **Main Portfolio (`/`)**: Sticky scroll-spy navbar, drifting square-grid hero, About section, brand-colored
    Toolbox, sticky Experience timeline, alternating device-framed Selected Work rows, Education & Certifications,
    and Contact band.
    - **Project Write-ups (`/work/[slug]`)**: Statically generated pages for **AQI Forecasting**, **Urban Air Quality
    Assistant**, **ForgeSense**, and **Everything Netflix Added**.
    - **Interactive Canvas (`/canvas`)**: Desktop-only (`>= 1024px`) pannable and zoomable desk with draggable cards,
    floating dock & toolbar, `localStorage` Notes, a Typing Test, and 14 site-wide light/dark theme palettes.
    - **No-Flash Theme Persistence & Accessibility**: Pre-hydration theme script, keyboard focus rings, skip links,
    reduced-motion support, and custom desktop dot cursor.
    - **Single Content Source**: All portfolio copy, links, experience, education, and project data live in
    `src/content/site.ts`.

    ---

    ## Tech Stack

    - **Framework:** Next.js 16 (App Router) + React 19 + TypeScript
    - **Styling:** Tailwind CSS v4 + CSS custom property design tokens
    - **Fonts:** Space Grotesk & JetBrains Mono (`next/font/google`)
    - **Motion & Icons:** Framer Motion, `react-icons`

    ---

    ## Running Locally

    ```bash
    npm install
    npm run dev
  Open http://localhost:3000 in your browser.
  Scripts

  • npm run dev — Start local development server
  • npm run build — Create optimized production build
  • npm run start — Serve production build
  • npm run lint — Run ESLint checks
  ──────
  Project Structure

    src/
      app/
        page.tsx              # Main single-page portfolio
        canvas/page.tsx       # Interactive draggable desk (/canvas)
        work/[slug]/page.tsx  # Static project write-up pages
        layout.tsx            # Fonts, metadata, no-flash theme script
      components/             # Section components, UI primitives, canvas desk
      content/
        site.ts               # All portfolio text, projects, links, and resume summary
        themes.ts             # Light & dark theme palettes
      styles/globals.css      # Design tokens, grid background, neo-brutalist utilities
    public/
      resume.pdf              # Printable 1-page resume PDF
      me.jpg                  # Profile photo
      work/                   # Project screenshots
      og.png                  # Open Graph preview image
  ──────
  Contact

  • Email: raiyyantanweer839@gmail.com
  • GitHub: https://github.com/raiyyantanweer
  • LinkedIn: https://linkedin.com/in/raiyyan-tanweer-12a84b395
