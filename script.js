// --- 1. DÉFINITION DES QUESTIONS ET POINTS ---
const quizQuestions = [
    {
        id: 1,
        title: "Comment votre association gère-t-elle le fichier de ses adhérents ?",
        options: [
            { text: "Principalement sur papier ou dans des documents non partagés (Word/Excel locaux).", score: 1 },
            { text: "Dans un fichier Excel ou Google Sheet partagé entre les responsables.", score: 3 },
            { text: "Via un logiciel ou une plateforme de gestion d'adhérents (CRM associatif, HelloAsso, AssoConnect, etc.).", score: 5 }
        ]
    },
    {
        id: 2,
        title: "Votre association possède-t-elle un site web ?",
        options: [
            { text: "Non, notre présence se limite aux réseaux sociaux et à l'e-mail.", score: 1 },
            { text: "Oui, un site très basique, principalement pour afficher nos coordonnées.", score: 3 },
            { text: "Oui, un site régulièrement mis à jour qui permet l'adhésion, le don et l'inscription aux événements.", score: 5 }
        ]
    },
    {
        id: 3,
        title: "Comment organisez-vous le stockage et le partage de vos documents internes (statuts, PV, rapports) ?",
        options: [
            { text: "Sur des disques durs locaux ou des clés USB non synchronisées.", score: 1 },
            { text: "Nous utilisons un service de stockage dans le cloud (Google Drive, Dropbox, OneDrive) avec des accès définis.", score: 5 },
            { text: "Nous utilisons un serveur interne ou un intranet pour le partage.", score: 3 }
        ]
    },
    {
        id: 4,
        title: "Votre association propose-t-elle de faire des dons en ligne ?",
        options: [
            { text: "Non, seuls les chèques ou virements bancaires sont acceptés.", score: 1 },
            { text: "Oui, via une plateforme tierce générique (PayPal) ou un lien bancaire simple.", score: 3 },
            { text: "Oui, via une plateforme dédiée aux associations (HelloAsso, Alvarum, Leetchi) intégrée au site web.", score: 5 }
        ]
    },
    {
        id: 5,
        title: "À quelle fréquence et via quel outil votre association communique-t-elle sur les réseaux sociaux ?",
        options: [
            { text: "Rarement, et de manière improvisée par un membre qui a le temps.", score: 1 },
            { text: "Régulièrement (plusieurs fois par mois), en publiant manuellement les contenus.", score: 3 },
            { text: "Régulièrement et de manière planifiée à l'aide d'un outil de programmation (Buffer, Hootsuite, Meta Business Suite).", score: 5 }
        ]
    },
    {
        id: 6,
        title: "Votre association utilise-t-elle des outils de bureautique collaborative (édition de documents simultanée) ?",
        options: [
            { text: "Non, nous nous envoyons les documents par e-mail en pièces jointes.", score: 1 },
            { text: "De temps en temps, via Google Docs, Sheets ou Microsoft 365.", score: 3 },
            { text: "Oui, c'est l'outil standard pour la création et l'édition de tous nos documents (compte-rendus, budgets, etc.).", score: 5 }
        ]
    },
    {
        id: 7,
        title: "Comment se déroulent les réunions du Conseil d'Administration ou les Assemblées Générales ?",
        options: [
            { text: "Toujours en présentiel, sans outils de visioconférence ou de vote à distance.", score: 1 },
            { text: "Nous utilisons la visioconférence (Zoom, Meet, Teams) pour les réunions, mais le vote reste manuel ou par procuration.", score: 3 },
            { text: "Nous utilisons des plateformes de visioconférence et des outils de vote ou de consultation en ligne sécurisés.", score: 5 }
        ]
    },
    {
        id: 8,
        title: "Votre association utilise-t-elle une messagerie de groupe ou un outil de travail collaboratif dédié (Slack, Trello, Discord, Teams) ?",
        options: [
            { text: "Non, toutes les communications internes passent par e-mail et/ou SMS.", score: 1 },
            { text: "Oui, nous avons une messagerie instantanée (WhatsApp/Messenger) de groupe non officielle.", score: 3 },
            { text: "Oui, nous utilisons un outil professionnel comme Slack, Trello, Discord ou Teams pour organiser les projets et les discussions.", score: 5 }
        ]
    },
    {
        id: 9,
        title: "Votre association fait-elle de la publicité ou du contenu sponsorisé en ligne (Google Ads, Facebook/Instagram Ads, LinkedIn Ads) ?",
        options: [
            { text: "Jamais, nous nous concentrons uniquement sur la portée organique.", score: 1 },
            { text: "Ponctuellement, pour des événements majeurs ou des appels aux dons spécifiques.", score: 3 },
            { text: "Oui, nous avons un budget régulier et nous mesurons le retour sur investissement (ROI) de nos campagnes.", score: 5 }
        ]
    },
    {
        id: 10,
        title: "Utilisez-vous l'automatisation pour des tâches administratives (envoi automatique de reçus fiscaux, relances de cotisations) ?",
        options: [
            { text: "Non, nous gérons tout manuellement.", score: 1 },
            { text: "De manière limitée, par exemple l'envoi de la newsletter via un outil dédié.", score: 3 },
            { text: "Oui, nos plateformes (CRM, collecte de fonds) gèrent automatiquement les e-mails, les reçus et les relances.", score: 5 }
        ]
    },
    {
        id: 11,
        title: "Comment mesurez-vous l'impact de vos actions numériques (site web, e-mails, réseaux sociaux) ?",
        options: [
            { text: "Nous ne mesurons pas, nous nous basons sur des retours qualitatifs (commentaires, discussions).", score: 1 },
            { text: "Nous regardons les statistiques basiques (nombre de likes, de visites) mais sans analyse approfondie.", score: 3 },
            { text: "Nous utilisons des outils d'analyse (Google Analytics, statistiques e-mailing) pour mesurer la conversion et le ROI.", score: 5 }
        ]
    },
    {
        id: 12,
        title: "Votre association utilise-t-elle des outils de veille ou de curation pour se tenir informée des tendances de son secteur ?",
        options: [
            { text: "Non, nous nous informons par des lectures ponctuelles et des échanges avec d'autres acteurs.", score: 1 },
            { text: "De temps en temps, via des alertes Google ou des abonnements à des newsletters.", score: 3 },
            { text: "Oui, nous utilisons des outils dédiés (agrégateurs RSS, outils de veille médias sociaux) pour suivre activement l'actualité.", score: 5 }
        ]
    }
];

