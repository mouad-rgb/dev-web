function Footer() {
  return (
    <footer className="bg-base-200 text-base-content mt-auto">
      <div className="footer max-w-5xl mx-auto p-10 sm:footer-horizontal">
        <aside>
          <p className="text-xl font-bold">To-Do App</p>
          <p className="max-w-xs text-sm opacity-70">
            Gérez vos tâches efficacement avec style et simplicité.
          </p>
        </aside>

        <nav>
          <h6 className="footer-title">Liens utiles</h6>
          <a className="link link-hover">Accueil</a>
          <a className="link link-hover">À propos</a>
          <a className="link link-hover">Contact</a>
          <a className="link link-hover">Politique de confidentialité</a>
        </nav>

        <nav>
          <h6 className="footer-title">Ressources</h6>
          <a className="link link-hover">Documentation</a>
          <a className="link link-hover">FAQ</a>
          <a className="link link-hover">Blog</a>
        </nav>

        <nav>
          <h6 className="footer-title">Suivez-nous</h6>
          <div className="flex gap-4">
            <a href="https://github.com" target="_blank" rel="noreferrer" aria-label="GitHub" className="hover:text-primary transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.76 2.69 1.25 3.35.96.1-.74.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.62 1.59.23 2.76.11 3.05.74.81 1.18 1.83 1.18 3.09 0 4.42-2.7 5.4-5.27 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z" />
              </svg>
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" aria-label="LinkedIn" className="hover:text-primary transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zM7.119 20.452H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
            </a>
          </div>
        </nav>
      </div>

      <div className="border-t border-base-300 py-4 text-center text-xs opacity-70">
        © 2026 To-Do App. Tous droits réservés. Réalisé par KOOUZMANE Mouad.
      </div>
    </footer>
  );
}

export default Footer;