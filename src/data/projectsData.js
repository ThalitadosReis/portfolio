const projects = [
  {
    title: "Brew Commerce",
    description: {
      en: "Coffee e-commerce platform built with Next.js, custom JWT authentication, and MongoDB. Ships a marketing site, a full shopping experience with Stripe checkout, and a protected admin console for managing products and orders.",
      de: "Kaffee-E-Commerce-Plattform, entwickelt mit Next.js, eigener JWT-Authentifizierung und MongoDB. Beinhaltet eine Marketing-Site, ein vollständiges Einkaufserlebnis mit Stripe-Checkout und einen geschützten Admin-Bereich für Produkte und Bestellungen.",
    },
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "JWT Auth",
      "MongoDB",
      "Mongoose",
      "Tailwind CSS",
      "Stripe",
      "Nodemailer",
    ],
    gitUrl: "https://github.com/ThalitadosReis/brew-commerce",
    previewUrl: "https://brew-commerce.vercel.app/",
    image: "/projects/brewcommerce.webp",
    thumb: "/projects/brewcommerce-thumb.webp", // small crop for the hero index
    caseStudy: {
      en: [
        {
          label: "Scope",
          text: "A storefront, the full shopping flow and an admin console in one app.",
        },
        {
          label: "Shopping",
          text: "Product catalog with search and filters, product pages with a size selector and similar products, a cart, Stripe checkout and a confirmation page.",
        },
        {
          label: "Admin",
          text: "A protected console to manage orders and products, behind custom JWT authentication with bcryptjs. A seed script creates the admin account and sample products.",
        },
        {
          label: "Details",
          text: "Contact form delivered by Nodemailer, brand pages (home, about, contact), Tailwind CSS with Framer Motion, live on Vercel.",
        },
        {
          label: "Challenge",
          text: "Building the admin console was the toughest part, because I had never worked on a project this big before.",
        },
      ],
      de: [
        {
          label: "Umfang",
          text: "Ein Shop, der komplette Einkaufsablauf und ein Admin-Bereich in einer App.",
        },
        {
          label: "Einkauf",
          text: "Produktkatalog mit Suche und Filtern, Produktseiten mit Grössenauswahl und ähnlichen Produkten, Warenkorb, Stripe-Checkout und Bestätigungsseite.",
        },
        {
          label: "Admin",
          text: "Ein geschützter Bereich zum Verwalten von Bestellungen und Produkten, abgesichert mit eigener JWT-Authentifizierung und bcryptjs. Ein Seed-Skript legt den Admin-Account und Beispielprodukte an.",
        },
        {
          label: "Details",
          text: "Kontaktformular über Nodemailer, Markenseiten (Start, Über uns, Kontakt), Tailwind CSS mit Framer Motion, live auf Vercel.",
        },
        {
          label: "Herausforderung",
          text: "Der Admin-Bereich war die grösste Hürde, denn ich hatte noch nie ein Projekt dieser Grösse umgesetzt.",
        },
      ],
    },
  },
  {
    title: "BoldBrew Café",
    description: {
      en: "Reusable cafe website template with a drag-and-drop admin panel for managing and persisting menu items via MongoDB. Contact emails are handled by Netlify Functions in production and an Express server locally, making it easy to clone and deploy.",
      de: "Wiederverwendbares Café-Website-Template mit einem Drag-and-Drop-Adminbereich zum Verwalten und Speichern von Menüeinträgen über MongoDB. Kontakt-E-Mails werden in der Produktion über Netlify Functions und lokal über einen Express-Server verarbeitet.",
    },
    technologies: [
      "React",
      "Tailwind CSS",
      "DnD Kit",
      "Nodemailer",
      "Express",
      "MongoDB",
    ],
    gitUrl: "https://github.com/ThalitadosReis/cafe-template",
    previewUrl: "https://boldbrew-cafe.netlify.app/",
    image: "/projects/boldbrew.webp",
    thumb: "/projects/boldbrew-thumb.webp", // small crop for the hero index
    caseStudy: {
      en: [
        {
          label: "Scope",
          text: "A cafe website template in React, Vite and Tailwind CSS: marketing pages, a dynamic menu page, a contact flow and an admin page, with multilingual content.",
        },
        {
          label: "Menu",
          text: "The menu lives in MongoDB and is loaded through an API. The admin page edits sections and items with drag-and-drop reordering and save or reset controls.",
        },
        {
          label: "Backend",
          text: "One set of endpoints, two runtimes: an Express server for local development and Netlify Functions in production.",
        },
        {
          label: "Details",
          text: "Contact inquiries are delivered by Nodemailer, a seed script fills MongoDB with the default menu, and the project is set up to clone, configure and deploy on Netlify.",
        },
      ],
      de: [
        {
          label: "Umfang",
          text: "Ein Café-Website-Template mit React, Vite und Tailwind CSS: Marketing-Seiten, eine dynamische Menüseite, ein Kontaktablauf und ein Admin-Bereich, mit mehrsprachigen Inhalten.",
        },
        {
          label: "Menü",
          text: "Das Menü liegt in MongoDB und wird über eine API geladen. Der Admin-Bereich bearbeitet Rubriken und Einträge mit Drag-and-Drop-Sortierung sowie Speichern und Zurücksetzen.",
        },
        {
          label: "Backend",
          text: "Ein Satz Endpunkte, zwei Laufzeiten: ein Express-Server für die lokale Entwicklung und Netlify Functions in der Produktion.",
        },
        {
          label: "Details",
          text: "Kontaktanfragen werden über Nodemailer zugestellt, ein Seed-Skript befüllt MongoDB mit dem Standardmenü, und das Projekt lässt sich auf Netlify klonen, konfigurieren und deployen.",
        },
      ],
    },
  },
  {
    title: "Studienplanung",
    description: {
      en: "Command-line study planner for FHNW Business Information Technology students, built in Python as a team of three. You pick a specialisation and 12 ECTS of electives, see the whole degree plan and your progress towards 180 ECTS, and save the plan to a file. My part: choosing the specialisation and electives, and changing the plan.",
      de: "Kommandozeilen-Studienplaner für Studierende der Business Information Technology an der FHNW, in Python im Dreierteam entwickelt. Man wählt eine Vertiefung und 12 ECTS Wahlmodule, sieht den gesamten Studienplan samt Fortschritt Richtung 180 ECTS und speichert den Plan in einer Datei. Mein Teil: die Wahl von Vertiefung und Wahlmodulen sowie das Ändern des Plans.",
    },
    technologies: ["Python", "CLI", "JSON", "unittest", "Git"],
    gitUrl: "https://github.com/zhurigo/studienplanung",
  },
  {
    title: "Maison Salon",
    description: {
      en: "Salon website template with a service overview, booking request form, and email delivery via Express and Nodemailer. Includes legal pages for compliance-ready deployments and a clean multi-page React structure ready to customize and ship.",
      de: "Salon-Website-Template mit Leistungsübersicht, Buchungsanfrageformular und E-Mail-Versand über Express und Nodemailer. Enthält rechtskonforme Seiten wie Impressum und Datenschutz sowie eine klare mehrseitige React-Struktur.",
    },
    technologies: ["React", "Tailwind CSS", "Express", "Nodemailer"],
    gitUrl: "https://github.com/ThalitadosReis/salon-template",
    previewUrl: "https://maison-salon.netlify.app/",
    image: "/projects/maison.webp",
    thumb: "/projects/maison-thumb.webp", // small crop for the hero index
  },
  {
    title: "Physio+",
    description: {
      en: "Responsive website for a physiotherapy clinic with a service overview, interactive booking form with date and time selection, FAQ section, and email handling for appointment and contact requests.",
      de: "Responsive Website für eine Physiotherapiepraxis mit Leistungsübersicht, interaktivem Buchungsformular mit Datums- und Uhrzeitauswahl, FAQ-Bereich und E-Mail-Verarbeitung für Termin- und Kontaktanfragen.",
    },
    technologies: [
      "React",
      "React Router",
      "Tailwind CSS",
      "Netlify Functions",
      "Express",
      "Nodemailer",
    ],
    gitUrl: "https://github.com/ThalitadosReis/physio-website",
    previewUrl: "https://physioplus-web.netlify.app/",
    image: "/projects/physio.webp",
  },
  {
    title: "Brewtopia Café",
    description: {
      en: "Marketing website for a coffee brand featuring a homepage, interactive menu, and contact section. Built as a clean React SPA with modular components, Tailwind CSS styling, and Vite for fast builds and easy deployment.",
      de: "Marketing-Website für eine Kaffeemarke mit Startseite, interaktivem Menü und Kontaktbereich. Als sauberes React-SPA mit modularen Komponenten, Tailwind-CSS-Styling und Vite für schnelle Builds und einfaches Deployment entwickelt.",
    },
    technologies: ["React", "Tailwind CSS", "JavaScript"],
    gitUrl: "https://github.com/ThalitadosReis/cafe-website",
    previewUrl: "https://brewtopiacafe.netlify.app/",
    image: "/projects/brewtopia.webp",
  },
  {
    title: "Moonlight",
    description: {
      en: "Full-stack event discovery platform built with the MERN stack for browsing, promoting, and attending concerts, festivals, and workshops. Features real-time interactions via Socket.io, developed as the capstone project for Ironhack's Web Development Bootcamp.",
      de: "Full-Stack-Event-Plattform auf Basis des MERN-Stacks zum Entdecken, Bewerben und Besuchen von Konzerten, Festivals und Workshops. Mit Echtzeit-Interaktionen über Socket.io, entwickelt als Abschlussprojekt des Ironhack Web Development Bootcamps.",
    },
    technologies: ["React", "Node.js", "MongoDB", "Express", "Socket.io"],
    gitUrl:
      "https://github.com/JoTa-Events/moonlight-client?tab=readme-ov-file",
  },
];

export function getLocalizedProjects(language = "en") {
  const locale = language?.startsWith("de") ? "de" : "en";

  return projects.map((project) => ({
    ...project,
    description: project.description[locale],
    caseStudy: project.caseStudy?.[locale],
  }));
}

// first sentence of a description, used for one-line summaries
export function firstSentence(text) {
  return text.split(/(?<=[.!?])\s/)[0];
}