// --- 2. AFFICHAGE DES QUESTIONS DANS LE HTML ---
const quizForm = document.getElementById('digitalization-quiz');

function displayQuiz() {
    let htmlContent = '';
    quizQuestions.forEach((q, index) => {
        htmlContent += `
            <div class="question-block">
                <p class="question-title">Q${index + 1}. ${q.title}</p>
                <div class="options-group">
        `;
        q.options.forEach((opt, optIndex) => {
            // Utiliser le score comme valeur pour le calcul
            htmlContent += `
                <div class="answer-option">
                    <input type="radio" id="q${q.id}-opt${optIndex}" name="question${q.id}" value="${opt.score}" required>
                    <label for="q${q.id}-opt${optIndex}">${opt.text}</label>
                </div>
            `;
        });
        htmlContent += `
                </div>
            </div>
        `;
    });
    quizForm.innerHTML = htmlContent;
}

// --- 3. LOGIQUE DE CALCUL DU SCORE ET AFFICHAGE DES RÉSULTATS ---
function getLevel(score) {
    if (score >= 55) {
        return { 
            level: "Niveau 4 : Innovateur Numérique", 
            description: "Félicitations ! Votre association est à la pointe de la digitalisation. Vous utilisez le numérique comme un véritable levier stratégique. Votre défi : l'optimisation continue et l'innovation." 
        };
    } else if (score >= 40) {
        return { 
            level: "Niveau 3 : Acteur Connecté", 
            description: "Excellent ! Vous maîtrisez les outils clés et êtes bien organisé. Vous pouvez désormais vous concentrer sur l'analyse de données et l'automatisation avancée." 
        };
    } else if (score >= 25) {
        return { 
            level: "Niveau 2 : En Transition", 
            description: "Vous avez entamé votre mue numérique, mais l'intégration et l'automatisation de vos outils restent à consolider. De petits ajustements peuvent amener un gain d'efficacité majeur." 
        };
    } else {
        return { 
            level: "Niveau 1 : Traditionnel / Débutant", 
            description: "Vous utilisez le numérique pour l'essentiel, mais vous avez de nombreuses opportunités d'améliorer votre efficacité et votre portée grâce à des outils simples et abordables." 
        };
    }
}

function calculateScore() {
    const form = document.getElementById('digitalization-quiz');
    let totalScore = 0;
    let allAnswered = true;

    // Récupération des réponses
    quizQuestions.forEach(q => {
        // La méthode .elements est utilisée pour trouver tous les inputs nommés 'questionX'
        const selectedOption = form.elements[`question${q.id}`].value;
        if (selectedOption) {
            totalScore += parseInt(selectedOption, 10);
        } else {
            allAnswered = false;
        }
    });

    if (!allAnswered) {
        alert("Veuillez répondre à toutes les questions pour obtenir votre diagnostic.");
        return;
    }

    // Affichage des résultats
    const resultElement = document.getElementById('results');
    const levelData = getLevel(totalScore);

    document.getElementById('final-level').textContent = levelData.level;
    document.getElementById('score-details').innerHTML = `
        <p><strong>Votre score total :</strong> ${totalScore} / ${quizQuestions.length * 5}</p>
        <p>${levelData.description}</p>
    `;

    // Afficher la section des résultats avec animation
    resultElement.style.display = 'block';
    setTimeout(() => {
        resultElement.classList.remove('results-hidden');
    }, 10);

    // Scroll vers les résultats
    resultElement.scrollIntoView({ behavior: 'smooth' });
}

// Initialisation du Quiz au chargement de la page
document.addEventListener('DOMContentLoaded', displayQuiz);