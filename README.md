# Projet de Validation d'Email

Ce projet est une simple application web qui fournit un service de validation d'email. Il est composé d'un backend en Node.js avec Express et d'un frontend en HTML/CSS/JavaScript.

## Fonctionnalités

-   **Validation d'email :** Un formulaire permet de soumettre un email pour validation.
-   **API de validation :** Une route POST `/validate` qui analyse l'email et renvoie un résultat au format JSON.
-   **Contraintes de validation :**
    -   L'email doit avoir un format valide.
    -   Le nom d'utilisateur (la partie avant le `@`) ne doit pas commencer par un chiffre.
-   **Interface utilisateur :** Une page web simple pour interagir avec le service sans rechargement de page.

## Technologies utilisées

-   **Backend :** Node.js, Express.js
-   **Frontend :** HTML, CSS, JavaScript (avec l'API Fetch)
-   **Tests :** Jest

## Installation

1.  Clonez ce dépôt sur votre machine locale.
2.  Assurez-vous d'avoir Node.js et npm installés.
3.  Ouvrez un terminal dans le répertoire du projet et installez les dépendances :

    ```bash
    npm install
    ```

## Utilisation

### Démarrer le serveur

Pour démarrer le serveur de développement, exécutez la commande suivante :

```bash
node server.js
```

Le serveur sera alors accessible à l'adresse [http://localhost:3000](http://localhost:3000).

### Utiliser l'application

Ouvrez votre navigateur et allez à l'adresse [http://localhost:3000](http://localhost:3000). Le formulaire de validation d'email s'affichera. Entrez un email et cliquez sur "Valider" pour voir le résultat.

## Lancer les tests

Pour exécuter la suite de tests avec Jest, utilisez la commande :

```bash
npm test
```

Les résultats des tests s'afficheront dans la console.

## Diagramme de Séquence

Voici un diagramme de séquence qui illustre le flux de validation d'un email :

```mermaid
sequenceDiagram
    participant User
    participant Browser (index.html)
    participant Server (server.js)
    participant Validator (validation_mail.js)

    User->>Browser (index.html): Saisit un email et clique sur "Valider"
    Browser (index.html)->>+Server (server.js): POST /validate (avec l'email en JSON)
    Server (server.js)->>+Validator (validation_mail.js): Appelle validateEmail(email)
    Validator (validation_mail.js)-->>-Server (server.js): Retourne le résultat de validation (isValid, message)
    Server (server.js)-->>-Browser (index.html): Réponse JSON { success: true, data: { ... } }
    Browser (index.html)->>User: Affiche le message de validation (succès ou erreur)
```
