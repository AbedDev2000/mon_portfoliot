//----------------------------------------EFFET MACHINE A ECRIRE-------------------------------------------
// Declarationde la constante sous forme de tableau

const texts = ["Abed MALONGA","Administrateur Système et Réseaux", "Développeur Web & Mobile junior"];

// Determine la vitesse de defilement

let speed = 100;

// Sélection de l'élement html  ou va s'affiché le text

const textElements = document.querySelector(".typewritter-text");

//Sélection du 1er element de la liste
let textIndex = 0;
// initialisation de l'indice du caracter actuelement affiché dans le texten cours
let characterIndex = 0;

                                        //Déclaration de la fonction qui permet d'écrire 
                                        //le texte lettre par lettre


function typewritter() {
    if(characterIndex <texts[textIndex].length){
        //Ajout des caracters au texte affiché
        textElements.innerHTML += texts[textIndex].charAt(characterIndex);
        //Implémentation de l'indice du caracter
        characterIndex ++;
        // Relance la fontion après un certain delait
        setTimeout (typewritter, speed);
        
    }   //Efface le texte après une(1) seconde
    else{
        setTimeout(eraseText, 1000);

    }
            
}
                                // Définition de la Fonction qui éfface le text


function eraseText(){
    //Verifie si le texte affiché n'est pas vide
    if(textElements.innerHTML.length > 0){
        //Supprime le dernier caractère du text affiché
        textElements.innerHTML = textElements.innerHTML.slice(0, -1);
        //Relance la fonction après 50ms
        setTimeout(eraseText, 50);
    }       // passer au text suivant de la boucle et recommencer au premier
    else{
        textIndex = (textIndex +1) % texts.length;
        //On réinitialise l'index du caractère
        characterIndex = 0;

        //On relance l'éffet d'écriture après 50ms

        setTimeout(typewritter, 500);

    }
}   //Chargement de l'écriture une fois la page que la page est lancée
window.onload = typewritter;


// Menu Hamburger - Version simple et efficace
document.addEventListener('DOMContentLoaded', function() {
    
    // Éléments du DOM
    const hamburger = document.querySelector('.hamburger');
    const navbar = document.querySelector('.navbar');
    const navLinks = document.querySelectorAll('.navbar a');
    const header = document.querySelector('.header');
    
    // État du menu
    let isMenuOpen = false;
    
    // Fonction pour ouvrir/fermer le menu
    function toggleMenu() {
        isMenuOpen = !isMenuOpen;
        
        // Animation du hamburger
        hamburger.classList.toggle('active');
        
        // Affichage du menu
        navbar.classList.toggle('active');
        
        // Bloquer le défilement de la page quand le menu est ouvert
        document.body.style.overflow = isMenuOpen ? 'hidden' : '';
        
        // Accessibilité
        hamburger.setAttribute('aria-expanded', isMenuOpen);
    }
    
    // Fonction pour fermer le menu
    function closeMenu() {
        isMenuOpen = false;
        hamburger.classList.remove('active');
        navbar.classList.remove('active');
        document.body.style.overflow = '';
        hamburger.setAttribute('aria-expanded', 'false');
    }
    
    // Événement click sur le hamburger
    hamburger.addEventListener('click', function(e) {
        e.stopPropagation(); // Empêcher la propagation
        toggleMenu();
    });
    
    // Fermer le menu en cliquant sur les liens de navigation
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            // Si c'est un lien d'ancrage (#)
            if (this.getAttribute('href').startsWith('#')) {
                e.preventDefault();
                
                const targetId = this.getAttribute('href');
                const targetElement = document.querySelector(targetId);
                
                if (targetElement) {
                    // Fermer le menu
                    closeMenu();
                    
                    // Scroll doux vers la section cible
                    setTimeout(() => {
                        targetElement.scrollIntoView({
                            behavior: 'smooth',
                            block: 'start'
                        });
                    }, 300);
                }
            } else {
                // Pour les autres liens, simplement fermer le menu
                closeMenu();
            }
        });
    });
    
    // Fermer le menu en cliquant à l'extérieur
    document.addEventListener('click', function(e) {
        if (isMenuOpen && 
            !hamburger.contains(e.target) && 
            !navbar.contains(e.target)) {
            closeMenu();
        }
    });
    
    // Fermer le menu avec la touche Échap
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && isMenuOpen) {
            closeMenu();
            hamburger.focus(); // Retourner le focus sur le hamburger
        }
    });
    
    // Accessibilité
    hamburger.setAttribute('aria-label', 'Ouvrir le menu de navigation');
    hamburger.setAttribute('aria-controls', 'navigation-menu');
    hamburger.setAttribute('aria-expanded', 'false');
    
    // Gestion du redimensionnement de la fenêtre
    window.addEventListener('resize', function() {
        // Fermer le menu si on passe en mode desktop
        if (window.innerWidth > 768 && isMenuOpen) {
            closeMenu();
        }
    });
    
    console.log('✅ Menu hamburger initialisé avec succès !');
});

