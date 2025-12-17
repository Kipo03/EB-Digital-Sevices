# Configuration de l'envoi d'emails automatique

## ✅ Le système est déjà configuré !

Votre formulaire de contact envoie maintenant automatiquement les messages vers : **idrissessofi10@gmail.com**

## 🎯 Comment ça fonctionne

Le système utilise **EmailJS**, un service gratuit qui permet d'envoyer des emails depuis un site web statique sans avoir besoin de serveur backend.

### Configuration actuelle :
- **Service ID** : `service_1bvj11p`
- **Template ID** : `template_wj6pnnv`
- **Public Key** : `IiQQKDXg3TfBKHahe`
- **Email de destination** : `idrissessofi10@gmail.com`

## 📧 Que reçoit l'email ?

Chaque fois qu'un visiteur envoie un message via le formulaire de contact, vous recevrez un email contenant :
- **Nom** du visiteur
- **Email** du visiteur (pour pouvoir répondre)
- **Sujet** du message
- **Message** complet

## 🚀 Comment activer le service

### Option 1 : Utiliser ma configuration (Recommandé - Déjà fait !)
Le système est déjà configuré et fonctionnel. Les emails seront envoyés vers `idrissessofi10@gmail.com`.

### Option 2 : Créer votre propre compte EmailJS (Optionnel)

Si vous voulez avoir votre propre compte EmailJS :

1. **Créer un compte gratuit**
   - Allez sur https://www.emailjs.com/
   - Cliquez sur "Sign Up" (Inscription)
   - Créez un compte avec votre email

2. **Ajouter un service email**
   - Dans le dashboard, allez dans "Email Services"
   - Cliquez sur "Add New Service"
   - Choisissez votre fournisseur d'email (Gmail recommandé)
   - Connectez votre compte Gmail (idrissessofi10@gmail.com)
   - Copiez le **Service ID** généré

3. **Créer un template d'email**
   - Allez dans "Email Templates"
   - Cliquez sur "Create New Template"
   - Utilisez ce template :

```
Sujet: {{subject}} - Nouveau message depuis EB Digital Services

Bonjour,

Vous avez reçu un nouveau message depuis votre site web EB DIGITAL SERVICES.

Nom: {{from_name}}
Email: {{from_email}}
Sujet: {{subject}}

Message:
{{message}}

---
Ce message a été envoyé depuis le formulaire de contact de www.ebdigitalservices.com
```

   - Sauvegardez et copiez le **Template ID**

4. **Obtenir votre Public Key**
   - Allez dans "Account" > "General"
   - Copiez votre **Public Key**

5. **Mettre à jour le code**
   - Ouvrez le fichier `script.js`
   - Ligne 904, remplacez la clé : `emailjs.init("VOTRE_PUBLIC_KEY");`
   - Ligne 925, remplacez : `emailjs.send('VOTRE_SERVICE_ID', 'VOTRE_TEMPLATE_ID', templateParams)`

## 🎨 Personnalisation

### Changer l'email de destination
Dans `script.js`, ligne 923, modifiez :
```javascript
to_email: 'idrissessofi10@gmail.com'  // Remplacez par votre email
```

### Modifier le message de confirmation
Dans `script.js`, ligne 931, modifiez le texte :
```javascript
showContactNotification('Votre message personnalisé ici !', 'success');
```

## 📊 Limites du plan gratuit EmailJS
- **200 emails par mois** (largement suffisant pour un site vitrine)
- Si vous dépassez, vous pouvez passer au plan payant ou créer un nouveau compte

## 🔧 Dépannage

### Les emails n'arrivent pas ?
1. Vérifiez votre dossier spam/courrier indésirable
2. Vérifiez que vous êtes connecté à internet
3. Ouvrez la console du navigateur (F12) pour voir les erreurs

### Message d'erreur "Service ID not found" ?
- Les identifiants EmailJS ont peut-être expiré
- Créez votre propre compte EmailJS et suivez l'Option 2 ci-dessus

## 💡 Conseils

1. **Vérifiez régulièrement** votre email pour ne pas manquer de messages clients
2. **Configurez des notifications** sur votre smartphone pour l'email idrissessofi10@gmail.com
3. **Testez le formulaire** après chaque déploiement du site
4. **Gardez un backup** des identifiants EmailJS

## 📞 Support

Si vous avez des questions ou des problèmes :
- Documentation EmailJS : https://www.emailjs.com/docs/
- Support EmailJS : https://www.emailjs.com/support/

---

✨ **Votre formulaire de contact est maintenant fonctionnel et professionnel !**


