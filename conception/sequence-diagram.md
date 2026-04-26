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