// Version alternative avec plus d'animations (optionnelle)
document.addEventListener('DOMContentLoaded', function() {
    
    const hamburger = document.querySelector('.hamburger');
    const navbar = document.querySelector('.navbar');
    const navLinks = document.querySelectorAll('.navbar a');
    
    let menuOpen = false;
    
    function toggleMenu() {
        menuOpen = !menuOpen;
        
        // Animation des barres du hamburger
        const spans = hamburger.querySelectorAll('span');
        if (menuOpen) {
            spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
            spans[1].style.opacity = '0';
            spans[2].style.transform = 'rotate(-45deg) translate(7px, -6px)';
        } else {
            spans[0].style.transform = 'none';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'none';
        }
        
        // Animation du menu
        if (menuOpen) {
            navbar.style.display = 'flex';
            setTimeout(() => {
                navbar.classList.add('active');
            }, 10);
        } else {
            navbar.classList.remove('active');
            setTimeout(() => {
                if (!menuOpen) {
                    navbar.style.display = 'none';
                }
            }, 300);
        }
        
        // Bloquer le défilement
        document.body.style.overflow = menuOpen ? 'hidden' : '';
    }
    
    hamburger.addEventListener('click', toggleMenu);
    
    // Fermer le menu au clic sur un lien
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (menuOpen) {
                toggleMenu();
            }
        });
    });
});

// Gestion des boutons "Voir plus"
document.addEventListener('DOMContentLoaded', function() {
    const voirPlusButtons = document.querySelectorAll('.voir-plus');
    
    voirPlusButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            const serviceBox = this.closest('.services-box');
            const serviceDetail = serviceBox.querySelector('.service-detail');
            
            // Basculer l'affichage du texte
            if (serviceDetail.style.display === 'none') {
                serviceDetail.style.display = 'block';
                this.textContent = 'Voir moins';
            } else {
                serviceDetail.style.display = 'none';
                this.textContent = 'Voir plus';
            }
        });
    });
});


document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.getElementById('contactForm');
    const submitBtn = document.getElementById('submitBtn');
    const btnText = submitBtn.querySelector('.btn-text');
    const loadingSpinner = submitBtn.querySelector('.loading-spinner');
    
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Afficher le loading
        btnText.style.display = 'none';
        loadingSpinner.style.display = 'block';
        submitBtn.disabled = true;
        
        // Envoyer les données via Fetch API
        fetch('send_email.php', {
            method: 'POST',
            body: new FormData(this)
        })
        .then(response => response.json())
        .then(data => {
            if (data.success) {
                showNotification(data.message, 'success');
                contactForm.reset();
            } else {
                showNotification(data.message, 'error');
            }
        })
        .catch(error => {
            console.error('Error:', error);
            showNotification('Erreur de connexion. Veuillez réessayer.', 'error');
        })
        .finally(() => {
            // Réinitialiser le bouton
            btnText.style.display = 'block';
            loadingSpinner.style.display = 'none';
            submitBtn.disabled = false;
        });
    });
});




// Gestion du menu déroulant de contact sur mobile
document.addEventListener('DOMContentLoaded', function() {
    const contactDropdown = document.querySelector('.contact-dropdown');
    
    if (contactDropdown && window.innerWidth <= 768) {
        const contactMainBtn = contactDropdown.querySelector('.contact-main-btn');
        const contactOptions = contactDropdown.querySelector('.contact-options');
        
        contactMainBtn.addEventListener('click', function(e) {
            e.preventDefault();
            contactOptions.classList.toggle('active');
        });
        
        // Fermer en cliquant à l'extérieur
        document.addEventListener('click', function(e) {
            if (!contactDropdown.contains(e.target)) {
                contactOptions.classList.remove('active');
            }
        });
    }
});



