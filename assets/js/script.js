document.addEventListener('DOMContentLoaded', () => {

    // ── FORMULAIRE DE CONTACT → WHATSAPP ──
    const contactForm = document.querySelector('.form-panel form');
    if (contactForm) {
        contactForm.addEventListener('submit', function (e) {
            e.preventDefault();

            const nom     = contactForm.querySelector('[name="nom"]').value.trim();
            const email   = contactForm.querySelector('[name="email"]').value.trim();
            const objet   = contactForm.querySelector('[name="objet"]').value.trim();
            const message = contactForm.querySelector('[name="message"]').value.trim();

            // Validation simple
            if (!nom || !email || !objet || !message) {
                showFormAlert('Veuillez remplir tous les champs.', 'danger');
                return;
            }

            // Bouton en état de chargement
            const btn = contactForm.querySelector('[type="submit"]');
            btn.disabled = true;
            btn.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i> Envoi en cours…';

            // Envoi via EmailJS
            emailjs.send('service_4en26db', 'template_wvfxied', {
                nom,
                email,
                objet,
                message
            })
            .then(() => {
                showFormAlert('Message envoyé avec succès ! Nous vous répondrons sous 24h.', 'success');
                contactForm.reset();
            })
            .catch((err) => {
                console.error('EmailJS error:', err);
                showFormAlert('Une erreur est survenue. Veuillez réessayer.', 'danger');
            })
            .finally(() => {
                btn.disabled = false;
                btn.innerHTML = '<i class="fas fa-paper-plane me-2"></i> Envoyer le message';
            });
        });
    }

    /**
     * Affiche un message d'alerte sous le formulaire.
     * @param {string} msg   - Texte à afficher
     * @param {'success'|'danger'|'warning'} type - Couleur Bootstrap
     */
    function showFormAlert(msg, type) {
        // Supprimer l'alerte précédente si elle existe
        const old = document.getElementById('form-alert');
        if (old) old.remove();

        const div = document.createElement('div');
        div.id        = 'form-alert';
        div.className = `alert alert-${type} mt-3`;
        div.role      = 'alert';
        div.textContent = msg;

        const btn = contactForm.querySelector('[type="submit"]');
        btn.insertAdjacentElement('afterend', div);

        // Disparaît automatiquement après 4 s (sauf succès)
        if (type !== 'success') setTimeout(() => div.remove(), 4000);
    }



    // ── BURGER MENU ──
    const burgerMenu = document.getElementById('burger-menu');
    const navLinks = document.querySelector('.nav-links');

    if (burgerMenu && navLinks) {
        burgerMenu.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            burgerMenu.classList.toggle('open');
        });

        document.querySelectorAll('.nav-item').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
                burgerMenu.classList.remove('open');
            });
        });
    }

    // ── ANIMATIONS AU SCROLL ──
    // Sélectionne TOUS les types d'éléments animés
    const animatedElements = document.querySelectorAll(
        '.fade-in, .reveal, .reveal-left, .reveal-right, .reveal-scale, .form-panel'
    );

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible', 'in');
                // On arrête d'observer une fois visible (performance)
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,      // 10% suffit — évite le blocage sur grands éléments
        rootMargin: '0px 0px -50px 0px'  // Se déclenche un peu avant le bord
    });

    animatedElements.forEach(el => observer.observe(el));

    // ── ÉLÉMENTS DÉJÀ VISIBLES AU CHARGEMENT (dans le viewport dès le départ) ──
    // Force la visibilité immédiate pour les éléments en haut de page (hero, etc.)
    animatedElements.forEach(el => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight) {
            el.classList.add('visible', 'in');
        }
    });

});