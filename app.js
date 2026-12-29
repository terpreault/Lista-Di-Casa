(() => {
  "use strict";

  const cfg = window.APP_CONFIG || {};
  const configReady =
    cfg.SUPABASE_URL &&
    cfg.SUPABASE_KEY &&
    !cfg.SUPABASE_URL.includes("PASTE_") &&
    !cfg.SUPABASE_KEY.includes("PASTE_");

  const $ = (id) => document.getElementById(id);
  const qsa = (s) => [...document.querySelectorAll(s)];
  const esc = (value = "") => String(value).replace(/[&<>"']/g, c => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
  }[c]));

  const translations = {
    fr: {
      "auth.tagline": "La maison, à deux.",
      "auth.subtitle": "Courses et petites choses de la maison, toujours synchronisées.",
      "auth.loginTab": "Connexion",
      "auth.signupTab": "Créer un compte",
      "auth.loginButton": "Se connecter",
      "auth.createAccount": "Créer mon compte",
      "auth.forgotPassword": "Mot de passe oublié ?",
      "auth.forgotTitle": "Réinitialiser le mot de passe",
      "auth.forgotHelp": "Entre ton email. Nous t’enverrons un lien sécurisé pour choisir un nouveau mot de passe.",
      "auth.sendResetLink": "Envoyer le lien",
      "auth.backToLogin": "Retour à la connexion",
      "auth.resetTitle": "Choisir un nouveau mot de passe",
      "auth.resetHelp": "Choisis un nouveau mot de passe pour ton compte CASAMI.",
      "auth.newPassword": "Nouveau mot de passe",
      "auth.confirmPassword": "Confirmer le mot de passe",
      "auth.passwordHint": "8 caractères minimum.",
      "auth.saveNewPassword": "Enregistrer le nouveau mot de passe",

      "profile.security": "Sécurité",
      "profile.securityHelp": "Mot de passe du compte",
      "profile.changePassword": "Changer le mot de passe",
      "profile.changePasswordHelp": "Choisis un nouveau mot de passe pour ton compte CASAMI.",
      "profile.savePassword": "Enregistrer le mot de passe",
      "profile.appearance": "Mon profil",
      "profile.appearanceHelp": "Couleur et icône",
      "profile.chooseColor": "Choisir une couleur",
      "profile.chooseIcon": "Choisir une icône",
      "profile.sharedQuote": "Phrase d’accueil commune",
      "profile.sharedQuoteHelp": "Visible et modifiable par vous deux",
      "profile.sharedQuotePlaceholder": "Votre phrase pour la maison…",
      "profile.styleSaved": "Profil personnalisé.",
      "profile.quoteSaved": "Phrase d’accueil mise à jour.",
      "common.email": "Email",
      "common.password": "Mot de passe",
      "common.firstName": "Prénom",
      "common.logout": "Se déconnecter",
      "common.create": "Créer",
      "common.join": "Rejoindre",
      "common.or": "ou",
      "common.viewAll": "Voir tout",
      "common.all": "Toutes",
      "common.add": "Ajouter",
      "common.urgent": "Urgent",
      "common.save": "Enregistrer",
      "common.saveChanges": "Enregistrer les modifications",
      "common.edit": "Modifier",
      "common.delete": "Supprimer",
      "common.anyone": "N’importe qui",
      "onboarding.welcome": "Bienvenue",
      "onboarding.title": "Votre maison",
      "onboarding.createShared": "Créez votre espace partagé",
      "onboarding.description": "La première personne crée la maison. La seconde la rejoint avec le code généré.",
      "onboarding.spaceName": "Nom de l’espace",
      "onboarding.createHome": "Créer notre maison",
      "onboarding.sharedCode": "Code partagé",
      "onboarding.joinHome": "Rejoindre la maison",
      "onboarding.defaultHome": "Notre maison",
      "sync.synced": "Synchronisé",
      "sync.offline": "Hors connexion",
      "nav.home": "Accueil",
      "nav.shopping": "Courses",
      "nav.house": "Maison",
      "nav.purchases": "Achats",
      "nav.profile": "Profil",
      "home.underControl": "Tout est sous contrôle",
      "home.welcomeLine": "Une maison plus douce, ensemble.",
      "home.quote": "« Les petites choses font les grands foyers. »",
      "home.itemsToBuy": "articles à acheter",
      "home.tasksToDo": "tâches à faire",
      "home.urgentTasks": "priorités urgentes",
      "home.recent": "Derniers ajouts",
      "home.noUrgent": "Rien d’urgent pour le moment.",
      "home.noRecent": "Aucun ajout pour le moment.",
      "home.today": "Aujourd’hui",
      "buy.title": "Ajouter un article",
      "buy.name": "Nom de l’article",
      "buy.close": "Fermer",
      "buy.unit": "Unité",
      "buy.custom": "Unité personnalisée",
      "buy.more": "Ajouter et continuer",
      "buy.minus": "Diminuer la quantité",
      "buy.plus": "Augmenter la quantité",
      "buy.invalid": "Indique une quantité positive.",
      "buy.long": "Limite la quantité et son unité à 20 caractères.",
      "unit.piece": "Pièce",
      "unit.pack": "Pack",
      "unit.bottle": "Bouteille",
      "unit.box": "Boîte",
      "unit.bag": "Sachet",
      "unit.kg": "kg",
      "unit.g": "g",
      "unit.L": "L",
      "unit.ml": "ml",
      "unit.custom": "Autre…",
      "shopping.addPlaceholder": "Ajouter un article…",
      "shopping.qtyShort": "Qté",
      "store.enter": "Magasin",
      "store.title": "Magasin",
      "store.size": "Taille",
      "store.exit": "Quitter",
      "store.empty": "Rien à acheter",
      "shopping.toBuy": "À acheter",
      "shopping.urgentToBuy": "À acheter en priorité",
      "shopping.later": "Plus tard",
      "shopping.bought": "Achetés",
      "shopping.clearBought": "Effacer les articles achetés",
      "shopping.empty": "La liste de courses est vide.",
      "shopping.emptyView": "Aucun article dans cette vue.",
      "shopping.options": "Options",
      "shopping.saveLater": "Enregistrer pour plus tard",
      "shopping.backToList": "Remettre dans la liste",
      "shopping.editItem": "Modifier l’article",
      "shopping.item": "Article",
      "shopping.quantity": "Quantité",
      "shopping.urgentHelp": "Mettre cet article en priorité",
      "shopping.savedLater": "Pour plus tard",
      "shopping.historyHint": "Déjà utilisé",
      "shopping.noneHistory": "Aucun article mémorisé pour le moment.",
      "history.title": "Articles mémorisés",
      "history.search": "Rechercher un article…",
      "history.noResults": "Aucun article trouvé.",
      "history.edit": "Modifier le produit",
      "history.use": "Utiliser {name}",
      "history.editName": "Modifier {name}",
      "history.deleteName": "Supprimer {name}",
      "history.deleteConfirm": "Supprimer « {name} » des articles mémorisés ?",
      "history.deleteDetail": "Les courses en cours ne seront pas modifiées.",
      "history.duplicate": "« {name} » est déjà mémorisé.",
      "history.updated": "{name} mis à jour.",
      "history.deleted": "{name} retiré des articles mémorisés.",
      "history.help": "Touche un article pour préparer son ajout aux courses.",
      "history.close": "Fermer",
      "shopping.category": "Catégorie",
      "shopping.categories": "Catégories",
      "shopping.filterCategory": "Filtrer par catégorie",
      "shopping.allCategories": "Toutes les catégories",
      "shopping.addCategory": "Ajouter une catégorie",
      "category.options": "Options de catégorie",
      "category.edit": "Modifier la catégorie",
      "category.nameFr": "Nom français",
      "category.nameUk": "Nom anglais (UK)",
      "category.icon": "Icône",
      "category.moveUp": "Monter",
      "category.moveDown": "Descendre",
      "category.delete": "Supprimer la catégorie",
      "category.deleteConfirm": "Supprimer « {name} » ?",
      "common.cancel": "Annuler",
      "category.deleteDetail": "Les articles associés seront déplacés vers Autres.",
      "category.fallbackProtected": "La catégorie Autres ne peut pas être supprimée.",
      "category.created": "Catégorie ajoutée.",
      "category.updated": "Catégorie modifiée.",
      "category.deleted": "Catégorie supprimée.",
      "category.expand": "Déplier la catégorie",
      "category.collapse": "Réduire la catégorie",
      "category.dragHelp": "Touchez ⋮ pour les options. Maintenez puis glissez pour changer l’ordre.",
      "category.fruit_veg": "Fruits & légumes",
      "category.bakery": "Boulangerie",
      "category.fresh": "Produits frais",
      "category.meat_fish": "Viande & poisson",
      "category.pantry": "Épicerie",
      "category.drinks": "Boissons",
      "category.frozen": "Surgelés",
      "category.home": "Maison",
      "category.other": "Autres",
      "house.addTask": "Ajouter une tâche",
      "house.toDo": "À faire",
      "house.done": "Faites",
      "house.taskLabel": "À faire",
      "house.taskPlaceholder": "Ex. Changer l’ampoule",
      "house.assignee": "Pour qui ?",
      "house.urgentHelp": "Mettre cette tâche en priorité",
      "house.deleteTask": "Supprimer cette tâche",
      "house.newTask": "Nouvelle tâche",
      "house.editTask": "Modifier la tâche",
      "house.empty": "Aucune tâche dans cette vue.",
      "house.tasksTab": "À faire",
      "house.purchasesTab": "À acheter",
      "purchase.add": "Ajouter un achat",
      "purchase.new": "Nouvel achat",
      "purchase.edit": "Modifier l’achat",
      "purchase.item": "Article",
      "purchase.placeholder": "Ex. Lampe de bureau",
      "purchase.price": "Prix estimé",
      "purchase.status": "Statut",
      "purchase.toBuy": "À acheter",
      "purchase.later": "Plus tard",
      "purchase.bought": "Achetés",
      "purchase.note": "Note",
      "purchase.notePlaceholder": "Couleur, dimensions, référence…",
      "purchase.link": "Lien",
      "purchase.photo": "Photo",
      "purchase.addPhoto": "Ajouter une photo",
      "purchase.changePhoto": "Changer la photo",
      "purchase.removePhoto": "Retirer la photo",
      "purchase.photoHelp": "Facultatif · JPG, PNG, WEBP",
      "purchase.photoError": "La photo n’a pas pu être enregistrée.",
      "purchase.photoTooLarge": "La photo est trop volumineuse.",
      "purchase.private": "Privé",
      "purchase.privateHelp": "Visible uniquement par moi",
      "purchase.privateBadge": "Privé",
      "purchase.urgentHelp": "Mettre cet achat en priorité",
      "purchase.options": "Options",
      "purchase.saveLater": "Enregistrer pour plus tard",
      "purchase.backToBuy": "Remettre à acheter",
      "purchase.markBought": "Marquer acheté",
      "purchase.markToBuy": "Remettre à acheter",
      "purchase.empty": "Aucun achat dans cette vue.",
      "purchase.savedLater": "Achat enregistré pour plus tard.",
      "purchase.backToList": "Achat remis à acheter.",
      "purchase.updated": "Achat modifié.",
      "purchase.addError": "Impossible d’ajouter cet achat.",
      "purchase.saveError": "Impossible d’enregistrer cet achat.",
      "purchase.linkOpen": "Ouvrir le lien",
      "purchase.photoCloseHint": "Pincez pour zoomer · Glissez vers le bas pour fermer",
      "home.housePurchases": "Achats maison",
      "home.housePurchasesToBuy": "à acheter",
      "home.urgentShort": "urgent",
      "recent.purchase": "Achats maison",
      "share.title": "Votre maison",
      "share.codeHelp": "Code à partager avec Deborah",
      "share.copyCode": "Copier le code",
      "share.members": "Maison et membres",
      "share.membersLabel": "Membres",
      "profile.account": "Mon compte",
      "profile.home": "Maison partagée",
      "profile.members": "Membres",
      "profile.share": "Partager / gérer la maison",
      "profile.language": "Langue",
      "profile.languageHelp": "Français / English",
      "toast.config": "Connecte d’abord l’app à Supabase dans config.js",
      "toast.loadHomeError": "Impossible de charger la maison.",
      "toast.syncError": "Erreur de synchronisation.",
      "toast.addShoppingError": "Impossible d’ajouter cet article.",
      "toast.shoppingAdded": "{name} ajouté à la liste !",
      "toast.shoppingBought": "{name} acheté !",
      "toast.shoppingDeleted": "{name} supprimé.",
      "toast.itemDeleted": "Article supprimé.",
      "toast.boughtCleared": "Articles achetés effacés.",
      "article.deleteConfirm": "Supprimer « {name} » ?",
      "article.deleteDetail": "L’article sera retiré des courses. Les articles mémorisés seront conservés.",
      "task.deleteConfirm": "Supprimer la tâche « {name} » ?",
      "task.deleteDetail": "Cette tâche sera supprimée pour tout le foyer.",
      "purchase.deleteConfirm": "Supprimer l’achat « {name} » ?",
      "purchase.deleteDetail": "L’achat et sa photo éventuelle seront supprimés définitivement.",
      "batch.deleteConfirm": "Effacer {name} ?",
      "batch.single": "1 article acheté",
      "batch.plural": "{n} articles achetés",
      "batch.deleteDetail": "Les articles à acheter et les articles mémorisés seront conservés.",
      "batch.label": "Effacer les articles achetés ({n})",
      "batch.scope": "Catégorie",
      "batch.partial": "Suppression partielle ou liste modifiée. Vérifie les articles restants.",
      "purchase.creatorOnly": "Seule la personne qui a créé cet achat peut le rendre privé.",
      "purchase.photoPartial": "Photo retirée, mais suppression de l’achat non confirmée.",

      "toast.purchaseAdded": "{name} ajouté aux achats !",
      "toast.purchaseBought": "{name} acheté !",
      "toast.purchaseDeleted": "Achat supprimé.",
      "toast.taskAdded": "Tâche ajoutée !",
      "toast.taskUpdated": "Tâche modifiée.",
      "toast.taskCompleted": "Tâche terminée !",
      "toast.taskReopened": "Tâche remise à faire.",
      "toast.taskDeleted": "Tâche supprimée.",
      "toast.shoppingDuplicate": "« {name} » est déjà dans la liste.",
      "toast.shoppingDuplicateLater": "« {name} » est déjà dans Plus tard.",
      "toast.updateError": "Modification impossible.",
      "toast.deleteError": "Suppression impossible.",
      "toast.noBought": "Aucun article acheté à effacer.",
      "toast.saveTaskError": "Impossible d’enregistrer cette tâche.",
      "toast.createError": "Création impossible.",
      "toast.invalidCode": "Code introuvable ou invalide.",
      "toast.joined": "Vous êtes maintenant connectés à la même maison.",
      "toast.loginError": "Email ou mot de passe incorrect.",
      "toast.resetEmailSent": "Si ce compte existe, un email de réinitialisation vient d’être envoyé.",
      "toast.resetEmailError": "Impossible d’envoyer l’email de réinitialisation pour le moment.",
      "toast.passwordMismatch": "Les deux mots de passe ne correspondent pas.",
      "toast.passwordTooShort": "Le mot de passe doit contenir au moins 8 caractères.",
      "toast.passwordUpdated": "Mot de passe modifié. Tu es connecté à CASAMI.",
      "toast.passwordUpdateError": "Impossible de modifier le mot de passe.",

      "toast.passwordChanged": "Mot de passe modifié avec succès.",
      "toast.resetRateLimit": "Trop de demandes de réinitialisation. Réessaie un peu plus tard.",
      "toast.accountError": "Création du compte impossible.",
      "toast.verifyEmail": "Compte créé. Vérifie ton email pour confirmer l’inscription.",
      "toast.copied": "Code copié.",
      "toast.savedLater": "Article enregistré pour plus tard.",
      "toast.backToList": "Article remis dans la liste.",
      "toast.itemUpdated": "Article modifié.",
      "time.now": "à l’instant",
      "time.yesterday": "hier",
      "recent.shopping": "Courses",
      "recent.house": "Maison"
    },
    uk: {
      "auth.tagline": "Home, together.",
      "auth.subtitle": "Shopping and household tasks, always in sync.",
      "auth.loginTab": "Sign in",
      "auth.signupTab": "Create account",
      "auth.loginButton": "Sign in",
      "auth.createAccount": "Create my account",
      "auth.forgotPassword": "Forgot password?",
      "auth.forgotTitle": "Reset your password",
      "auth.forgotHelp": "Enter your email. We’ll send you a secure link to choose a new password.",
      "auth.sendResetLink": "Send reset link",
      "auth.backToLogin": "Back to sign in",
      "auth.resetTitle": "Choose a new password",
      "auth.resetHelp": "Choose a new password for your CASAMI account.",
      "auth.newPassword": "New password",
      "auth.confirmPassword": "Confirm password",
      "auth.passwordHint": "At least 8 characters.",
      "auth.saveNewPassword": "Save new password",

      "profile.security": "Security",
      "profile.securityHelp": "Account password",
      "profile.changePassword": "Change password",
      "profile.changePasswordHelp": "Choose a new password for your CASAMI account.",
      "profile.savePassword": "Save password",
      "profile.appearance": "My profile",
      "profile.appearanceHelp": "Colour and icon",
      "profile.chooseColor": "Choose a colour",
      "profile.chooseIcon": "Choose an icon",
      "profile.sharedQuote": "Shared welcome phrase",
      "profile.sharedQuoteHelp": "Visible and editable by both of you",
      "profile.sharedQuotePlaceholder": "Your phrase for the home…",
      "profile.styleSaved": "Profile customised.",
      "profile.quoteSaved": "Welcome phrase updated.",
      "common.email": "Email",
      "common.password": "Password",
      "common.firstName": "First name",
      "common.logout": "Sign out",
      "common.create": "Create",
      "common.join": "Join",
      "common.or": "or",
      "common.viewAll": "View all",
      "common.all": "All",
      "common.add": "Add",
      "common.urgent": "Urgent",
      "common.save": "Save",
      "common.saveChanges": "Save changes",
      "common.edit": "Edit",
      "common.delete": "Delete",
      "common.anyone": "Anyone",
      "onboarding.welcome": "Welcome",
      "onboarding.title": "Your home",
      "onboarding.createShared": "Create your shared space",
      "onboarding.description": "The first person creates the home. The second joins it with the generated code.",
      "onboarding.spaceName": "Space name",
      "onboarding.createHome": "Create our home",
      "onboarding.sharedCode": "Shared code",
      "onboarding.joinHome": "Join the home",
      "onboarding.defaultHome": "Our home",
      "sync.synced": "Synced",
      "sync.offline": "Offline",
      "nav.home": "Home",
      "nav.shopping": "Shopping",
      "nav.house": "House",
      "nav.purchases": "Purchases",
      "nav.profile": "Profile",
      "home.underControl": "Everything is under control",
      "home.welcomeLine": "A calmer home, together.",
      "home.quote": "“Little things make a home.”",
      "home.itemsToBuy": "items to buy",
      "home.tasksToDo": "tasks to do",
      "home.urgentTasks": "urgent priorities",
      "home.recent": "Recent additions",
      "home.noUrgent": "Nothing urgent at the moment.",
      "home.noRecent": "Nothing added yet.",
      "home.today": "Today",
      "buy.title": "Add an item",
      "buy.name": "Item name",
      "buy.close": "Close",
      "buy.unit": "Unit",
      "buy.custom": "Custom unit",
      "buy.more": "Add and continue",
      "buy.minus": "Decrease quantity",
      "buy.plus": "Increase quantity",
      "buy.invalid": "Enter a positive quantity.",
      "buy.long": "Use up to 20 characters for quantity and unit.",
      "unit.piece": "Piece",
      "unit.pack": "Pack",
      "unit.bottle": "Bottle",
      "unit.box": "Box",
      "unit.bag": "Bag",
      "unit.kg": "kg",
      "unit.g": "g",
      "unit.L": "L",
      "unit.ml": "ml",
      "unit.custom": "Other…",
      "shopping.addPlaceholder": "Add an item…",
      "shopping.qtyShort": "Qty",
      "store.enter": "In store",
      "store.title": "In store",
      "store.size": "Size",
      "store.exit": "Exit",
      "store.empty": "Nothing to buy",
      "shopping.toBuy": "To buy",
      "shopping.urgentToBuy": "Priority shopping",
      "shopping.later": "Later",
      "shopping.bought": "Bought",
      "shopping.clearBought": "Clear bought items",
      "shopping.empty": "The shopping list is empty.",
      "shopping.emptyView": "No items in this view.",
      "shopping.options": "Options",
      "shopping.saveLater": "Save for later",
      "shopping.backToList": "Put back on list",
      "shopping.editItem": "Edit item",
      "shopping.item": "Item",
      "shopping.quantity": "Quantity",
      "shopping.urgentHelp": "Mark this item as a priority",
      "shopping.savedLater": "For later",
      "shopping.historyHint": "Used before",
      "shopping.noneHistory": "No remembered items yet.",
      "history.title": "Remembered items",
      "history.search": "Search items…",
      "history.noResults": "No matching items.",
      "history.edit": "Edit remembered item",
      "history.use": "Use {name}",
      "history.editName": "Edit {name}",
      "history.deleteName": "Delete {name}",
      "history.deleteConfirm": "Remove “{name}” from remembered items?",
      "history.deleteDetail": "Your current shopping list will not change.",
      "history.duplicate": "“{name}” is already remembered.",
      "history.updated": "{name} updated.",
      "history.deleted": "{name} removed from remembered items.",
      "history.help": "Tap an item to prepare it for your shopping list.",
      "history.close": "Close",
      "shopping.category": "Category",
      "shopping.categories": "Categories",
      "shopping.filterCategory": "Filter by category",
      "shopping.allCategories": "All categories",
      "shopping.addCategory": "Add a category",
      "category.options": "Category options",
      "category.edit": "Edit category",
      "category.nameFr": "French name",
      "category.nameUk": "UK English name",
      "category.icon": "Icon",
      "category.moveUp": "Move up",
      "category.moveDown": "Move down",
      "category.delete": "Delete category",
      "category.deleteConfirm": "Delete “{name}”?",
      "common.cancel": "Cancel",
      "category.deleteDetail": "Its items will be moved to Other.",
      "category.fallbackProtected": "The Other category cannot be deleted.",
      "category.created": "Category added.",
      "category.updated": "Category updated.",
      "category.deleted": "Category deleted.",
      "category.expand": "Expand category",
      "category.collapse": "Collapse category",
      "category.dragHelp": "Tap ⋮ for options. Hold and drag to change the order.",
      "category.fruit_veg": "Fruit & Veg",
      "category.bakery": "Bakery",
      "category.fresh": "Chilled & Dairy",
      "category.meat_fish": "Meat & Fish",
      "category.pantry": "Pantry",
      "category.drinks": "Drinks",
      "category.frozen": "Frozen",
      "category.home": "Household",
      "category.other": "Other",
      "house.addTask": "Add a task",
      "house.toDo": "To do",
      "house.done": "Done",
      "house.taskLabel": "Task",
      "house.taskPlaceholder": "e.g. Change the light bulb",
      "house.assignee": "For whom?",
      "house.urgentHelp": "Mark this task as a priority",
      "house.deleteTask": "Delete this task",
      "house.newTask": "New task",
      "house.editTask": "Edit task",
      "house.empty": "No tasks in this view.",
      "house.tasksTab": "To do",
      "house.purchasesTab": "To buy",
      "purchase.add": "Add a purchase",
      "purchase.new": "New purchase",
      "purchase.edit": "Edit purchase",
      "purchase.item": "Item",
      "purchase.placeholder": "e.g. Desk lamp",
      "purchase.price": "Estimated price",
      "purchase.status": "Status",
      "purchase.toBuy": "To buy",
      "purchase.later": "Later",
      "purchase.bought": "Bought",
      "purchase.note": "Note",
      "purchase.notePlaceholder": "Colour, dimensions, reference…",
      "purchase.link": "Link",
      "purchase.photo": "Photo",
      "purchase.addPhoto": "Add a photo",
      "purchase.changePhoto": "Change photo",
      "purchase.removePhoto": "Remove photo",
      "purchase.photoHelp": "Optional · JPG, PNG, WEBP",
      "purchase.photoError": "The photo could not be saved.",
      "purchase.photoTooLarge": "The photo is too large.",
      "purchase.private": "Private",
      "purchase.privateHelp": "Visible only to me",
      "purchase.privateBadge": "Private",
      "purchase.urgentHelp": "Mark this purchase as a priority",
      "purchase.options": "Options",
      "purchase.saveLater": "Save for later",
      "purchase.backToBuy": "Put back to buy",
      "purchase.markBought": "Mark as bought",
      "purchase.markToBuy": "Put back to buy",
      "purchase.empty": "No purchases in this view.",
      "purchase.savedLater": "Purchase saved for later.",
      "purchase.backToList": "Purchase put back to buy.",
      "purchase.updated": "Purchase updated.",
      "purchase.addError": "Unable to add this purchase.",
      "purchase.saveError": "Unable to save this purchase.",
      "purchase.linkOpen": "Open link",
      "purchase.photoCloseHint": "Pinch to zoom · Swipe down to close",
      "home.housePurchases": "Home purchases",
      "home.housePurchasesToBuy": "to buy",
      "home.urgentShort": "urgent",
      "recent.purchase": "Home purchases",
      "share.title": "Your home",
      "share.codeHelp": "Code to share with Deborah",
      "share.copyCode": "Copy code",
      "share.members": "Home and members",
      "share.membersLabel": "Members",
      "profile.account": "My account",
      "profile.home": "Shared home",
      "profile.members": "Members",
      "profile.share": "Share / manage home",
      "profile.language": "Language",
      "profile.languageHelp": "Français / English",
      "toast.config": "Connect the app to Supabase in config.js first",
      "toast.loadHomeError": "Unable to load your home.",
      "toast.syncError": "Sync error.",
      "toast.addShoppingError": "Unable to add this item.",
      "toast.shoppingAdded": "{name} added to the list!",
      "toast.shoppingBought": "{name} bought!",
      "toast.shoppingDeleted": "{name} deleted.",
      "toast.itemDeleted": "Item deleted.",
      "toast.boughtCleared": "Bought items cleared.",
      "article.deleteConfirm": "Delete “{name}”?",
      "article.deleteDetail": "This will remove the item from the shopping list. Remembered items will be kept.",
      "task.deleteConfirm": "Delete the task “{name}”?",
      "task.deleteDetail": "This task will be deleted for everyone in the household.",
      "purchase.deleteConfirm": "Delete the purchase “{name}”?",
      "purchase.deleteDetail": "This permanently deletes the purchase and any attached photo.",
      "batch.deleteConfirm": "Clear {name}?",
      "batch.single": "1 bought item",
      "batch.plural": "{n} bought items",
      "batch.deleteDetail": "Items still to buy and remembered items will be kept.",
      "batch.label": "Clear bought items ({n})",
      "batch.scope": "Category",
      "batch.partial": "Some items may remain. Check the updated list.",
      "purchase.creatorOnly": "Only the person who added this purchase can make it private.",
      "purchase.photoPartial": "Photo removed, but purchase deletion was not confirmed.",

      "toast.purchaseAdded": "{name} added to purchases!",
      "toast.purchaseBought": "{name} bought!",
      "toast.purchaseDeleted": "Purchase deleted.",
      "toast.taskAdded": "Task added!",
      "toast.taskUpdated": "Task updated.",
      "toast.taskCompleted": "Task completed!",
      "toast.taskReopened": "Task reopened.",
      "toast.taskDeleted": "Task deleted.",
      "toast.shoppingDuplicate": "“{name}” is already on the list.",
      "toast.shoppingDuplicateLater": "“{name}” is already in For later.",
      "toast.updateError": "Unable to update.",
      "toast.deleteError": "Unable to delete.",
      "toast.noBought": "There are no bought items to clear.",
      "toast.saveTaskError": "Unable to save this task.",
      "toast.createError": "Unable to create.",
      "toast.invalidCode": "Code not found or invalid.",
      "toast.joined": "You are now connected to the same home.",
      "toast.loginError": "Incorrect email or password.",
      "toast.resetEmailSent": "If this account exists, a password reset email has just been sent.",
      "toast.resetEmailError": "We couldn’t send the password reset email right now.",
      "toast.passwordMismatch": "The two passwords do not match.",
      "toast.passwordTooShort": "The password must be at least 8 characters long.",
      "toast.passwordUpdated": "Password changed. You’re signed in to CASAMI.",
      "toast.passwordUpdateError": "We couldn’t change the password.",

      "toast.passwordChanged": "Password changed successfully.",
      "toast.resetRateLimit": "Too many reset requests. Please try again a little later.",
      "toast.accountError": "Unable to create the account.",
      "toast.verifyEmail": "Account created. Check your email to confirm your registration.",
      "toast.copied": "Code copied.",
      "toast.savedLater": "Item saved for later.",
      "toast.backToList": "Item put back on the list.",
      "toast.itemUpdated": "Item updated.",
      "time.now": "just now",
      "time.yesterday": "yesterday",
      "recent.shopping": "Shopping",
      "recent.house": "House"
    }
  };

  const DEFAULT_CATEGORY_DEFS = [
    { key: "fruit_veg", emoji: "🥬", name_fr: "Fruits & légumes", name_en: "Fruit & Veg", sort_order: 10, is_default: true, is_fallback: false },
    { key: "bakery", emoji: "🥖", name_fr: "Boulangerie", name_en: "Bakery", sort_order: 20, is_default: true, is_fallback: false },
    { key: "fresh", emoji: "🥛", name_fr: "Produits frais", name_en: "Chilled & Dairy", sort_order: 30, is_default: true, is_fallback: false },
    { key: "meat_fish", emoji: "🥩", name_fr: "Viande & poisson", name_en: "Meat & Fish", sort_order: 40, is_default: true, is_fallback: false },
    { key: "pantry", emoji: "🥫", name_fr: "Épicerie", name_en: "Pantry", sort_order: 50, is_default: true, is_fallback: false },
    { key: "drinks", emoji: "🥤", name_fr: "Boissons", name_en: "Drinks", sort_order: 60, is_default: true, is_fallback: false },
    { key: "frozen", emoji: "❄️", name_fr: "Surgelés", name_en: "Frozen", sort_order: 70, is_default: true, is_fallback: false },
    { key: "home", emoji: "🧽", name_fr: "Maison", name_en: "Household", sort_order: 80, is_default: true, is_fallback: false },
    { key: "other", emoji: "📦", name_fr: "Autres", name_en: "Other", sort_order: 90, is_default: true, is_fallback: true }
  ];

  let currentLang = localStorage.getItem("lista_lang") === "uk" ? "uk" : "fr";

  let finishSplash = () => {};
  function initCasamiSplash() {
    const splash = document.getElementById("casamiSplash");
    if (!splash) return;

    const tagline = document.getElementById("casamiSplashTagline");
    if (tagline) {
      tagline.textContent = currentLang === "uk" ? "Home, together." : "La maison, à deux.";
    }

    const reduceMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
    const start = Date.now();
    let closed = false;
    finishSplash = () => {
      if (closed) return;
      closed = true;
      window.setTimeout(() => {
        splash.classList.add("is-hiding");
        window.setTimeout(() => splash.remove(), 420);
      }, reduceMotion ? 0 : Math.max(0, 400 - (Date.now() - start)));
    };
    window.setTimeout(finishSplash, reduceMotion ? 400 : 1950);
  }

  initCasamiSplash();

  let currentPage = "home";
  let supabase = null;
  let passwordRecoveryMode = false;
  let user = null;
  let household = null;
  let members = [];
  let shopping = [];
  let shoppingHistory = [];
  let historyWriteInFlight = false;
  let shoppingCategories = [];
  let tasks = [];
  let homePurchases = [];
  let houseMode = "tasks";
  let taskFilter = "todo";
  let homePurchaseFilter = "todo";
  const menuDots = '<svg class="menu-dots" viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="4" r="1.15"/><circle cx="10" cy="10" r="1.15"/><circle cx="10" cy="16" r="1.15"/></svg>';
  let storeMode = false;
  const storeCollapsed = new Set();

  function storeSizeKey() {
    return "casami_store_size_" + (user?.id || "local");
  }

  function applyStoreSize(size) {
    const value = ["S","M","L","XL"].includes(size) ? size : "M";
    $("shoppingPage").dataset.size = value;
    qsa("#storeSizes [data-size]").forEach(button =>
      button.setAttribute("aria-pressed", String(button.dataset.size === value)));
  }

  function setStoreMode(active, focus = true) {
    storeMode = active;
    storeCollapsed.clear();
    $("appView").classList.toggle("in-store", active);
    if (active) {
      let size;
      try { size = localStorage.getItem(storeSizeKey()); } catch {}
      applyStoreSize(size);
    }
    $("pageTitle").textContent = t(active ? "store.title" : "nav.shopping");
    renderShopping();
    $("appScroll").scrollTop = 0;
    if (focus) $(active ? "exitStore" : "enterStore").focus({preventScroll:true});
  }

  let shoppingFilter = "todo";
  let shoppingCategoryFilter = "all";
  let realtimeChannel = null;
  let toastTimer = null;

  document.title = "CASAMI";
  let shoppingWriteInFlight = false;
  let newShoppingCategory = "other";
  let shoppingActionItemId = null;
  let categoryActionKey = null;
  let categoryManagementTarget = null;
  let categoryEditorReturnTarget = null;
  let categoryPickerTarget = null;
  let categoryDragJustEnded = false;
  let quoteDraftOwner = null;
  let profileWrites = Promise.resolve();
  let pendingStyle = null;
  let profileStyleDraft = { color: "#8A5CFF", icon: "initial" };
  let homePurchaseActionId = null;
  let homePurchasePhotoUrls = new Map();
  let homePurchasePhotoFile = null;
  let homePurchaseRemovePhoto = false;
  let homePurchaseEditingPhotoPath = null;
  let homePurchasePreviewObjectUrl = null;
  const syncingPurchases = new Set();
  const pendingPurchases = new Set();
  const pendingPurchaseTimers = new Map();
  const pendingHomePurchases = new Set();
  const pendingHomePurchaseTimers = new Map();

  const views = {
    auth: $("authView"),
    onboarding: $("onboardingView"),
    app: $("appView")
  };

  function t(key) {
    return translations[currentLang]?.[key] ?? translations.fr[key] ?? key;
  }

  const PROFILE_COLORS = ["#8A5CFF", "#49C095", "#FFC83D", "#A984FF", "#233548"];

  function profileColor(value) {
    const wanted = String(value || "").toUpperCase();
    return PROFILE_COLORS.find(color => color.toUpperCase() === wanted) || PROFILE_COLORS[0];
  }

  function profileIcon(member) {
    const icon = member?.profile_icon || "initial";
    return icon === "initial" ? String(member?.display_name || "C").slice(0, 1).toUpperCase() : icon;
  }

  function currentMember() {
    return members.find(member => member.id === user?.id) || null;
  }

  // Existing quantities stay human-readable in both text columns (20 characters).
  const measureWords = {
    pack:["pack","packs","pack","packs"], bottle:["bouteille","bouteilles","bottle","bottles"],
    bag:["sachet","sachets","bag","bags"], box:["boîte","boîtes","box","boxes"],
    kg:["kg"], g:["g"], L:["L","litre","litres","liter","liters"], ml:["ml"]
  };
  function parseMeasure(value) {
    const raw = String(value || "").trim();
    const match = raw.match(/^(\d+(?:[.,]\d+)?)\s*(.*)$/);
    const number = match?.[1] || "";
    const suffix = match ? match[2] : raw;
    const unit = !suffix ? "piece" : Object.keys(measureWords).find(key =>
      measureWords[key].some(word => word.toLowerCase() === suffix.toLowerCase())) || "custom";
    return { number, unit, suffix };
  }
  function measureLabel(unit, number, english) {
    const words = measureWords[unit];
    if (!words) return "";
    if (words.length !== 4) return words[0];
    return words[(english ? 2 : 0) + (Number(number.replace(",", ".")) > 1 ? 1 : 0)];
  }
  function displayMeasure(value) {
    const {number,unit} = parseMeasure(value);
    if (!number || unit === "custom") return value;
    const en = currentLang === "uk";
    return [number.replace(/[.,]/, en ? "." : ","),measureLabel(unit,number,en)].join(" ").trim();
  }
  function ensureQuantityValue(input, value) {
    const {number,unit,suffix} = parseMeasure(value);
    input.value = number;
    input.dataset.originalMeasure = String(value || "");
    $(input.id+"Unit").value = unit;
    const extra = $(input.id+"Custom");
    extra.value = unit === "custom" ? suffix : "";
    extra.classList.toggle("hidden",unit !== "custom");
  }
  function readMeasure(id, quiet = false) {
    const input = $(id), unit = $(id+"Unit").value || "piece", extra = $(id+"Custom");
    const number = input.value.trim(), original = input.dataset.originalMeasure;
    if (original) {
      const old = parseMeasure(original);
      if (number === old.number && unit === old.unit && (unit !== "custom" || old.suffix === extra.value.trim())) return original;
    }
    function invalid(field,key) {
      if (!quiet) { field.focus(); showToast(t(key),"warning"); }
      return false;
    }
    if (!number && unit === "piece") return "";
    const amount = (number || "1").replace(".",",").replace(/^,/, "0,");
    if (!/^\d+(,\d+)?$/.test(amount) || !(Number(amount.replace(",",".")) > 0)) return invalid(input,"buy.invalid");
    const suffix = unit === "custom" ? extra.value.trim() : measureLabel(unit,amount,false);
    if (unit === "custom" && !suffix) return invalid(extra,"buy.custom");
    const result = (amount+" "+suffix).trim();
    return result.length > 20 ? invalid(unit === "custom" ? extra : input,"buy.long") : result;
  }

  function closeShoppingComposer() {
    $("shoppingComposerSheet").classList.add("hidden");
    $("openShoppingComposer").setAttribute?.("aria-expanded", "false");
    $("shoppingSuggestions").classList.add("hidden");
    $("shoppingName").blur?.();
    if (document.activeElement && $("shoppingComposerSheet").contains?.(document.activeElement)) document.activeElement.blur();
  }
  const composerPages = {
    shopping: { sheet: "shoppingComposerSheet", label: "buy.title" },
    house: { sheet: "taskSheet", label: "house.addTask", open: openTaskSheet },
    purchases: { sheet: "homePurchaseSheet", label: "purchase.add", open: openHomePurchaseSheet }
  };

  function showEditor(prefix, editing) {
    const sheet = $(prefix + "Sheet");
    const submit = $(prefix + "Submit");
    submit.className = editing ? "primary" : "buy-primary";
    submit.textContent = editing ? t("common.save") : "＋ " + t("common.add");
    sheet.classList.remove("hidden");
    $("openShoppingComposer").setAttribute("aria-expanded", String(!editing));
    fitComposer();
    sheet.querySelector(".buy-fields").scrollTop = 0;
    $(prefix + "Title").focus({preventScroll:true});
  }

  function fitComposer() {
    const viewport = window.visualViewport;
    if (!viewport || viewport.scale > 1) return;
    const sheets = Object.values(composerPages).map(entry => entry.sheet);
    for (const id of [...sheets, "shoppingHistorySheet", "historyEditSheet"]) {
      const sheet = $(id);
      if (sheet.classList.contains("hidden")) continue;
      sheet.style.top = viewport.offsetTop + "px";
      sheet.style.height = viewport.height + "px";
      sheet.classList.toggle("keyboard-up", viewport.height < window.innerHeight * .82 || viewport.height < 550);
    }
  }
  function bindShoppingComposer() {
    qsa("[data-measure]").forEach(row => {
      const id = row.dataset.measure;
      const input = $(id), picker = $(id+"Unit"), extra = $(id+"Custom");
      picker.addEventListener("change", () => {
        extra.classList.toggle("hidden", picker.value !== "custom");
        if (!input.value && picker.value !== "piece") input.value = "1";
        if (picker.value === "custom") extra.focus();
      });
      input.addEventListener("focus", () => input.select());
      row.querySelectorAll("[data-step]").forEach(button => button.addEventListener("click", () => {
        const value = Number(input.value.trim().replace(",",".") || 1);
        if (!Number.isFinite(value)) return input.focus();
        const next = Number((value + Number(button.dataset.step)).toFixed(8));
        if (next <= 0) {
          if (picker.value === "piece") input.value = "";
          return;
        }
        input.value = String(next).replace(".",currentLang === "uk" ? "." : ",");
      }));
    });
    const panel = $("shoppingComposerSheet");
    window.visualViewport?.addEventListener("resize",fitComposer);
    window.visualViewport?.addEventListener("scroll",fitComposer);
    const trigger = $("openShoppingComposer");
    function revealComposer() {
      const entry = composerPages[currentPage];
      if (!entry || !$(entry.sheet).classList.contains("hidden")) return;
      if (entry.open) return entry.open();
      panel.classList.remove("hidden");
      trigger.setAttribute("aria-expanded", "true");
      fitComposer();
      panel.querySelector(".buy-fields").scrollTop = 0;
      // Focus while the user's activation is still live, before any animation or await.
      $("shoppingName").focus({preventScroll:true});
    }
    let drag = null, suppressClick = false;
    function stopDrag() {
      trigger.classList.remove("lifting");
      trigger.style.transform = "";
      drag = null;
    }
    trigger.addEventListener("pointerdown", e => {
      if (!e.isPrimary || e.button !== 0) return;
      suppressClick = false;
      drag = {id:e.pointerId,x:e.clientX,y:e.clientY};
      trigger.setPointerCapture?.(e.pointerId);
    });
    trigger.addEventListener("pointermove", e => {
      if (drag?.id !== e.pointerId) return;
      const rise = drag.y - e.clientY;
      if (rise > 5) trigger.classList.add("lifting");
      trigger.style.transform = "translateY(-" + Math.min(42,Math.max(0,rise)*.5) + "px)";
    });
    trigger.addEventListener("pointerup", e => {
      if (drag?.id !== e.pointerId) return;
      const rise = drag.y - e.clientY, dx = Math.abs(e.clientX - drag.x);
      stopDrag();
      suppressClick = Math.max(dx, Math.abs(rise)) > 12;
      if (rise >= 24 && rise > dx) revealComposer();
    });
    for (const type of ["pointercancel","lostpointercapture"]) {
      trigger.addEventListener(type, e => { if (drag?.id === e.pointerId) stopDrag(); });
    }
    trigger.addEventListener("click", e => {
      if (!suppressClick || !e.detail) revealComposer();
      suppressClick = false;
    });
    $("closeShoppingComposer").addEventListener("click",closeShoppingComposer);
    panel.addEventListener("click",e => { if (e.target === panel) closeShoppingComposer(); });
    panel.addEventListener("keydown", e => { if (e.key === "Escape") closeShoppingComposer(); });
    const form = $("shoppingComposerForm");
    form.addEventListener("submit", e => {
      e.preventDefault();
      if (!$("shoppingName").value.trim()) return $("shoppingName").focus();
      addShopping(false);
    });
    $("addShoppingMore").addEventListener("click", () => {
      if (!form.reportValidity() || !$("shoppingName").value.trim()) return $("shoppingName").focus();
      $("shoppingName").focus({preventScroll:true});
      addShopping(true);
    });
  }

  function allShoppingCategories() {
    const source = shoppingCategories.length
      ? shoppingCategories.map(row => ({
          ...row,
          key: row.category_key || row.key,
          sort_order: Number(row.sort_order ?? 999),
          is_fallback: !!row.is_fallback
        }))
      : DEFAULT_CATEGORY_DEFS.map(category => ({ ...category }));
    return source.sort((a, b) => (a.sort_order ?? 999) - (b.sort_order ?? 999) || String(a.name_fr || a.key).localeCompare(String(b.name_fr || b.key)));
  }

  function categoryMeta(key) {
    const categories = allShoppingCategories();
    return categories.find(category => category.key === key)
      || categories.find(category => category.is_fallback)
      || DEFAULT_CATEGORY_DEFS[DEFAULT_CATEGORY_DEFS.length - 1];
  }

  function categoryLabel(key) {
    const meta = categoryMeta(key);
    const stored = currentLang === "uk" ? meta.name_en : meta.name_fr;
    return stored || t(`category.${meta.key}`) || meta.key;
  }

  function categoryDisplay(key) {
    const meta = categoryMeta(key);
    return `${meta.emoji || "📦"} ${categoryLabel(meta.key)}`;
  }

  function categoryRank(key) {
    const index = allShoppingCategories().findIndex(category => category.key === key);
    return index === -1 ? 999 : index;
  }

  function fallbackCategoryKey() {
    return allShoppingCategories().find(category => category.is_fallback)?.key || "other";
  }

  function collapsedCategoriesStorageKey() {
    return `lista_collapsed_categories_${household?.id || "local"}`;
  }

  function getCollapsedCategories() {
    try {
      const parsed = JSON.parse(localStorage.getItem(collapsedCategoriesStorageKey()) || "[]");
      return new Set(Array.isArray(parsed) ? parsed : []);
    } catch {
      return new Set();
    }
  }

  function toggleCategoryCollapsed(key) {
    const collapsed = storeMode ? storeCollapsed : getCollapsedCategories();
    if (collapsed.has(key)) collapsed.delete(key);
    else collapsed.add(key);
    if (!storeMode) localStorage.setItem(collapsedCategoriesStorageKey(), JSON.stringify([...collapsed]));
    renderShopping();
  }

  function fillCategorySelect(select, { includeAll = false, selected = null, allowAdd = true } = {}) {
    if (!select) return;
    const wanted = selected ?? select.value;
    const options = [];
    if (includeAll) options.push(`<option value="all">${esc(t("shopping.allCategories"))}</option>`);
    options.push(...allShoppingCategories().map(category =>
      `<option value="${esc(category.key)}">${esc(category.emoji || "📦")} ${esc(categoryLabel(category.key))}</option>`
    ));
    if (allowAdd && !includeAll) {
      options.push(`<option value="__add_category__">＋ ${esc(t("shopping.addCategory"))}</option>`);
    }
    select.innerHTML = options.join("");
    if ([...select.options].some(option => option.value === wanted)) select.value = wanted;
    else select.value = includeAll ? "all" : fallbackCategoryKey();
  }

  function renderCategoryControls() {
    fillCategorySelect($("shoppingCategory"), { selected: newShoppingCategory, allowAdd: true });
    fillCategorySelect($("shoppingCategoryFilter"), { includeAll: true, selected: shoppingCategoryFilter, allowAdd: false });
    const editSelect = $("shoppingEditCategory");
    if (editSelect) {
      const wanted = editSelect.dataset.lastValue || editSelect.value || fallbackCategoryKey();
      fillCategorySelect(editSelect, { selected: wanted, allowAdd: true });
      editSelect.dataset.lastValue = editSelect.value;
    }
    if ($("shoppingCategoryTriggerLabel")) $("shoppingCategoryTriggerLabel").textContent = categoryDisplay(newShoppingCategory || fallbackCategoryKey());
    if ($("shoppingCategoryFilterTriggerLabel")) $("shoppingCategoryFilterTriggerLabel").textContent = shoppingCategoryFilter === "all" ? t("shopping.allCategories") : categoryDisplay(shoppingCategoryFilter);
    if ($("shoppingEditCategoryTriggerLabel") && editSelect) $("shoppingEditCategoryTriggerLabel").textContent = categoryDisplay(editSelect.value || fallbackCategoryKey());
    const historySelect = $("historyEditCategory");
    if (historySelect) {
      const wanted = historySelect.dataset.lastValue || historySelect.value || fallbackCategoryKey();
      fillCategorySelect(historySelect, { selected: wanted, allowAdd: false });
      historySelect.dataset.lastValue = historySelect.value;
      $("historyEditCategoryLabel").textContent = categoryDisplay(historySelect.value || fallbackCategoryKey());
    }
    if (!$("categoryPickerSheet")?.classList.contains("hidden")) renderCategoryPicker();
  }

  function applyLanguage() {
    document.documentElement.lang = currentLang === "uk" ? "en-GB" : "fr";

    qsa("[data-i18n]").forEach(el => {
      el.textContent = t(el.dataset.i18n);
    });
    qsa("[data-i18n-placeholder]").forEach(el => {
      el.placeholder = t(el.dataset.i18nPlaceholder);
    });
    qsa("[data-i18n-aria]").forEach(el => {
      el.setAttribute("aria-label", t(el.dataset.i18nAria));
    });
    qsa("[data-i18n-title]").forEach(el => {
      el.title = t(el.dataset.i18nTitle);
    });
    qsa("[data-lang]").forEach(button => {
      button.classList.toggle("active", button.dataset.lang === currentLang);
      button.setAttribute?.("aria-pressed", String(button.dataset.lang === currentLang));
    });

    const householdInput = $("householdName");
    if (householdInput) {
      const knownDefaults = [translations.fr["onboarding.defaultHome"], translations.uk["onboarding.defaultHome"]];
      if (!householdInput.value || knownDefaults.includes(householdInput.value)) {
        householdInput.value = t("onboarding.defaultHome");
      }
    }

    renderCategoryControls();
    setSyncState();
    showPage(currentPage, false);
    if (household) renderAll();
    else renderShoppingSuggestions(false);
    updateHomePurchaseActionLabels();
  }

  function setLanguage(lang) {
    if (!translations[lang]) return;
    currentLang = lang;
    localStorage.setItem("lista_lang", lang);
    applyLanguage();
  }

  function positionActionToast() {
    const el = $("toast");
    const viewport = window.visualViewport;
    if (!el || !viewport) return;
    if (Number.isFinite(viewport.height) && viewport.height > 0) {
      // Centre in the visible area, including when the mobile keyboard is open.
      const top = (viewport.offsetTop || 0) + viewport.height * 0.44;
      el.style.setProperty("--action-toast-top", `${top}px`);
      $("deleteDialog")?.style.setProperty("--action-toast-top", `${top}px`);
    }
  }

  // CASAMI feedback: violet = adding; mint = confirmed; gold = warning or deletion.
  function showToast(message, tone = "confirmation", undo = null) {
    const el = $("toast");
    el.textContent = `${tone === "warning" ? "!" : "✓"} ${message}`;
    el.classList.toggle("toast-add", tone === "add");
    el.classList.toggle("toast-warning", tone === "warning");
    el.classList.toggle("toast-deletion", tone === "deletion");
    positionActionToast();
    el.classList.add("show");
    clearTimeout(toastTimer);
    el.classList.toggle("with-undo", !!undo);
    if (undo) {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "undo-action";
      button.textContent = currentLang === "uk" ? "Undo" : "Annuler";
      button.onclick = () => {
        if (button.disabled || !el.classList.contains("show")) return;
        button.disabled = true;
        el.classList.remove("show");
        return undo();
      };
      el.appendChild(button);
    }
    toastTimer = setTimeout(() => {
      el.classList.remove("show");
      el.querySelector?.(".undo-action")?.remove();
    }, undo ? 5000 : 2700);
  }

  function showActionFeedback(key, name, tone = "confirmation") {
    showToast(t(key).replace("{name}", () => name ?? ""), tone);
  }

  function setView(name) {
    if (name !== "app" && storeMode) setStoreMode(false, false);
    if (name !== "app") finishSplash();
    const enteringApp = name === "app" && views.app.classList.contains("hidden");
    Object.entries(views).forEach(([key, el]) => el.classList.toggle("hidden", key !== name));
    document.documentElement.classList.toggle("casami-app-open", name === "app");
    if (enteringApp) {
      // The document stays still; only the app's content pane scrolls.
      window.scrollTo(0, 0);
      if ($("appScroll")) $("appScroll").scrollTop = 0;
    }
  }

  let readState = "loading", liveState = "connecting", refreshTimer;
  const activeChanges = new Set();
  function setSyncState() {
    const state = navigator.onLine === false ? "offline" :
      readState === "error" || liveState === "error" ? "retry" :
      readState !== "ready" || liveState !== "ready" || activeChanges.size ? "loading" : "synced";
    $("syncButton").dataset.state = state;
    $("syncText").textContent = state === "loading" ? (currentLang === "uk" ? "Syncing…" : "Actualisation…") :
      state === "retry" ? (currentLang === "uk" ? "Retry sync" : "Réessayer") : t("sync." + state);
  }

  function queueRefresh() {
    clearTimeout(refreshTimer);
    refreshTimer = setTimeout(() => {
      if (household && user && navigator.onLine !== false) loadAll();
    }, 140);
  }

  function resumeSync() {
    if (!household || !user || navigator.onLine === false) return setSyncState();
    if (!realtimeChannel || liveState === "error") subscribeRealtime();
    loadAll();
  }

  function setLoading(button, isLoading, label) {
    if (!button) return;
    if (isLoading) {
      button.dataset.originalText = button.textContent;
      button.textContent = label || (currentLang === "uk" ? "Loading…" : "Chargement…");
      button.disabled = true;
    } else {
      button.textContent = button.dataset.originalText || button.textContent;
      button.disabled = false;
      applyLanguage();
    }
  }

  function passwordResetRedirectUrl() {
    return `${window.location.origin}${window.location.pathname}`;
  }

  function recoveryMarkerInUrl() {
    const hash = new URLSearchParams(window.location.hash.replace(/^#/, ""));
    const query = new URLSearchParams(window.location.search);
    return hash.get("type") === "recovery" || query.get("type") === "recovery";
  }

  function setAuthPanel(mode = "login") {
    const forms = {
      login: $("loginForm"),
      signup: $("signupForm"),
      forgot: $("forgotPasswordForm"),
      reset: $("resetPasswordForm")
    };
    Object.entries(forms).forEach(([key, form]) => form?.classList.toggle("hidden", key !== mode));

    const tabs = $("authTabs");
    if (tabs) tabs.classList.toggle("hidden", mode === "forgot" || mode === "reset");

    if (mode === "login" || mode === "signup") {
      qsa("[data-auth-tab]").forEach(button => {
        button.classList.toggle("active", button.dataset.authTab === mode);
      });
    }

    if (mode === "reset") {
      setView("auth");
      requestAnimationFrame(() => $("newPassword")?.focus());
    }
  }

  function enterPasswordRecovery() {
    passwordRecoveryMode = true;
    setView("auth");
    setAuthPanel("reset");
  }

  async function requestPasswordReset(event) {
    event.preventDefault();
    const button = event.submitter;
    const email = $("forgotPasswordEmail").value.trim();
    if (!email) return;

    setLoading(button, true, currentLang === "uk" ? "Sending…" : "Envoi…");
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: passwordResetRedirectUrl()
    });
    setLoading(button, false);

    if (error) {
      console.error("Password reset email error", error);
      const message = String(error.message || "");
      if (error.status === 429 || /rate|too many|limit/i.test(message)) {
        showToast(t("toast.resetRateLimit"), "warning");
      } else {
        showToast(message || t("toast.resetEmailError"), "warning");
      }
      return;
    }

    showToast(t("toast.resetEmailSent"));
    setAuthPanel("login");
  }

  async function saveRecoveredPassword(event) {
    event.preventDefault();
    const button = event.submitter;
    const password = $("newPassword").value;
    const confirmation = $("confirmPassword").value;

    if (password.length < 8) return showToast(t("toast.passwordTooShort"), "warning");
    if (password !== confirmation) return showToast(t("toast.passwordMismatch"), "warning");

    setLoading(button, true, currentLang === "uk" ? "Saving…" : "Enregistrement…");
    const { data, error } = await supabase.auth.updateUser({ password });
    setLoading(button, false);

    if (error) {
      console.error("Password update error", error);
      showToast(error.message || t("toast.passwordUpdateError"), "warning");
      return;
    }

    user = data.user || user;
    passwordRecoveryMode = false;
    $("resetPasswordForm")?.reset();
    window.history.replaceState({}, document.title, passwordResetRedirectUrl());
    showToast(t("toast.passwordUpdated"));
    await routeForUser();
    finishSplash();
  }

  async function init() {
    applyLanguage();
    setSyncState();
    window.addEventListener("online", resumeSync);
    $("syncButton").addEventListener("click", resumeSync);
    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState === "visible") resumeSync();
    });
    window.addEventListener("offline", setSyncState);
    window.visualViewport?.addEventListener("resize", positionActionToast);
    window.visualViewport?.addEventListener("scroll", positionActionToast);

    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("./service-worker.js").catch(() => {});
    }

    bindUI();

    if (!configReady) {
      setView("auth");
      showToast(t("toast.config"), "warning");
      qsa("#loginForm button, #signupForm button").forEach(b => b.disabled = true);
      return;
    }

    const recoveryFromUrl = recoveryMarkerInUrl();

    supabase = window.supabase.createClient(cfg.SUPABASE_URL, cfg.SUPABASE_KEY, {
      auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true }
    });

    supabase.auth.onAuthStateChange((event, session) => {
      const previousUserId = user?.id || null;
      const nextUser = session?.user || null;
      if (previousUserId && previousUserId !== nextUser?.id) resetAccountView();
      user = nextUser;

      if (event === "PASSWORD_RECOVERY") {
        enterPasswordRecovery();
        return;
      }

      if (passwordRecoveryMode) {
        setView("auth");
        setAuthPanel("reset");
        return;
      }

      if (nextUser?.id === previousUserId) return;
      window.setTimeout(() => routeForUser(), 0);
    });

    const { data } = await supabase.auth.getSession();
    user = data.session?.user || null;

    if (recoveryFromUrl && user) {
      enterPasswordRecovery();
      return;
    }

    await routeForUser();
  }

  let routeVersion = 0, loadVersion = 0, viewedPurchase = null;
  function resetAccountView() {
    ++routeVersion;
    activeChanges.clear();
    lastConfirmation = completionNumber;
    readState = "loading";
    ++loadVersion;
    cleanupRealtime();
    if ($("deleteDialog").open) $("deleteDialog").close("cancel");
    closeSheets();
    closePhotoViewer();
    clearHomePurchasePreviewObjectUrl();
    for (const timers of [pendingPurchaseTimers, pendingHomePurchaseTimers]) {
      timers.forEach(timer => clearTimeout(timer));
      timers.clear();
    }
    for (const set of [pendingPurchases, pendingHomePurchases, syncingPurchases]) set.clear();
    homePurchasePhotoFile = homePurchaseActionId = homePurchaseEditingPhotoPath = null;
    homePurchaseRemovePhoto = false;
    homePurchasePhotoUrls.clear();
    household = pendingStyle = quoteDraftOwner = null;
    members = []; shopping = []; shoppingHistory = []; shoppingCategories = []; tasks = []; homePurchases = [];
    $("appView").querySelectorAll("input,textarea").forEach(field => {field.value = "";});
    qsa(".sheet-backdrop form").forEach(form => form.reset());
    $("toast").classList.remove("show");
    for (const id of ["homePurchaseList","homePurchasePhotoPreview","homePurchaseActionName","recentList",
        "priorityList","shoppingList","taskList","membersList","shoppingSuggestions","deleteQuestion","deleteDetail","toast"]) {
      $(id).textContent = "";
    }
    setView("auth");
  }

  async function routeForUser() {
    const route = ++routeVersion;
    cleanupRealtime();

    if (passwordRecoveryMode) {
      setView("auth");
      setAuthPanel("reset");
      return;
    }

    if (!user) {
      household = null;
      pendingStyle = null;
      quoteDraftOwner = null;
      members = [];
      shopping = [];
      shoppingHistory = [];
      shoppingCategories = [];
      tasks = [];
      homePurchases = [];
      homePurchasePhotoUrls = new Map();
      setView("auth");
      return;
    }

    const { data, error } = await supabase
      .from("household_members")
      .select("household_id, households(id,name,join_code,shared_quote)")
      .eq("user_id", user.id)
      .limit(1);

    if (route !== routeVersion) return;
    if (error) {
      console.error(error);
      showToast(t("toast.loadHomeError"), "warning");
      setView("onboarding");
      return;
    }

    const membership = data?.[0];
    if (!membership?.households) {
      setView("onboarding");
      return;
    }

    household = membership.households;
    readState = "loading";
    setSyncState();
    renderAll();
    setView("app");
    showPage("home");
    subscribeRealtime();
    await loadAll();
  }

  async function fetchShoppingHistory(householdId) {
    // The full library is available, not only the 100 most recent products.
    const all = [];
    const size = 200;
    for (let offset = 0; ; offset += size) {
      const { data, error } = await supabase.from("shopping_history")
        .select("*")
        .eq("household_id", householdId)
        .order("id", { ascending: true })
        .range(offset, offset + size - 1);
      if (error) return { error };
      const rows = data || [];
      all.push(...rows);
      if (rows.length < size) break;
    }
    return { data: all, error: null };
  }

  async function loadAll() {
    if (!supabase || !household || !user) return;
    const owner = user.id, home = household.id, version = ++loadVersion;
    const current = () => version === loadVersion && owner === user?.id && home === household?.id;

    clearTimeout(refreshTimer);
    readState = "loading";
    setSyncState();
    try {
      const [householdRes, membersRes, shoppingRes, tasksRes, historyRes, categoriesRes, homePurchasesRes] = await Promise.all([
        supabase
          .from("households")
          .select("id,name,join_code,shared_quote")
          .eq("id", household.id)
          .single(),
        supabase
          .from("household_members")
          .select("user_id, profiles(id,display_name,profile_icon,profile_color)")
          .eq("household_id", household.id),
        supabase
          .from("shopping_items")
          .select("*")
          .eq("household_id", household.id)
          .order("created_at", { ascending: false }),
        supabase
          .from("house_tasks")
          .select("*")
          .eq("household_id", household.id)
          .order("created_at", { ascending: false }),
        fetchShoppingHistory(household.id),
        supabase
          .from("shopping_categories")
          .select("*")
          .eq("household_id", household.id)
          .order("sort_order", { ascending: true }),
        supabase
          .from("home_purchases")
          .select("*")
          .eq("household_id", household.id)
          .order("created_at", { ascending: false })
      ]);

      if (!current()) return;
      if (householdRes.error || membersRes.error || shoppingRes.error || tasksRes.error || historyRes.error || categoriesRes.error || homePurchasesRes.error) {
        readState = "error";
        setSyncState();
        console.error(householdRes.error || membersRes.error || shoppingRes.error || tasksRes.error || historyRes.error || categoriesRes.error || homePurchasesRes.error);
        showToast(t("toast.syncError"), "warning");
        return;
      }

      household = householdRes.data || household;
      members = (membersRes.data || []).map(row => ({
        id: row.user_id,
        display_name: row.profiles?.display_name || (currentLang === "uk" ? "Member" : "Membre"),
        profile_icon: row.profiles?.profile_icon || "initial",
        profile_color: profileColor(row.profiles?.profile_color)
      }));
      shopping = shoppingRes.data || [];
      tasks = tasksRes.data || [];
      shoppingHistory = historyRes.data || [];
      shoppingCategories = categoriesRes.data || [];
      homePurchases = visiblePurchases(homePurchasesRes.data || [], home, owner);
      const visible = id => homePurchases.some(row => row.id === id);
      if (viewedPurchase && !visible(viewedPurchase)) closePhotoViewer();
      if (homePurchaseActionId && !visible(homePurchaseActionId)) {
        $("homePurchaseActionsSheet").classList.add("hidden");
        $("homePurchaseActionName").textContent = "";
        homePurchaseActionId = null;
      }
      if ($("homePurchaseId").value && !visible($("homePurchaseId").value)) {
        $("homePurchaseSheet").classList.add("hidden");
        $("homePurchaseForm").reset();
        $("homePurchasePhotoPreview").textContent = "";
        clearHomePurchasePreviewObjectUrl();
        homePurchasePhotoFile = null;
      }
      homePurchasePhotoUrls = new Map(homePurchases.filter(row => row.photo_path && homePurchasePhotoUrls.has(row.id))
        .map(row => [row.id, homePurchasePhotoUrls.get(row.id)]));
      renderAll();
      readState = "ready";
      setSyncState();
      finishSplash();
      if (!homePurchases.some(item => item.photo_path)) return;
      const urls = await refreshHomePurchasePhotoUrls();
      if (!current()) return;
      homePurchasePhotoUrls = urls;
      renderHomePurchases();
    } catch (error) {
      if (!current()) return;
      readState = "error";
      setSyncState();
      console.error("List refresh failed", error);
      showToast(t("toast.syncError"), "warning");
    }
  }

  function subscribeRealtime() {
    cleanupRealtime();
    const channel = supabase
      .channel(`household-${household.id}`)
      .on("postgres_changes", {
        event: "INSERT", schema: "public", table: "sync_events",
        filter: `household_id=eq.${household.id}`
      }, queueRefresh)
      .on("postgres_changes", {
        event: "INSERT", schema: "public", table: "household_members",
        filter: `household_id=eq.${household.id}`
      }, queueRefresh);
    realtimeChannel = channel;
    channel.subscribe((status) => {
        if (channel !== realtimeChannel) return;
        if (status === "SUBSCRIBED") {
          liveState = "ready";
          readState = "loading";
          queueRefresh();
        } else if (["CLOSED", "CHANNEL_ERROR", "TIMED_OUT"].includes(status)) {
          liveState = "error";
        }
        setSyncState();
      });
  }

  function cleanupRealtime() {
    clearTimeout(refreshTimer);
    const previous = realtimeChannel;
    realtimeChannel = null;
    liveState = "connecting";
    if (previous && supabase) supabase.removeChannel(previous);
  }

  function memberName(id) {
    return members.find(m => m.id === id)?.display_name || t("common.anyone");
  }

  function currentName() {
    return memberName(user?.id) || user?.user_metadata?.display_name || (currentLang === "uk" ? "you" : "vous");
  }

  function normaliseItemName(value = "") {
    return value
      .trim()
      .toLocaleLowerCase(currentLang === "uk" ? "en-GB" : "fr-FR")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/\s+/g, " ");
  }


  function urgentLabel(count) {
    if (currentLang === "uk") return `${count} urgent`;
    return `${count} urgent${count > 1 ? "s" : ""}`;
  }

  function updateHomeUrgentBadge(id, count) {
    const element = $(id);
    if (!element) return;
    element.textContent = urgentLabel(count);
    element.classList.toggle("hidden", !count);
  }

  // Defence in depth. Database and Storage access still require Supabase policies.
  function visiblePurchases(rows, home, owner) {
    return rows.filter(row => row.household_id === home &&
      (row.is_private === false || (row.is_private === true && row.created_by === owner)));
  }

  async function refreshHomePurchasePhotoUrls() {
    const urls = new Map();
    const items = homePurchases.filter(item => item.photo_path);
    await Promise.all(items.map(async item => {
      const { data, error } = await supabase.storage
        .from("home-purchases")
        .createSignedUrl(item.photo_path, 60 * 60 * 12);
      if (!error && data?.signedUrl) urls.set(item.id, data.signedUrl);
    }));
    return urls;
  }

  function clearHomePurchasePreviewObjectUrl() {
    if (homePurchasePreviewObjectUrl) {
      URL.revokeObjectURL(homePurchasePreviewObjectUrl);
      homePurchasePreviewObjectUrl = null;
    }
  }

  function renderHomePurchasePhotoEditor(url = "") {
    const preview = $("homePurchasePhotoPreview");
    const removeButton = $("homePurchaseRemovePhoto");
    const label = $("homePurchasePhotoLabel");
    if (!preview || !removeButton || !label) return;

    if (url) {
      preview.innerHTML = `<img src="${esc(url)}" alt="" />`;
      removeButton.classList.remove("hidden");
      label.textContent = t("purchase.changePhoto");
    } else {
      preview.innerHTML = `<span class="purchase-photo-placeholder"><svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="3"/><circle cx="9" cy="10" r="2"/><path d="m5 17 4.5-4 3.2 2.8 2.2-2 4.1 3.2"/></svg></span>`;
      removeButton.classList.add("hidden");
      label.textContent = t("purchase.addPhoto");
    }
  }

  async function prepareHomePurchasePhoto(file) {
    if (!file || !String(file.type || "").startsWith("image/")) throw new Error("invalid-photo");
    if (file.size > 15 * 1024 * 1024) throw new Error("photo-too-large");

    const sourceUrl = URL.createObjectURL(file);
    try {
      let image;
      try {
        image = await new Promise((resolve, reject) => {
          const img = new Image();
          img.onload = () => resolve(img);
          img.onerror = reject;
          img.src = sourceUrl;
        });
      } catch {
        return file;
      }

      const maxDimension = 1600;
      const ratio = Math.min(1, maxDimension / Math.max(image.naturalWidth || 1, image.naturalHeight || 1));
      if (ratio === 1 && file.size <= 2.5 * 1024 * 1024 && /image\/(jpeg|png|webp)/i.test(file.type)) return file;

      const canvas = document.createElement("canvas");
      canvas.width = Math.max(1, Math.round(image.naturalWidth * ratio));
      canvas.height = Math.max(1, Math.round(image.naturalHeight * ratio));
      const context = canvas.getContext("2d");
      context.drawImage(image, 0, 0, canvas.width, canvas.height);
      const blob = await new Promise((resolve, reject) => {
        canvas.toBlob(value => value ? resolve(value) : reject(new Error("photo-convert")), "image/jpeg", .84);
      });
      return new File([blob], `casami-${Date.now()}.jpg`, { type: "image/jpeg" });
    } finally {
      URL.revokeObjectURL(sourceUrl);
    }
  }

  async function uploadHomePurchasePhoto(item, file) {
    const prepared = await prepareHomePurchasePhoto(file);
    const oldPath = item.photo_path || null;
    const uuid = globalThis.crypto?.randomUUID?.() || `${Date.now()}-${Math.random().toString(16).slice(2)}`;
    const ext = prepared.type === "image/png" ? "png" : prepared.type === "image/webp" ? "webp" : "jpg";
    const path = `${item.household_id}/${item.id}/${uuid}.${ext}`;

    const { error: uploadError } = await supabase.storage
      .from("home-purchases")
      .upload(path, prepared, { contentType: prepared.type, upsert: false });
    if (uploadError) throw uploadError;

    const { error: updateError } = await supabase
      .from("home_purchases")
      .update({ photo_path: path, updated_at: new Date().toISOString() })
      .eq("id", item.id);
    if (updateError) {
      await supabase.storage.from("home-purchases").remove([path]);
      throw updateError;
    }

    if (oldPath && oldPath !== path) {
      await supabase.storage.from("home-purchases").remove([oldPath]);
    }
    return path;
  }

  async function removeHomePurchasePhoto(item) {
    if (!item?.photo_path) return;
    const oldPath = item.photo_path;
    const { error: removeError } = await supabase.storage.from("home-purchases").remove([oldPath]);
    if (removeError) throw removeError;
    const { error: updateError } = await supabase
      .from("home_purchases")
      .update({ photo_path: null, updated_at: new Date().toISOString() })
      .eq("id", item.id);
    if (updateError) throw updateError;
  }

  function renderAll() {
    $("greeting").textContent = currentLang === "uk"
      ? `Hello ${currentName()}!`
      : `Bonjour ${currentName()} !`;
    $("householdCode").textContent = household?.join_code || "—";

    const activeShopping = shopping.filter(x => !x.is_done).length;
    const boughtShopping = shopping.filter(x => x.is_done).length;
    const urgentShopping = shopping.filter(x => !x.is_done && x.is_urgent).length;
    const todoTasks = tasks.filter(x => !x.is_done);
    const activeHomePurchases = homePurchases.filter(x => x.status !== "bought");
    const boughtHomePurchases = homePurchases.filter(x => x.status === "bought");
    const urgentTasks = todoTasks.filter(x => x.is_urgent).length;
    const urgentPurchases = activeHomePurchases.filter(x => x.is_urgent).length;
    const urgent = urgentTasks + urgentPurchases;

    $("shoppingRemaining").textContent = activeShopping;
    $("urgentRemaining").textContent = urgent;
    $("tasksRemaining").textContent = todoTasks.length;
    $("homePurchaseRemaining").textContent = activeHomePurchases.length;
    updateHomeUrgentBadge("shoppingUrgentHome", urgentShopping);
    updateHomeUrgentBadge("taskUrgentHome", urgentTasks);
    updateHomeUrgentBadge("homePurchaseUrgent", urgentPurchases);

    $("homePurchaseTodoCount").textContent = `(${activeHomePurchases.length})`;
    $("homePurchaseBoughtCount").textContent = `(${boughtHomePurchases.length})`;
    $("shoppingCounter").textContent = currentLang === "uk" ? `${activeShopping} to buy` : `${activeShopping} à acheter`;
    $("shoppingTodoCount").textContent = `(${activeShopping})`;
    $("shoppingDoneCount").textContent = `(${boughtShopping})`;

    if ($("profileName")) $("profileName").textContent = currentName();
    if ($("profileEmail")) $("profileEmail").textContent = user?.email || "";
    renderSharedQuote();
    if ($("profileHouseholdName")) $("profileHouseholdName").textContent = household?.name || t("onboarding.defaultHome");
    if ($("profileMemberCount")) $("profileMemberCount").textContent = members.length;

    renderCategoryControls();
    renderShopping();
    renderTasks();
    renderHomePurchases();
    renderPriority();
    renderRecent();
    renderMembers();
    renderAssignees();
    renderProfileStyle();
    renderShoppingSuggestions(false);
    updateShoppingHistoryUI();
    updateHomePurchaseActionLabels();
  }

  function compareShoppingNames(a, b) {
    return a.name.localeCompare(b.name, currentLang === "uk" ? "en-GB" : "fr-FR", {
      sensitivity: "base", numeric: true
    }) || String(a.id).localeCompare(String(b.id));
  }

  function renderShopping() {
    const host = $("shoppingList");
    const done = !storeMode && shoppingFilter === "done";

    let shown = shopping.filter(item => !syncingPurchases.has(item.id) && Boolean(item.is_done) === done);
    if (!storeMode && shoppingCategoryFilter !== "all") shown = shown.filter(item => (item.category || "other") === shoppingCategoryFilter);

    if (storeMode) $("storeRemaining").textContent = shown.length + " " + t("shopping.toBuy").toLowerCase();
    $("clearBoughtBtn").classList.toggle("hidden", !done || !shown.length);
    $("clearBoughtLabel").textContent = t("batch.label").replace("{n}", shown.length);
    if (!shown.length) {
      host.innerHTML = `<div class="empty-state">${storeMode ? t("store.empty") : shopping.length ? t("shopping.emptyView") : t("shopping.empty")}</div>`;
      return;
    }

    // Keep urgent articles at the top without changing the saved category order.
    const urgent = shown.filter(item => !done && item.is_urgent).sort(compareShoppingNames);
    const ordered = shown.filter(item => done || !item.is_urgent).sort((a, b) =>
      categoryRank(a.category || "other") - categoryRank(b.category || "other") ||
      compareShoppingNames(a, b)
    );

    const groups = new Map();
    ordered.forEach(item => {
      const key = categoryMeta(item.category || "other").key;
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key).push(item);
    });

    const renderItem = (item, showCategory = false) => {
      const pending = pendingPurchases.has(item.id);
      const checked = item.is_done || pending;
      const statusClasses = [
        item.is_done ? "done" : "",
        pending ? "purchase-pending" : ""
      ].filter(Boolean).join(" ");

      const toggleAttrs = `data-shopping-toggle="${esc(item.id)}" role="checkbox" aria-checked="${!!checked}"`;
      const checkClass = checked ? "check-button checked" : "check-button";
      const tick = `<span aria-hidden="true">${checked ? "✓" : ""}</span>`;
      const details = `<span class="item-content">
            <span class="item-title">${esc(item.name)}</span>
            <span class="item-meta">${item.is_urgent && !item.is_done ? `<span class="badge urgent">${esc(t("common.urgent"))}</span>` : ""}${showCategory && (storeMode || shoppingCategoryFilter === "all") ? `<span class="badge category">${esc(categoryDisplay(item.category || fallbackCategoryKey()))}</span>` : ""}</span>
          </span>
          ${item.quantity ? `<span class="badge quantity">${esc(displayMeasure(item.quantity))}</span>` : ""}`;
      // One native click target for the entire in-store row, including its quantity.
      if (storeMode) return `
        <button type="button" class="list-item store-row ${statusClasses}" ${toggleAttrs}>
          <span class="${checkClass}">${tick}</span>
          ${details}
        </button>
      `;
      return `
        <div class="list-item ${statusClasses}">
          <button class="${checkClass}" ${toggleAttrs} aria-label="${currentLang === "uk" ? "Bought" : "Acheté"} · ${esc(item.name)}">${tick}</button>
          ${details}
          <button class="item-menu" data-shopping-menu="${item.id}" aria-label="${esc(t("shopping.options"))} · ${esc(item.name)}">${menuDots}</button>
        </div>
      `;
    };

    const renderStatusSection = (items, label, kind) => items.length ? `
      <section class="shopping-category-group shopping-status-section shopping-status-${kind}">
        <div class="shopping-status-heading">
          <span class="category-title-wrap">${kind === "urgent" ? '<span class="shopping-priority-symbol" aria-hidden="true">!</span>' : ""}<strong>${esc(label)}</strong></span>
          <span class="category-count">${items.length}</span>
        </div>
        <div class="shopping-category-items">${items.map(item => renderItem(item, true)).join("")}</div>
      </section>
    ` : "";

    const collapsed = storeMode ? storeCollapsed : getCollapsedCategories();
    const categorySections = [...groups.entries()].map(([key, items]) => {
      const meta = categoryMeta(key);
      const isCollapsed = collapsed.has(key);
      return `
        <section class="shopping-category-group ${isCollapsed ? "collapsed" : ""}" data-category-group="${esc(key)}">
          <div class="shopping-category-header">
            <button type="button" class="shopping-category-toggle" data-category-toggle="${esc(key)}" aria-expanded="${isCollapsed ? "false" : "true"}" aria-label="${esc(isCollapsed ? t("category.expand") : t("category.collapse"))} · ${esc(categoryLabel(key))}">
              <span class="category-title-wrap"><span class="category-emoji">${esc(meta.emoji || "📦")}</span><strong>${esc(categoryLabel(key))}</strong></span>
              <span class="category-count">${items.length}</span>
              <span class="category-chevron" aria-hidden="true">⌄</span>
            </button>
            <button type="button" class="category-menu-button category-drag-handle" data-category-menu="${esc(key)}" data-category-drag="${esc(key)}" aria-label="${esc(t("category.options"))} · ${esc(categoryLabel(key))}">${menuDots}</button>
          </div>
          <div class="shopping-category-items ${isCollapsed ? "hidden" : ""}">${items.map(item => renderItem(item)).join("")}</div>
        </section>
      `;
    }).join("");

    host.innerHTML = renderStatusSection(urgent, t("shopping.urgentToBuy"), "urgent") + categorySections;
  }

  function renderTasks() {
    const host = $("taskList");
    let shown = tasks.filter(row => !activeChanges.has("house_tasks/" + row.id));

    if (taskFilter === "todo") shown = shown.filter(tk => !tk.is_done);
    if (taskFilter === "done") shown = shown.filter(tk => tk.is_done);

    shown.sort((a, b) =>
      Number(a.is_done) - Number(b.is_done) ||
      Number(b.is_urgent) - Number(a.is_urgent) ||
      new Date(b.created_at) - new Date(a.created_at)
    );

    if (!shown.length) {
      host.innerHTML = `<div class="empty-state">${t("house.empty")}</div>`;
      return;
    }

    host.innerHTML = shown.map(task => `
      <div class="list-item ${task.is_done ? "done" : ""}">
        <button class="check-button ${task.is_done ? "checked" : ""}" data-task-toggle="${task.id}" role="checkbox" aria-checked="${!!task.is_done}" aria-label="${currentLang === "uk" ? "Completed" : "Terminée"} · ${esc(task.title)}"><span aria-hidden="true">${task.is_done ? "✓" : ""}</span></button>
        <div class="item-content">
          <div class="item-title">${esc(task.title)}</div>
          <div class="item-meta">
            ${task.is_urgent && !task.is_done ? `<span class="badge urgent">${esc(t("common.urgent"))}</span>` : ""}
            <span class="badge person">${esc(task.assignee ? memberName(task.assignee) : t("common.anyone"))}</span>
          </div>
        </div>
        <button class="item-menu" data-task-edit="${task.id}" aria-label="${esc(t("common.edit"))} · ${esc(task.title)}">${menuDots}</button>
      </div>
    `).join("");
  }

  function renderPriority() {
    const priorities = [
      ...tasks.filter(task => !task.is_done && task.is_urgent).map(task => ({
        kind: "task", id: task.id, title: task.title, assignee: task.assignee, created_at: task.created_at
      })),
      ...homePurchases.filter(item => item.status !== "bought" && item.is_urgent).map(item => ({
        kind: "purchase", id: item.id, title: item.title, assignee: item.assignee, created_at: item.created_at
      }))
    ].sort((a, b) => new Date(b.created_at) - new Date(a.created_at)).slice(0, 3);
    const host = $("priorityList");
    if (!priorities.length) {
      host.className = "priority-list empty-state compact-empty";
      host.innerHTML = t("home.noUrgent");
      return;
    }
    host.className = "priority-list";
    host.innerHTML = priorities.map(item => `
      <div class="priority-row">
        <span class="priority-alert">!</span>
        <div class="priority-main">
          <strong>${esc(item.title)}</strong>
          <small>${esc(item.kind === "purchase" ? t("recent.purchase") : t("home.today"))} · ${esc(item.assignee ? memberName(item.assignee) : t("common.anyone"))}</small>
        </div>
        <button class="priority-check" ${item.kind === "purchase" ? `data-home-purchase-toggle="${item.id}"` : `data-task-toggle="${item.id}"`} aria-label="${esc(item.kind === "purchase" ? t("purchase.bought") : t("house.done"))}"></button>
      </div>
    `).join("");
  }

  function relativeTime(iso) {
    const date = new Date(iso);
    const seconds = Math.max(0, Math.floor((Date.now() - date.getTime()) / 1000));
    if (seconds < 60) return t("time.now");
    const minutes = Math.floor(seconds / 60);
    if (minutes < 60) return currentLang === "uk" ? `${minutes} min ago` : `il y a ${minutes} min`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return currentLang === "uk" ? `${hours} hr ago` : `il y a ${hours} h`;
    const days = Math.floor(hours / 24);
    if (days === 1) return t("time.yesterday");
    return currentLang === "uk" ? `${days} days ago` : `il y a ${days} j`;
  }

  function renderRecent() {
    const host = $("recentList");
    const recent = [
      ...shopping.map(item => ({ kind: "shopping", title: item.name, created_at: item.created_at })),
      ...tasks.map(item => ({ kind: "house", title: item.title, created_at: item.created_at })),
      ...homePurchases.map(item => ({ kind: "purchase", title: item.title, created_at: item.created_at }))
    ]
      .sort((a, b) => new Date(b.created_at) - new Date(a.created_at))
      .slice(0, 3);

    if (!recent.length) {
      host.className = "recent-list empty-state compact-empty";
      host.innerHTML = t("home.noRecent");
      return;
    }

    host.className = "recent-list";
    host.innerHTML = recent.map(item => {
      const label = item.kind === "shopping" ? t("recent.shopping") : item.kind === "purchase" ? t("recent.purchase") : t("recent.house");
      const icon = item.kind === "shopping"
        ? `<svg viewBox="0 0 24 24"><circle cx="9" cy="20" r="1.3"/><circle cx="18" cy="20" r="1.3"/><path d="M3 4h2l2.3 10.2a2 2 0 0 0 2 1.6h7.8a2 2 0 0 0 2-1.6L21 8H7"/></svg>`
        : item.kind === "purchase"
          ? `<svg viewBox="0 0 24 24"><path d="M6 7h12l1 13H5L6 7Z"/><path d="M9 7V5a3 3 0 0 1 6 0v2"/></svg>`
          : `<svg viewBox="0 0 24 24"><path d="M3 11.2 12 3l9 8.2"/><path d="M5.5 9.5V21h13V9.5"/></svg>`;
      return `
        <div class="recent-row">
          <span class="recent-icon ${item.kind === "house" ? "house" : item.kind === "purchase" ? "purchase" : ""}">${icon}</span>
          <div class="recent-copy">
            <strong>${esc(item.title)}</strong>
            <small>${esc(label)} · ${esc(relativeTime(item.created_at))}</small>
          </div>
        </div>
      `;
    }).join("");
  }

  function renderMembers() {
    $("membersList").innerHTML = members.map(member => `
      <div class="member-row"><div class="avatar member-profile-avatar" style="--profile-color:${esc(profileColor(member.profile_color))}">${esc(profileIcon(member))}</div><strong>${esc(member.display_name)}</strong></div>
    `).join("");
  }

  function quoteOwner() {
    return household && user ? user.id + "/" + household.id : null;
  }

  function renderSharedQuote() {
    const saved = household?.shared_quote || t("home.quote");
    $("sharedHomeQuote").textContent = saved;
    if (!quoteDraftOwner || quoteDraftOwner !== quoteOwner()) {
      quoteDraftOwner = null;
      $("sharedQuoteInput").value = saved;
    }
  }

  function renderProfileStyle() {
    const me = currentMember() || { display_name: currentName(), profile_color: profileStyleDraft.color, profile_icon: profileStyleDraft.icon };
    profileStyleDraft = pendingStyle && pendingStyle.id === user?.id
      ? pendingStyle.style
      : { color: profileColor(me.profile_color), icon: me.profile_icon || "initial" };
    const iconText = profileStyleDraft.icon === "initial" ? String(currentName() || "C").slice(0, 1).toUpperCase() : profileStyleDraft.icon;
    $("profileAvatar").textContent = iconText;
    $("profileAvatar").style.setProperty("--profile-color", profileStyleDraft.color);
    if ($("profileStylePreview")) {
      $("profileStylePreview").textContent = iconText;
      $("profileStylePreview").style.setProperty("--profile-color", profileStyleDraft.color);
    }
    const initialChoice = document.querySelector(".profile-initial-choice");
    if (initialChoice) initialChoice.textContent = String(currentName() || "C").slice(0, 1).toUpperCase();
    qsa("[data-profile-color]").forEach(button => {
      const active = button.dataset.profileColor.toUpperCase() === profileStyleDraft.color.toUpperCase();
      button.classList.toggle("active", active);
      button.setAttribute?.("aria-pressed", String(active));
    });
    qsa("[data-profile-icon]").forEach(button => {
      const active = button.dataset.profileIcon === profileStyleDraft.icon;
      button.classList.toggle("active", active);
      button.setAttribute?.("aria-pressed", String(active));
    });
  }

  function renderAssignees() {
    ["taskAssignee", "homePurchaseAssignee"].forEach(id => {
      const select = $(id);
      if (!select) return;
      const previous = select.value;
      select.innerHTML = `<option value="">${esc(t("common.anyone"))}</option>` + members.map(member =>
        `<option value="${member.id}">${esc(member.display_name)}</option>`
      ).join("");
      if ([...select.options].some(option => option.value === previous)) select.value = previous;
    });
  }

  function bindPageSwipes() {
    const area = $("appScroll");
    const pages = qsa(".nav-button").map(button => button.dataset.page);
    const blocked = () => document.querySelector(".sheet-backdrop:not(.hidden), #photoViewer:not(.hidden), dialog[open], .category-drag-active")
      || (window.visualViewport?.scale || 1) > 1;
    let start = null;
    const cancel = () => { start = null; };
    area.addEventListener("touchstart", event => {
      cancel();
      if (event.touches.length !== 1 || blocked() ||
          event.target.closest("input, textarea, select, [contenteditable], [data-category-drag], .switch, .toggle-line")) return;
      const point = event.touches[0];
      // Leave the screen edges to system navigation.
      if (point.clientX < 22 || point.clientX > window.innerWidth - 22) return;
      start = { x: point.clientX, y: point.clientY, id: point.identifier, page: currentPage, scroll: area.scrollTop };
    }, {passive:true});
    area.addEventListener("touchmove", event => {
      if (!start) return;
      if (event.touches.length !== 1) return cancel();
      const point = event.touches[0];
      const dy = Math.abs(point.clientY - start.y);
      if (dy > 10 && dy >= Math.abs(point.clientX - start.x)) cancel();
    }, {passive:true});
    area.addEventListener("touchcancel", cancel, {passive:true});
    area.addEventListener("touchend", event => {
      const from = start;
      cancel();
      const point = event.changedTouches[0];
      if (!from || !point || point.identifier !== from.id || event.touches.length ||
          from.page !== currentPage || Math.abs(area.scrollTop - from.scroll) > 4 || blocked()) return;
      const dx = point.clientX - from.x;
      if (Math.abs(dx) < 56 || Math.abs(dx) < 1.7 * Math.abs(point.clientY - from.y)) return;
      const index = pages.indexOf(from.page);
      const next = pages[index + (dx < 0 ? 1 : -1)];
      if (index < 0 || !next) return;
      if (event.cancelable) event.preventDefault();
      showPage(next);
      if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        $(next + "Page").animate?.([
          { transform: "translateX(" + (dx < 0 ? 32 : -32) + "px)", opacity: .7 },
          { transform: "translateX(0)", opacity: 1 }
        ], {duration:180, easing:"ease-out"});
      }
    }, {passive:false});
  }

  function showPage(page, rerender = true) {
    const nextPage = page || "home";
    const pageChanged = currentPage !== nextPage;
    if (storeMode && nextPage !== "shopping") setStoreMode(false, false);
    currentPage = nextPage;
    const entry = composerPages[nextPage];
    $("shoppingDock").classList.toggle("hidden", !entry);
    if (entry) {
      $("composerDockLabel").textContent = t(entry.label);
      $("openShoppingComposer").setAttribute?.("aria-controls", entry.sheet);
    }
    const labels = {
      home: "CASAMI",
      shopping: t(storeMode ? "store.title" : "nav.shopping"),
      house: t("nav.house"),
      purchases: t("nav.purchases"),
      profile: t("nav.profile")
    };
    qsa(".page").forEach(p => p.classList.remove("active"));
    const pageEl = $(`${currentPage}Page`);
    if (pageEl) pageEl.classList.add("active");
    qsa(".nav-button").forEach(button => {
      const active = button.dataset.page === currentPage;
      button.classList.toggle("active", active);
      button.setAttribute?.("aria-current", active ? "page" : "false");
    });
    if ($("pageTitle")) $("pageTitle").textContent = labels[currentPage] || "CASAMI";
    if (pageChanged && $("appScroll")) $("appScroll").scrollTop = 0;
    if (rerender && currentPage === "shopping") renderShoppingSuggestions(false);
  }

  function openTaskSheet(task = null) {
    $("taskForm").reset();
    $("taskId").value = task?.id || "";
    $("taskTitle").value = task?.title || "";
    $("taskAssignee").value = task?.assignee || "";
    $("taskUrgent").checked = !!task?.is_urgent;
    $("taskSheetTitle").textContent = task ? t("house.editTask") : t("house.newTask");
    $("deleteTaskBtn").classList.toggle("hidden", !task);
    showEditor("task", !!task);
  }

  function categoryPickerTitleForTarget() {
    if (categoryPickerTarget === "filter") return t("shopping.filterCategory");
    return t("shopping.category");
  }

  function renderCategoryPicker() {
    const host = $("categoryPickerList");
    if (!host) return;
    $("categoryPickerTitle").textContent = categoryPickerTitleForTarget();
    const selected = categoryPickerTarget === "filter"
      ? shoppingCategoryFilter
      : categoryPickerTarget === "edit"
        ? ($("shoppingEditCategory")?.value || fallbackCategoryKey())
        : categoryPickerTarget === "history"
          ? ($("historyEditCategory")?.value || fallbackCategoryKey())
          : newShoppingCategory;
    const historyOnly = categoryPickerTarget === "history";
    $("categoryPickerAdd").classList.toggle("hidden", historyOnly);
    $("categoryPickerHint").classList.toggle("hidden", historyOnly);
    const rows = [];
    if (categoryPickerTarget === "filter") {
      rows.push(`<div class="category-picker-row category-picker-all ${selected === "all" ? "selected" : ""}"><button class="category-picker-choice" type="button" data-category-choice="all"><span class="category-picker-icon">✦</span><strong>${esc(t("shopping.allCategories"))}</strong><span class="category-picker-check">${selected === "all" ? "✓" : ""}</span></button></div>`);
    }
    rows.push(...allShoppingCategories().map(category => `
      <div class="category-picker-row ${historyOnly ? "category-picker-all" : ""} ${selected === category.key ? "selected" : ""}" data-category-key="${esc(category.key)}">
        <button class="category-picker-choice" type="button" data-category-choice="${esc(category.key)}"><span class="category-picker-icon">${esc(category.emoji || "📦")}</span><strong>${esc(categoryLabel(category.key))}</strong><span class="category-picker-check">${selected === category.key ? "✓" : ""}</span></button>
        ${historyOnly ? "" : `<button class="category-picker-drag" type="button" data-category-picker-drag="${esc(category.key)}" aria-label="${esc(t("category.dragHelp"))}" title="${esc(t("category.dragHelp"))}">${menuDots}</button>`}
      </div>
    `));
    host.innerHTML = rows.join("");
  }

  function openCategoryPicker(target) {
    document.activeElement?.blur?.();
    categoryPickerTarget = target;
    renderCategoryPicker();
    $("categoryPickerSheet").classList.remove("hidden");
  }

  function closeCategoryPicker() {
    $("categoryPickerSheet").classList.add("hidden");
    categoryPickerTarget = null;
  }

  function selectCategoryFromPicker(key) {
    if (categoryPickerTarget === "filter") {
      shoppingCategoryFilter = key || "all";
      $("shoppingCategoryFilter").value = shoppingCategoryFilter;
      renderShopping();
    } else if (categoryPickerTarget === "edit") {
      const chosen = categoryMeta(key).key;
      $("shoppingEditCategory").value = chosen;
      $("shoppingEditCategory").dataset.lastValue = chosen;
    } else if (categoryPickerTarget === "history") {
      const chosen = categoryMeta(key).key;
      $("historyEditCategory").value = chosen;
      $("historyEditCategory").dataset.lastValue = chosen;
    } else {
      newShoppingCategory = categoryMeta(key).key;
      $("shoppingCategory").value = newShoppingCategory;
    }
    closeCategoryPicker();
    renderCategoryControls();
  }

  async function saveCategoryOrder(visibleKeys) {
    const keys = visibleKeys.filter(Boolean);
    if (!keys.length) return;
    const full = allShoppingCategories().map(category => category.key);
    const visibleSet = new Set(keys);
    let index = 0;
    const merged = full.map(key => visibleSet.has(key) ? keys[index++] : key);
    const byKey = new Map(allShoppingCategories().map(category => [category.key, category]));
    const updates = merged.map((key, orderIndex) => {
      const category = byKey.get(key);
      if (!category?.id) return Promise.resolve({ error: null });
      return supabase.from("shopping_categories").update({ sort_order: (orderIndex + 1) * 10, updated_at: new Date().toISOString() }).eq("id", category.id);
    });
    const results = await Promise.all(updates);
    if (results.some(result => result.error)) {
      showToast(t("toast.updateError"), "warning");
      return;
    }
    await loadAll();
    if (!$("categoryPickerSheet").classList.contains("hidden")) renderCategoryPicker();
  }

  function bindCategoryDrag(container, handleSelector, rowSelector, keyFromRow) {
    if (!container) return;
    container.addEventListener("pointerdown", event => {
      const handle = event.target.closest(handleSelector);
      if (!handle || (event.pointerType === "mouse" && event.button !== 0)) return;
      const row = handle.closest(rowSelector);
      if (!row) return;
      const startX = event.clientX;
      const startY = event.clientY;
      let active = false;
      let cancelled = false;
      const delay = event.pointerType === "mouse" ? 180 : 320;
      const timer = setTimeout(() => {
        if (cancelled) return;
        active = true;
        row.classList.add("category-dragging");
        container.classList.add("category-drag-active");
        try { handle.setPointerCapture(event.pointerId); } catch {}
        if (navigator.vibrate) navigator.vibrate(18);
      }, delay);

      const move = moveEvent => {
        if (!active) {
          if (Math.hypot(moveEvent.clientX - startX, moveEvent.clientY - startY) > 10) {
            cancelled = true;
            clearTimeout(timer);
          }
          return;
        }
        moveEvent.preventDefault();
        const hit = document.elementFromPoint(moveEvent.clientX, moveEvent.clientY);
        const targetRow = hit?.closest(rowSelector);
        if (!targetRow || targetRow === row || !container.contains(targetRow)) return;
        const rect = targetRow.getBoundingClientRect();
        if (moveEvent.clientY < rect.top + rect.height / 2) container.insertBefore(row, targetRow);
        else container.insertBefore(row, targetRow.nextSibling);
      };

      const end = async () => {
        clearTimeout(timer);
        window.removeEventListener("pointermove", move);
        window.removeEventListener("pointerup", end);
        window.removeEventListener("pointercancel", end);
        if (!active) return;
        row.classList.remove("category-dragging");
        container.classList.remove("category-drag-active");
        categoryDragJustEnded = true;
        setTimeout(() => { categoryDragJustEnded = false; }, 350);
        const keys = [...container.querySelectorAll(rowSelector)].map(keyFromRow).filter(Boolean);
        await saveCategoryOrder(keys);
      };

      window.addEventListener("pointermove", move, { passive: false });
      window.addEventListener("pointerup", end, { once: true });
      window.addEventListener("pointercancel", end, { once: true });
    });
  }

  function openCategoryActions(key, fromPicker = false) {
    const category = allShoppingCategories().find(row => row.key === key);
    if (!category) return;
    categoryManagementTarget = fromPicker ? categoryPickerTarget : null;
    if (fromPicker) closeCategoryPicker();
    categoryActionKey = category.key;
    $("categoryActionName").textContent = categoryDisplay(category.key);

    const ordered = allShoppingCategories();
    const index = ordered.findIndex(row => row.key === category.key);
    $("categoryMoveUpAction").disabled = index <= 0;
    $("categoryMoveDownAction").disabled = index < 0 || index >= ordered.length - 1;
    $("categoryDeleteAction").disabled = !!category.is_fallback;
    $("categoryDeleteAction").classList.toggle("disabled-action", !!category.is_fallback);
    $("categoryActionsSheet").classList.remove("hidden");
  }

  function finishCategoryManagement() {
    const target = categoryManagementTarget;
    categoryManagementTarget = null;
    categoryActionKey = null;
    $("categoryActionsSheet").classList.add("hidden");
    $("categoryEditSheet").classList.add("hidden");
    if (target) openCategoryPicker(target);
  }

  function closeCategoryEditor() {
    if (categoryManagementTarget) finishCategoryManagement();
    else if (categoryEditorReturnTarget) {
      const target = categoryEditorReturnTarget;
      categoryEditorReturnTarget = null;
      $("categoryEditSheet").classList.add("hidden");
      openCategoryPicker(target);
    } else closeSheets();
  }

  function openCategoryEditor(category = null, returnTarget = null) {
    categoryEditorReturnTarget = returnTarget;
    $("categoryEditForm").reset();
    $("categoryEditId").value = category?.id || "";
    $("categoryEditTitle").textContent = category ? t("category.edit") : t("shopping.addCategory");
    $("categoryNameFr").value = category?.name_fr || "";
    $("categoryNameUk").value = category?.name_en || "";
    $("categoryEmoji").value = category?.emoji || "📦";
    $("categoryActionsSheet").classList.add("hidden");
    $("categoryEditSheet").classList.remove("hidden");
    setTimeout(() => $("categoryNameFr").focus(), 100);
  }

  async function saveCategory(event) {
    event.preventDefault();
    const id = $("categoryEditId").value;
    const nameFr = $("categoryNameFr").value.trim();
    const nameUk = $("categoryNameUk").value.trim();
    const emoji = $("categoryEmoji").value.trim() || "📦";
    if (!nameFr || !nameUk) return;

    let result;
    if (id) {
      result = await supabase
        .from("shopping_categories")
        .update({ name_fr: nameFr, name_en: nameUk, emoji, updated_at: new Date().toISOString() })
        .eq("id", id)
        .select()
        .single();
    } else {
      const maxOrder = allShoppingCategories().reduce((max, row) => Math.max(max, Number(row.sort_order || 0)), 0);
      result = await supabase
        .from("shopping_categories")
        .insert({
          household_id: household.id,
          name_fr: nameFr,
          name_en: nameUk,
          emoji,
          sort_order: maxOrder + 10,
          created_by: user.id
        })
        .select()
        .single();
    }

    if (result.error) return showToast(t("toast.updateError"), "warning");
    const createdKey = result.data?.category_key;
    const target = categoryEditorReturnTarget;
    categoryEditorReturnTarget = null;
    if (id && categoryManagementTarget) {
      await loadAll();
      finishCategoryManagement();
    } else if (target) {
      $("categoryEditSheet").classList.add("hidden");
      closeCategoryPicker();
      await loadAll();
    } else {
      closeSheets();
      await loadAll();
    }

    if (!id && createdKey && target === "new") {
      newShoppingCategory = createdKey;
      renderCategoryControls();
    } else if (!id && createdKey && target === "edit") {
      fillCategorySelect($("shoppingEditCategory"), { selected: createdKey, allowAdd: true });
      $("shoppingEditCategory").value = createdKey;
      $("shoppingEditCategory").dataset.lastValue = createdKey;
      $("shoppingEditSheet").classList.remove("hidden");
    } else if (!id && createdKey && target === "filter") {
      shoppingCategoryFilter = createdKey;
      renderCategoryControls();
      renderShopping();
    }

    showToast(t(id ? "category.updated" : "category.created"), id ? "confirmation" : "add");
  }

  async function moveCategory(direction) {
    const ordered = allShoppingCategories();
    const index = ordered.findIndex(row => row.key === categoryActionKey);
    const targetIndex = index + direction;
    if (index < 0 || targetIndex < 0 || targetIndex >= ordered.length) return;
    const current = ordered[index];
    const target = ordered[targetIndex];

    const currentOrder = Number(current.sort_order || index * 10 + 10);
    const targetOrder = Number(target.sort_order || targetIndex * 10 + 10);
    const first = await supabase.from("shopping_categories").update({ sort_order: targetOrder, updated_at: new Date().toISOString() }).eq("id", current.id);
    if (first.error) return showToast(t("toast.updateError"), "warning");
    const second = await supabase.from("shopping_categories").update({ sort_order: currentOrder, updated_at: new Date().toISOString() }).eq("id", target.id);
    if (second.error) return showToast(t("toast.updateError"), "warning");
    await loadAll();
    finishCategoryManagement();
  }

  function confirmDeletion(kind, name, detail = t(kind + ".deleteDetail")) {
    const dialog = $("deleteDialog");
    if (dialog.open) return Promise.resolve(false);
    $("deleteQuestion").textContent = t(kind + ".deleteConfirm").replace("{name}", () => name);
    $("deleteDetail").textContent = detail;
    $("deleteCancel").textContent = t("common.cancel");
    $("deleteAccept").textContent = t("common.delete");
    $("toast").classList.remove("show");
    dialog.returnValue = "cancel";
    positionActionToast();
    return new Promise(resolve => {
      dialog.addEventListener("close", () => resolve(dialog.returnValue === "delete"), { once: true });
      dialog.onclick = event => {
        if (event.target !== dialog) return;
        const rect = dialog.getBoundingClientRect();
        if (event.clientX < rect.left || event.clientX > rect.right ||
            event.clientY < rect.top || event.clientY > rect.bottom) dialog.close("cancel");
      };
      dialog.showModal();
    });
  }

  async function deleteCategory() {
    const category = allShoppingCategories().find(row => row.key === categoryActionKey);
    if (!category?.id) return;
    if (category.is_fallback) return showToast(t("category.fallbackProtected"), "warning");
    const homeId = household?.id;
    if (!await confirmDeletion("category", categoryDisplay(category.key))) return;
    if (homeId !== household?.id || categoryActionKey !== category.key) return;

    const { error } = await supabase.rpc("delete_shopping_category", { category_id: category.id });
    if (error) return showToast(t("toast.deleteError"), "warning");

    if (newShoppingCategory === category.key) newShoppingCategory = fallbackCategoryKey();
    if (shoppingCategoryFilter === category.key) shoppingCategoryFilter = "all";
    await loadAll();
    finishCategoryManagement();
    showToast(t("category.deleted"), "deletion");
  }

  function openShoppingActions(item) {
    if (!item) return;
    shoppingActionItemId = item.id;
    $("shoppingActionName").textContent = item.name;
    $("shoppingActionsSheet").classList.remove("hidden");
  }

  function openShoppingEditSheet(item) {
    if (!item) return;
    $("shoppingEditForm").reset();
    $("shoppingEditId").value = item.id;
    $("shoppingEditName").value = item.name || "";
    ensureQuantityValue($("shoppingEditQty"), item.quantity || "");
    fillCategorySelect($("shoppingEditCategory"), { selected: item.category || fallbackCategoryKey(), allowAdd: true });
    $("shoppingEditCategory").dataset.lastValue = item.category || fallbackCategoryKey();
    $("shoppingEditUrgent").checked = !!item.is_urgent;
    $("shoppingActionsSheet").classList.add("hidden");
    $("shoppingEditSheet").classList.remove("hidden");
    setTimeout(() => $("shoppingEditName").focus(), 100);
  }

  function closeSheets() {
    closeShoppingComposer();
    categoryManagementTarget = null;
    categoryActionKey = null;
    categoryPickerTarget = null;
    $("taskSheet").classList.add("hidden");
    $("shoppingActionsSheet").classList.add("hidden");
    $("shoppingEditSheet").classList.add("hidden");
    $("shoppingHistorySheet").classList.add("hidden");
    $("historyEditSheet").classList.add("hidden");
    $("categoryActionsSheet").classList.add("hidden");
    $("categoryEditSheet").classList.add("hidden");
    $("categoryPickerSheet").classList.add("hidden");
    $("homePurchaseSheet").classList.add("hidden");
    $("homePurchaseActionsSheet").classList.add("hidden");
    $("shareSheet").classList.add("hidden");
  }

  function setNewShoppingUrgent(value) {
    $("shoppingUrgent").checked = !!value;
  }

  function renderShoppingSuggestions(forceOpen = true) {
    const host = $("shoppingSuggestions");
    const input = $("shoppingName");
    if (!host || !input) return;

    if (!forceOpen && document.activeElement !== input) {
      host.classList.add("hidden");
      return;
    }

    const query = normaliseItemName(input.value);
    if (!query) { host.classList.add("hidden"); return; }
    const matches = shoppingHistory
      .filter(item => !query || normaliseItemName(item.display_name).includes(query))
      .sort((a, b) => {
        const aName = normaliseItemName(a.display_name);
        const bName = normaliseItemName(b.display_name);
        const aStarts = query && aName.startsWith(query) ? 1 : 0;
        const bStarts = query && bName.startsWith(query) ? 1 : 0;
        if (aStarts !== bStarts) return bStarts - aStarts;
        return new Date(b.last_used_at) - new Date(a.last_used_at);
      })
      .slice(0, 6);

    if (!matches.length) { host.classList.add("hidden"); return; }
    host.innerHTML = matches.map(item => `
      <button type="button" class="shopping-suggestion" data-history-id="${item.id}">
        <span class="suggestion-copy">
          <strong>${esc(item.display_name)}</strong>
          <small>${esc(t("shopping.historyHint"))}${item.last_quantity ? ` · ${esc(displayMeasure(item.last_quantity))}` : ""}</small>
        </span>
        <span class="suggestion-badges">
          <span class="badge category">${categoryMeta(item.last_category || fallbackCategoryKey()).emoji} ${esc(categoryLabel(item.last_category || fallbackCategoryKey()))}</span>
          ${item.last_urgent ? `<span class="badge urgent">${esc(t("common.urgent"))}</span>` : ""}
        </span>
      </button>
    `).join("");
    host.classList.remove("hidden");
  }

  function chooseShoppingHistory(id) {
    const historyItem = shoppingHistory.find(item => item.id === id);
    if (!historyItem) return;
    $("shoppingName").value = historyItem.display_name || "";
    ensureQuantityValue($("shoppingQty"), historyItem.last_quantity || "");
    newShoppingCategory = categoryMeta(historyItem.last_category || fallbackCategoryKey()).key;
    renderCategoryControls();
    setNewShoppingUrgent(!!historyItem.last_urgent);
    $("shoppingSuggestions").classList.add("hidden");
    $("shoppingName").blur?.();
  }

  function renderShoppingHistoryManager() {
    const host = $("shoppingHistoryList");
    const query = normaliseItemName($("shoppingHistorySearch").value);
    const previousTop = host.scrollTop;
    const collator = new Intl.Collator(currentLang === "uk" ? "en-GB" : "fr-FR", { sensitivity:"base", numeric:true });
    // Match emoji-prefixed names and put Tortellini before Aceto when typing "to".
    const matches = shoppingHistory.map(item => {
      const name = normaliseItemName(item.display_name);
      const plain = name.replace(/^[^\p{L}\p{N}]+/u, "") || name;
      return { item, plain, rank: plain === query ? 0 : plain.startsWith(query) ? 1 :
        plain.split(" ").some(word => word.startsWith(query)) ? 2 : name.includes(query) ? 3 : 4 };
    }).filter(row => row.rank < 4)
      .sort((a,b) => a.rank - b.rank || collator.compare(a.plain,b.plain) ||
        String(a.item.id).localeCompare(String(b.item.id))).map(row => row.item);
    $("historyResultsCount").textContent = matches.length;
    if (!matches.length) {
      host.innerHTML = `<div class="empty-state">${esc(t(shoppingHistory.length ? "history.noResults" : "shopping.noneHistory"))}</div>`;
      return;
    }
    host.innerHTML = matches.map(item => {
      const name = item.display_name;
      const label = key => esc(t(key).replace("{name}", () => name));
      return `<div class="history-library-row">
        <button type="button" class="history-library-use" data-history-use="${esc(item.id)}" aria-label="${label("history.use")}">
          <strong>${esc(name)}</strong>
          <span class="history-library-meta">
            <span class="badge category">${esc(categoryDisplay(item.last_category || fallbackCategoryKey()))}</span>
            ${item.last_quantity ? `<span class="badge quantity">${esc(displayMeasure(item.last_quantity))}</span>` : ""}
            ${item.last_urgent ? `<span class="badge urgent">${esc(t("common.urgent"))}</span>` : ""}
          </span>
        </button>
        <button class="history-library-action" type="button" data-history-edit="${esc(item.id)}" aria-label="${label("history.editName")}" title="${label("history.editName")}">✎</button>
        <button class="history-library-action history-library-delete" type="button" data-history-delete="${esc(item.id)}" aria-label="${label("history.deleteName")}" title="${label("history.deleteName")}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M9 7V4h6v3M7 7l1 13h8l1-13"/><path d="M10 11v5M14 11v5"/></svg></button>
      </div>`;
    }).join("");
    host.scrollTop = previousTop;
  }

  function updateShoppingHistoryUI() {
    $("shoppingHistoryCount").textContent = shoppingHistory.length;
    if (!$("shoppingHistorySheet").classList.contains("hidden")) renderShoppingHistoryManager();
  }

  let historyListTop = 0;
  let historyFromComposer = false;
  // On iOS a drag on a short list can pan the entire page above the keyboard.
  // Leave native scrolling inside the list and the existing handle gesture intact.
  function containHistoryScroll(panel, scroller) {
    let lastY;
    panel.addEventListener("touchstart", event => {
      lastY = event.touches.length === 1 ? event.touches[0].clientY : undefined;
    }, { passive: true });
    panel.addEventListener("touchmove", event => {
      if (lastY === undefined || event.touches.length !== 1 || !event.cancelable || window.visualViewport?.scale > 1) return;
      const y = event.touches[0].clientY;
      const dy = y - lastY;
      lastY = y;
      if (!dy || event.target.closest(".sheet-handle, .sheet-head, input, select, textarea")) return;
      const limit = scroller.scrollHeight - scroller.clientHeight;
      if (!scroller.contains(event.target) || limit <= 0 ||
          (dy > 0 && scroller.scrollTop <= 0) || (dy < 0 && scroller.scrollTop >= limit - 0.5)) {
        event.preventDefault();
      }
    }, { passive: false });
  }

  function openShoppingHistoryManager(fromComposer = false) {
    if (!household) return;
    $("shoppingName").blur();
    $("shoppingSuggestions").classList.add("hidden");
    historyFromComposer = fromComposer === true;
    if (historyFromComposer) closeShoppingComposer();
    $("shoppingHistorySearch").value = historyFromComposer ? $("shoppingName").value.trim() : "";
    $("shoppingHistorySheet").classList.remove("hidden");
    fitComposer();
    renderShoppingHistoryManager();
    $("shoppingHistoryList").scrollTop = 0;
  }

  function showRememberedComposer() {
    $("shoppingComposerSheet").classList.remove("hidden");
    $("openShoppingComposer").setAttribute("aria-expanded", "true");
    fitComposer();
  }

  function useRememberedItem(id) {
    if (!shoppingHistory.some(row => row.id === id)) return;
    historyFromComposer = false;
    closeShoppingHistoryManager();
    showPage("shopping", false);
    chooseShoppingHistory(id);
    showRememberedComposer();
    $("shoppingComposerSheet").querySelector(".buy-fields").scrollTop = 0;
  }

  function closeShoppingHistoryManager() {
    $("shoppingHistorySearch").blur();
    $("shoppingHistorySheet").classList.add("hidden");
    if (historyFromComposer) showRememberedComposer();
    historyFromComposer = false;
  }

  function openHistoryEditor(id) {
    const item = shoppingHistory.find(row => row.id === id);
    if (!item || historyWriteInFlight) return;
    historyListTop = $("shoppingHistoryList").scrollTop;
    $("shoppingHistorySearch").blur();
    $("shoppingHistorySheet").classList.add("hidden");
    $("historyEditForm").reset();
    $("historyEditId").value = item.id;
    $("historyEditName").value = item.display_name;
    ensureQuantityValue($("historyEditQty"), item.last_quantity || "");
    $("historyEditCategory").dataset.lastValue = item.last_category || fallbackCategoryKey();
    $("historyEditUrgent").checked = !!item.last_urgent;
    renderCategoryControls();
    $("historyEditSheet").classList.remove("hidden");
    fitComposer();
    $("historyEditForm").scrollTop = 0;
  }

  function closeHistoryEditor() {
    document.activeElement?.blur?.();
    $("historyEditSheet").classList.add("hidden");
    $("shoppingHistorySheet").classList.remove("hidden");
    fitComposer();
    renderShoppingHistoryManager();
    $("shoppingHistoryList").scrollTop = historyListTop;
  }

  async function saveHistoryEdit(event) {
    event.preventDefault();
    if (historyWriteInFlight || !household) return;
    const id = $("historyEditId").value;
    const name = $("historyEditName").value.trim();
    const item = shoppingHistory.find(row => row.id === id);
    if (!item || !name) return;
    const normalized = normaliseItemName(name);
    if (!normalized) return;
    if (shoppingHistory.some(row => row.id !== id && (
      row.normalized_name === normalized || normaliseItemName(row.display_name) === normalized
    ))) {
      showActionFeedback("history.duplicate", name, "warning");
      return;
    }
    const homeId = household.id;
    const quantity = readMeasure("historyEditQty");
    if (quantity === false) return;
    const payload = {
      display_name: name,
      normalized_name: normalized,
      last_quantity: quantity || null,
      last_category: categoryMeta($("historyEditCategory").value || fallbackCategoryKey()).key,
      last_urgent: $("historyEditUrgent").checked
    };
    historyWriteInFlight = true;
    const button = event.submitter || $("historyEditSave");
    button.disabled = true;
    try {
      const { data, error } = await supabase.from("shopping_history").update(payload)
        .eq("household_id", homeId).eq("id", id).select().single();
      if (error || !data) {
        if (error?.code === "23505") showActionFeedback("history.duplicate", name, "warning");
        else showToast(t("toast.updateError"), "warning");
        return;
      }
      if (household?.id !== homeId) return;
      // Preserve id, last-used date and use count; never touch live shopping rows.
      shoppingHistory = shoppingHistory.map(row => row.id === id ? data : row);
      if (!$("historyEditSheet").classList.contains("hidden")) closeHistoryEditor();
      updateShoppingHistoryUI();
      renderShoppingSuggestions(false);
      showActionFeedback("history.updated", name);
      await loadAll();
    } catch (error) {
      console.error("remembered item update", error);
      showToast(t("toast.updateError"), "warning");
    } finally {
      historyWriteInFlight = false;
      button.disabled = false;
    }
  }

  async function deleteHistoryItem(id, button) {
    if (historyWriteInFlight || !household) return;
    const item = shoppingHistory.find(row => row.id === id);
    const homeId = household.id;
    if (!item || !await confirmDeletion("history", item.display_name)) return;
    if (homeId !== household?.id || historyWriteInFlight) return;
    historyWriteInFlight = true;
    if (button) button.disabled = true;
    try {
      const { data, error } = await supabase.from("shopping_history").delete()
        .eq("household_id", homeId).eq("id", id).select("id").single();
      if (error || !data) {
        showToast(t("toast.deleteError"), "warning");
        return;
      }
      if (household?.id !== homeId) return;
      shoppingHistory = shoppingHistory.filter(row => row.id !== id);
      updateShoppingHistoryUI();
      renderShoppingSuggestions(false);
      showActionFeedback("history.deleted", item.display_name, "deletion");
      await loadAll();
    } catch (error) {
      console.error("remembered item deletion", error);
      showToast(t("toast.deleteError"), "warning");
    } finally {
      historyWriteInFlight = false;
      if (button) button.disabled = false;
    }
  }

  async function rememberShoppingItem(name, quantity, urgent, category) {
    if (!household || !name.trim()) return;
    const normalized = normaliseItemName(name);
    const existing = shoppingHistory.find(item => item.normalized_name === normalized);
    const payload = {
      household_id: household.id,
      normalized_name: normalized,
      display_name: name.trim(),
      last_quantity: quantity?.trim() || null,
      last_urgent: !!urgent,
      last_category: categoryMeta(category || fallbackCategoryKey()).key,
      use_count: (existing?.use_count || 0) + 1,
      last_used_at: new Date().toISOString()
    };

    const { error } = await supabase
      .from("shopping_history")
      .upsert(payload, { onConflict: "household_id,normalized_name" });
    if (error) console.error("shopping history", error);
  }

  function showShoppingFeedback(key, name) {
    showActionFeedback(key, name, key === "toast.shoppingAdded" ? "add" : "warning");
  }

  async function hasShoppingDuplicate(name, excludeId = null) {
    // Read the shared list again, so a recent addition from the other phone is checked too.
    const { data, error } = await supabase.from("shopping_items")
      .select("id,name,saved_for_later")
      .eq("household_id", household.id)
      .eq("is_done", false);
    if (error) throw error;
    const normalized = normaliseItemName(name);
    const existing = (data || []).find(item => item.id !== excludeId && normaliseItemName(item.name) === normalized);
    if (!existing) return false;
    showShoppingFeedback("toast.shoppingDuplicate", name);
    return true;
  }

  function showShoppingWriteError(error, name, fallbackKey) {
    // A database uniqueness constraint also protects against simultaneous writes.
    if (error?.code === "23505") showShoppingFeedback("toast.shoppingDuplicate", name);
    else {
      console.error("shopping write", error);
      showToast(t(fallbackKey), "warning");
    }
  }

  async function withShoppingWrite(name, errorKey, button, work) {
    if (shoppingWriteInFlight) return;
    shoppingWriteInFlight = true;
    if (button) button.disabled = true;
    const more = button === $("addShoppingBtn") ? $("addShoppingMore") : null;
    if (more) more.disabled = true;
    try {
      await work();
    } catch (error) {
      showShoppingWriteError(error, name, errorKey);
    } finally {
      shoppingWriteInFlight = false;
      if (more) more.disabled = false;
      if (button) button.disabled = false;
    }
  }

  async function addShopping(again = false) {
    const name = $("shoppingName").value.trim();
    const quantity = readMeasure("shoppingQty");
    if (quantity === false) return;
    const selectedCategory = $("shoppingCategory").value;
    const category = categoryMeta(selectedCategory === "__add_category__" ? newShoppingCategory : selectedCategory || newShoppingCategory).key;
    const urgent = !!$("shoppingUrgent").checked;
    if (!name || !household || !user) return;

    await withShoppingWrite(name, "toast.addShoppingError", $("addShoppingBtn"), async () => {
      if (await hasShoppingDuplicate(name)) return;

      const { error } = await supabase.from("shopping_items").insert({
        household_id: household.id,
        name,
        quantity: quantity || null,
        category,
        is_urgent: urgent,
        saved_for_later: false,
        created_by: user.id
      });
      if (error) throw error;

      // Preserve text the user may have started entering while the request was in flight.
      if ($("shoppingName").value.trim() === name &&
          readMeasure("shoppingQty", true) === quantity &&
          $("shoppingCategory").value === selectedCategory &&
          !!$("shoppingUrgent").checked === urgent) {
        $("shoppingName").value = "";
        ensureQuantityValue($("shoppingQty"), "");
        newShoppingCategory = fallbackCategoryKey();
        renderCategoryControls();
        setNewShoppingUrgent(false);
        $("shoppingSuggestions").classList.add("hidden");
        if (again && !$("shoppingComposerSheet").classList.contains("hidden")) {
          $("shoppingName").focus();
          $("shoppingName").scrollIntoView?.({block:"nearest"});
        } else closeShoppingComposer();
      }
      if (shoppingFilter !== "todo") {
        shoppingFilter = "todo";
        qsa("#shoppingFilters [data-shopping-filter]").forEach(tab => {
          const selected = tab.dataset.shoppingFilter === shoppingFilter;
          tab.classList.toggle("active", selected);
          tab.setAttribute("aria-pressed", String(selected));
        });
        renderShopping();
      }
      showShoppingFeedback("toast.shoppingAdded", name);
      await rememberShoppingItem(name, quantity, urgent, category);
      await loadAll();
    });
  }

  let completionNumber = 0, lastConfirmation = 0;
  function changeList(table) {
    return table === "shopping_items" ? shopping : table === "house_tasks" ? tasks : homePurchases;
  }
  function paintList(table) {
    if (table === "shopping_items") renderShopping();
    else if (table === "house_tasks") renderTasks();
    else renderHomePurchases();
  }

  // The returned server timestamp guards Undo against a newer change from another device.
  async function changeStatus(table, item, changes, message, reverse = null, expected = null) {
    const id = item.id, key = table + "/" + id;
    if (!user || !household || activeChanges.has(key)) return;
    if (navigator.onLine === false) {
      paintList(table);
      return showToast(t("sync.offline"), "warning");
    }
    const owner = user.id, home = household.id, session = routeVersion;
    const valid = () => user?.id === owner && household?.id === home && session === routeVersion;
    const serial = ++completionNumber;
    const groceries = table === "shopping_items";
    activeChanges.add(key);
    if (groceries) syncingPurchases.add(id);
    setSyncState();
    paintList(table);
    try {
      if (expected && groceries && await hasShoppingDuplicate(item.name, id)) return;
      if (!valid()) return;
      const patch = {...changes, updated_at:new Date().toISOString()};
      let query = supabase.from(table).update(patch).eq("household_id",home).eq("id",id);
      const stamp = expected || item.updated_at;
      if (stamp) query = query.eq("updated_at",stamp);
      const {data,error} = await query.select("id,updated_at");
      if (!valid()) return;
      const saved = data?.find(row => row.id === id);
      if (error || !saved) throw error || new Error("Status changed elsewhere");
      // Ignore reads started before this write completed.
      ++loadVersion;
      const committedAt = saved.updated_at;
      const current = changeList(table).find(row => row.id === id);
      if (current) Object.assign(current,patch,{updated_at:saved.updated_at});
      if (serial >= lastConfirmation) {
        lastConfirmation = serial;
        const undo = reverse && committedAt ? () => {
          if (!valid()) return;
          const row = changeList(table).find(row => row.id === id);
          if (!row) return showToast(t("toast.updateError"),"warning");
          return changeStatus(table, row, reverse, t(groceries ? "toast.backToList" :
            table === "house_tasks" ? "toast.taskReopened" : "purchase.backToList"), null, committedAt);
        } : null;
        showToast(message, "confirmation", undo);
      }
    } catch (error) {
      if (!valid()) return;
      readState = "error";
      if (error.code === "23505" && groceries) showShoppingFeedback("toast.shoppingDuplicate",item.name);
      else showToast(t("toast.updateError"),"warning");
    } finally {
      if (valid()) {
        activeChanges.delete(key);
        if (groceries) syncingPurchases.delete(id);
        paintList(table);
        if (readState !== "error") readState = "loading";
        setSyncState();
        queueRefresh();
      }
    }
  }

  async function completeShoppingAfterDelay(id) {
    pendingPurchaseTimers.delete(id);
    if (!pendingPurchases.delete(id)) return;
    const item = shopping.find(row => row.id === id);
    if (!item || item.is_done) return renderShopping();
    return changeStatus("shopping_items",item,{is_done:true,saved_for_later:false},
      t("toast.shoppingBought").replace("{name}", () => item.name),
      {is_done:false,saved_for_later:!!item.saved_for_later});
  }

  async function toggleShopping(id) {
    if (syncingPurchases.has(id)) return;
    const item = shopping.find(row => row.id === id);
    if (!item) return;

    if (pendingPurchases.has(id)) {
      clearTimeout(pendingPurchaseTimers.get(id));
      pendingPurchaseTimers.delete(id);
      pendingPurchases.delete(id);
      renderShopping();
      return;
    }

    if (item.is_done) {
      await withShoppingWrite(item.name, "toast.updateError", null, async () => {
        if (await hasShoppingDuplicate(item.name, id)) return;
        const { error } = await supabase.from("shopping_items")
          .update({ is_done: false, saved_for_later: false, updated_at: new Date().toISOString() })
          .eq("id", id);
        if (error) throw error;
        showToast(t("toast.backToList"));
        await loadAll();
      });
      return;
    }

    pendingPurchases.add(id);
    renderShopping();
    const timer = setTimeout(() => completeShoppingAfterDelay(id), 200);
    pendingPurchaseTimers.set(id, timer);
  }

  async function confirmRow(kind, title) {
    const home = household?.id, owner = user?.id;
    return !!home && !!owner && await confirmDeletion(kind, title) &&
      home === household?.id && owner === user?.id;
  }

  async function deleteShopping(id) {
    const item = shopping.find(row => row.id === id);
    if (!item || !await confirmRow("article", item.name)) return;
    if (pendingPurchases.has(id)) {
      clearTimeout(pendingPurchaseTimers.get(id));
      pendingPurchases.delete(id);
      pendingPurchaseTimers.delete(id);
    }
    const { data, error } = await supabase.from("shopping_items").delete()
      .eq("household_id", household.id).eq("id", id).eq("name", item.name).eq("is_done", item.is_done).select("id");
    if (error || !data?.length) return showToast(t("toast.deleteError"), "warning");
    shoppingActionItemId = null;
    closeSheets();
    showActionFeedback(item ? "toast.shoppingDeleted" : "toast.itemDeleted", item?.name, "deletion");
    await loadAll();
  }

  async function saveShoppingEdit(event) {
    event.preventDefault();
    const id = $("shoppingEditId").value;
    const name = $("shoppingEditName").value.trim();
    const quantity = readMeasure("shoppingEditQty");
    if (quantity === false) return;
    const categoryValue = $("shoppingEditCategory").value;
    const category = categoryMeta(categoryValue === "__add_category__" ? $("shoppingEditCategory").dataset.lastValue : categoryValue || fallbackCategoryKey()).key;
    const isUrgent = $("shoppingEditUrgent").checked;
    const item = shopping.find(row => row.id === id);
    if (!item || !name) return;

    await withShoppingWrite(name, "toast.updateError", event.submitter, async () => {
      if (!item.is_done && normaliseItemName(item.name) !== normaliseItemName(name) &&
          await hasShoppingDuplicate(name, id)) return;

      const { error } = await supabase.from("shopping_items")
        .update({
          name,
          quantity: quantity || null,
          category,
          is_urgent: isUrgent,
          updated_at: new Date().toISOString()
        })
        .eq("id", id);

      if (error) throw error;
      await rememberShoppingItem(name, quantity, isUrgent, category);
      closeSheets();
      showToast(t("toast.itemUpdated"));
      await loadAll();
    });
  }

  let clearingBought = false;
  async function clearBought() {
    if (clearingBought || shoppingFilter !== "done" || !household || !user) return;
    const home = household.id, owner = user.id, filter = shoppingCategoryFilter;
    const ids = shopping.filter(row => row.is_done && !syncingPurchases.has(row.id) &&
      (filter === "all" || (row.category || "other") === filter)).map(row => row.id);
    if (!ids.length) return showToast(t("toast.noBought"), "warning");
    const count = t(ids.length === 1 ? "batch.single" : "batch.plural").replace("{n}", ids.length);
    const scope = filter === "all" ? t("shopping.allCategories") : t("batch.scope") + " · " + categoryDisplay(filter);
    const current = () => home === household?.id && owner === user?.id;
    const button = $("clearBoughtBtn");
    clearingBought = true;
    try {
      if (!await confirmDeletion("batch", count, scope + " — " + t("batch.deleteDetail")) ||
          !current() || shoppingFilter !== "done" || shoppingCategoryFilter !== filter) return;
      button.disabled = true;
      let removed = 0;
      // Keep requests small, and only delete confirmed IDs still matching the selected scope.
      for (let i = 0; i < ids.length; i += 50) {
        if (!current()) return;
        let query = supabase.from("shopping_items").delete().eq("household_id", home)
          .eq("is_done", true).in("id", ids.slice(i, i + 50));
        if (filter !== "all") query = query.eq("category", filter);
        const {data, error} = await query.select("id");
        if (error || !data) break;
        removed += data.length;
      }
      if (!current()) return;
      showToast(t(removed === ids.length ? "toast.boughtCleared" : "batch.partial"),
        removed === ids.length ? "deletion" : "warning");
      await loadAll();
    } catch {
      if (current()) { showToast(t("batch.partial"), "warning"); await loadAll(); }
    } finally {
      clearingBought = false;
      button.disabled = false;
    }
  }

  function setHouseMode(mode) {
    if (mode === "purchases") showPage("purchases");
    else if (mode === "tasks") showPage("house");
  }

  function formatPrice(value) {
    if (value === null || value === undefined || value === "") return "";
    const number = Number(value);
    if (!Number.isFinite(number)) return "";
    return new Intl.NumberFormat(currentLang === "uk" ? "en-GB" : "fr-FR", {
      style: "currency", currency: "EUR", maximumFractionDigits: 2
    }).format(number);
  }

  function safeExternalUrl(value) {
    const url = String(value || "").trim();
    return /^https?:\/\//i.test(url) ? url : "";
  }

  function renderHomePurchases() {
    const host = $("homePurchaseList");
    if (!host) return;
    const shown = homePurchases.filter(item => !activeChanges.has("home_purchases/" + item.id) && (item.status === "bought") === (homePurchaseFilter === "bought"));
    shown.sort((a, b) =>
      Number(b.is_urgent) - Number(a.is_urgent) ||
      new Date(b.updated_at || b.created_at) - new Date(a.updated_at || a.created_at)
    );

    if (!shown.length) {
      host.innerHTML = `<div class="empty-state">${esc(t("purchase.empty"))}</div>`;
      return;
    }

    host.innerHTML = shown.map(item => {
      const pending = pendingHomePurchases.has(item.id);
      const bought = item.status === "bought";
      const checked = bought || pending;
      const link = safeExternalUrl(item.url);
      const statusClass = bought ? "done" : "";
      const photoUrl = homePurchasePhotoUrls.get(item.id) || "";
      const statusText = bought ? t("purchase.bought") : t("purchase.toBuy");
      const statusTone = bought ? "status-bought" : "status-tobuy";

      return `
        <article class="purchase-product-card ${statusClass} ${pending ? "purchase-pending" : ""}">
          <button class="purchase-product-check check-button ${checked ? "checked" : ""}" data-home-purchase-toggle="${item.id}" role="checkbox" aria-checked="${!!checked}" aria-label="${currentLang === "uk" ? "Bought" : "Acheté"} · ${esc(item.title)}"><span aria-hidden="true">${checked ? "✓" : ""}</span></button>
          ${photoUrl
            ? `<button type="button" class="purchase-product-photo has-photo photo-zoom-button" data-photo-view="${esc(item.id)}" aria-label="${esc(t("purchase.photo"))} · ${esc(item.title)}"><img src="${esc(photoUrl)}" alt="" loading="lazy" /></button>`
            : `<div class="purchase-product-photo"><svg viewBox="0 0 24 24"><path d="M6 7h12l1 13H5L6 7Z"/><path d="M9 7V5a3 3 0 0 1 6 0v2"/></svg></div>`}
          <div class="purchase-product-content">
            <div class="purchase-product-title-row">
              <strong>${esc(item.title)}</strong>
              ${item.is_private ? `<span class="badge private-badge">⌾ ${esc(t("purchase.privateBadge"))}</span>` : ""}
            </div>
            ${item.note ? `<small class="purchase-product-note">${esc(item.note)}</small>` : ""}
            <div class="purchase-product-price">${item.estimated_price !== null && item.estimated_price !== undefined ? esc(formatPrice(item.estimated_price)) : ""}</div>
            <div class="purchase-product-meta">
              ${item.is_urgent && !bought ? `<span class="badge urgent">${esc(t("common.urgent"))}</span>` : ""}
              <span class="badge person">${esc(item.assignee ? memberName(item.assignee) : t("common.anyone"))}</span>
              <span class="badge purchase-status-badge ${statusTone}">${esc(statusText)}</span>
            </div>
          </div>
          <div class="purchase-product-actions">
            ${link ? `<a class="purchase-link-button" href="${esc(link)}" target="_blank" rel="noopener noreferrer" aria-label="${esc(t("purchase.linkOpen"))}">↗</a>` : ""}
            <button class="item-menu" data-home-purchase-menu="${item.id}" aria-label="${esc(t("purchase.options"))} · ${esc(item.title)}">${menuDots}</button>
          </div>
        </article>
      `;
    }).join("");
  }

  function openHomePurchaseSheet(item = null) {
    $("homePurchaseForm").reset();
    clearHomePurchasePreviewObjectUrl();
    homePurchasePhotoFile = null;
    homePurchaseRemovePhoto = false;
    homePurchaseEditingPhotoPath = item?.photo_path || null;
    $("homePurchasePhotoInput").value = "";
    $("homePurchaseId").value = item?.id || "";
    $("homePurchaseTitle").value = item?.title || "";
    $("homePurchaseAssignee").value = item?.assignee || "";
    $("homePurchasePrice").value = item?.estimated_price ?? "";
    $("homePurchaseStatus").value = item?.status === "bought" ? "bought" : "todo";
    $("homePurchaseNote").value = item?.note || "";
    $("homePurchaseUrl").value = item?.url || "";
    $("homePurchaseUrgentToggle").checked = !!item?.is_urgent;
    $("homePurchasePrivateToggle").checked = !!item?.is_private;
    const own = !item || item.created_by === user?.id;
    $("homePurchasePrivateToggle").disabled = !own;
    const hint = $("homePurchasePrivateToggle").closest?.("label")?.querySelector("small");
    if (hint) {
      hint.dataset.i18n = own ? "purchase.privateHelp" : "purchase.creatorOnly";
      hint.textContent = t(hint.dataset.i18n);
    }
    if (item?.is_private) {
      $("homePurchaseAssignee").value = user.id;
      $("homePurchaseAssignee").disabled = true;
    } else {
      $("homePurchaseAssignee").disabled = false;
    }
    renderHomePurchasePhotoEditor(item ? (homePurchasePhotoUrls.get(item.id) || "") : "");
    $("homePurchaseSheetTitle").textContent = item ? t("purchase.edit") : t("purchase.new");
    showEditor("homePurchase", !!item);
  }

  function openHomePurchaseActions(item) {
    if (!item) return;
    homePurchaseActionId = item.id;
    $("homePurchaseActionName").textContent = item.title;
    updateHomePurchaseActionLabels();
    $("homePurchaseActionsSheet").classList.remove("hidden");
  }

  function updateHomePurchaseActionLabels() {
    const item = homePurchases.find(row => row.id === homePurchaseActionId);
    if (!item) return;
    $("homePurchaseBoughtActionText").textContent = item.status === "bought" ? t("purchase.markToBuy") : t("purchase.markBought");
  }

  async function saveHomePurchase(event) {
    event.preventDefault();
    const submitButton = event.submitter;
    const id = $("homePurchaseId").value;
    const title = $("homePurchaseTitle").value.trim();
    if (!title) return;

    const priceValue = $("homePurchasePrice").value.trim();
    const status = $("homePurchaseStatus").value || "todo";
    const isPrivate = $("homePurchasePrivateToggle").checked;
    if (id && isPrivate && !homePurchases.some(row => row.id === id && row.created_by === user.id))
      return showToast(t("purchase.creatorOnly"), "warning");
    const payload = {
      household_id: household.id,
      title,
      assignee: isPrivate ? user.id : ($("homePurchaseAssignee").value || null),
      is_urgent: $("homePurchaseUrgentToggle").checked,
      is_private: isPrivate,
      estimated_price: priceValue === "" ? null : Number(priceValue),
      note: $("homePurchaseNote").value.trim() || null,
      url: $("homePurchaseUrl").value.trim() || null,
      status,
      bought_by: status === "bought" ? user.id : null,
      bought_at: status === "bought" ? new Date().toISOString() : null,
      updated_at: new Date().toISOString()
    };
    if (payload.estimated_price !== null && (!Number.isFinite(payload.estimated_price) || payload.estimated_price < 0)) return;

    setLoading(submitButton, true, currentLang === "uk" ? "Saving…" : "Enregistrement…");
    try {
      let result;
      if (id) {
        result = await supabase.from("home_purchases").update(payload).eq("id", id).select().single();
      } else {
        payload.created_by = user.id;
        result = await supabase.from("home_purchases").insert(payload).select().single();
      }
      if (result.error || !result.data) {
        showToast(t("purchase.saveError"), "warning");
        return;
      }

      const savedItem = result.data;
      let photoSaved = true;
      try {
        if (homePurchasePhotoFile) {
          await uploadHomePurchasePhoto(savedItem, homePurchasePhotoFile);
        } else if (homePurchaseRemovePhoto && savedItem.photo_path) {
          await removeHomePurchasePhoto(savedItem);
        }
      } catch (photoError) {
        photoSaved = false;
        console.error(photoError);
        showToast(photoError?.message === "photo-too-large" ? t("purchase.photoTooLarge") : t("purchase.photoError"), "warning");
      }

      closeSheets();
      clearHomePurchasePreviewObjectUrl();
      homePurchasePhotoFile = null;
      homePurchaseRemovePhoto = false;
      homePurchaseEditingPhotoPath = null;
      if (photoSaved) {
        if (id) showToast(t("purchase.updated"));
        else showActionFeedback("toast.purchaseAdded", title, "add");
      }
      await loadAll();
    } finally {
      setLoading(submitButton, false);
    }
  }

  async function completeHomePurchaseAfterDelay(id) {
    pendingHomePurchaseTimers.delete(id);
    if (!pendingHomePurchases.delete(id)) return;
    const item = homePurchases.find(row => row.id === id);
    if (!item || item.status === "bought") return renderHomePurchases();
    return setHomePurchaseStatus(id, "bought", false);
  }

  async function toggleHomePurchase(id) {
    const item = homePurchases.find(row => row.id === id);
    if (!item) return;

    if (pendingHomePurchases.has(id)) {
      clearTimeout(pendingHomePurchaseTimers.get(id));
      pendingHomePurchaseTimers.delete(id);
      pendingHomePurchases.delete(id);
      renderHomePurchases();
      renderPriority();
      return;
    }

    if (item.status === "bought") return setHomePurchaseStatus(id, "todo", false);

    pendingHomePurchases.add(id);
    renderHomePurchases();
    const timer = setTimeout(() => completeHomePurchaseAfterDelay(id), 200);
    pendingHomePurchaseTimers.set(id, timer);
  }

  async function setHomePurchaseStatus(id, status, dismiss = true) {
    const item = homePurchases.find(row => row.id === id);
    if (!item) return;
    if (pendingHomePurchases.has(id)) {
      clearTimeout(pendingHomePurchaseTimers.get(id));
      pendingHomePurchaseTimers.delete(id);
      pendingHomePurchases.delete(id);
    }
    if (dismiss) closeSheets();
    const bought = status === "bought";
    return changeStatus("home_purchases", item, {
      status, bought_by:bought ? user.id : null, bought_at:bought ? new Date().toISOString() : null
    }, bought ? t("toast.purchaseBought").replace("{name}", () => item.title) : t("purchase.backToList"),
      bought ? {status:item.status, bought_by:null, bought_at:null} : null);
  }

  async function toggleHomePurchaseBoughtAction(id) {
    const item = homePurchases.find(row => row.id === id);
    if (!item) return;
    await setHomePurchaseStatus(id, item.status === "bought" ? "todo" : "bought");
  }

  async function deleteHomePurchase(id) {
    const item = homePurchases.find(row => row.id === id);
    if (!item || !await confirmRow("purchase", item.title)) return;
    const home = household.id, owner = user.id;
    if (!homePurchases.some(row => row.id === id && row.title === item.title && row.photo_path === item.photo_path))
      return showToast(t("batch.partial"), "warning");
    if (pendingHomePurchases.has(id)) {
      clearTimeout(pendingHomePurchaseTimers.get(id));
      pendingHomePurchaseTimers.delete(id);
      pendingHomePurchases.delete(id);
    }
    // Storage policy requires the purchase to exist while its photo is removed.
    if (item.photo_path) {
      if (!item.photo_path.startsWith(home + "/" + id + "/")) return showToast(t("toast.deleteError"), "warning");
      const { error: photoError } = await supabase.storage.from("home-purchases").remove([item.photo_path]);
      if (photoError) return showToast(t("toast.deleteError"), "warning");
    }
    if (household?.id !== home || user?.id !== owner) return;
    let query = supabase.from("home_purchases").delete().eq("household_id", home)
      .eq("id", id).eq("title", item.title);
    query = item.photo_path ? query.eq("photo_path", item.photo_path) : query.is("photo_path", null);
    const { data, error } = await query.select("id");
    if (error || !data?.length) return showToast(t(item.photo_path ? "purchase.photoPartial" : "toast.deleteError"), "warning");

    homePurchaseActionId = null;
    closeSheets();
    showToast(t("toast.purchaseDeleted"), "deletion");
    await loadAll();
  }

  function saveProfileStyle(partial) {
    if (!user || !currentMember()) return;
    const id = user.id;
    const style = { ...profileStyleDraft, ...partial };
    const request = { id, style };
    pendingStyle = request;
    renderProfileStyle();
    const payload = partial.color ? { profile_color: style.color } : { profile_icon: style.icon };
    // Preserve tap order without blocking the preview or writing another member's settings.
    profileWrites = profileWrites.catch(() => {}).then(async () => {
      if (user?.id !== id) return;
      let saved = false;
      try {
        const { data, error } = await supabase.from("profiles").update(payload)
          .eq("id", id).select("id,profile_color,profile_icon").single();
        if (error || data?.id !== id) throw error || new Error("Missing profile");
        if (user?.id !== id) return;
        const me = currentMember();
        if (me) Object.assign(me, data);
        saved = true;
      } catch {
        if (user?.id === id) showToast(t("toast.updateError"), "warning");
      } finally {
        if (pendingStyle === request) {
          pendingStyle = null;
          if (user?.id === id) {
            renderProfileStyle();
            renderMembers();
            if (saved) showToast(t("profile.styleSaved"));
          }
        }
      }
    });
    return profileWrites;
  }

  async function saveSharedQuote() {
    const input = $("sharedQuoteInput");
    const value = input.value.trim();
    const button = $("saveSharedQuoteBtn");
    const owner = quoteOwner();
    if (!owner || button.disabled) return;
    if (!value) {
      input.focus();
      return showToast(currentLang === "uk" ? "Enter a welcome phrase." : "Écris une phrase d’accueil.", "warning");
    }
    const original = input.value;
    setLoading(button, true, currentLang === "uk" ? "Saving…" : "Enregistrement…");
    try {
      const { data, error } = await supabase.from("households").update({ shared_quote: value })
        .eq("id", household.id).select("shared_quote").single();
      if (owner !== quoteOwner()) return;
      if (error || !data?.shared_quote) throw error || new Error("Missing quote");
      household.shared_quote = data.shared_quote;
      if (input.value === original) quoteDraftOwner = null;
      renderSharedQuote();
      showToast(t("profile.quoteSaved"));
    } catch {
      if (owner === quoteOwner()) showToast(t("toast.updateError"), "warning");
    } finally {
      setLoading(button, false);
    }
  }

  function openPhotoViewer(itemId) {
    const url = homePurchasePhotoUrls.get(itemId);
    if (!url) return;
    viewedPurchase = itemId;
    $("photoViewerImage").src = url;
    $("photoViewer").classList.remove("hidden");
    $("photoViewer").setAttribute("aria-hidden", "false");
  }

  function closePhotoViewer() {
    viewedPurchase = null;
    $("photoViewer").classList.add("hidden");
    $("photoViewer").setAttribute("aria-hidden", "true");
    resetPhotoGesture();
    $("photoViewerImage").removeAttribute("src");
    $("photoViewer").style.background = "";
    $("photoViewer").classList.remove("is-dragging");
    $("photoViewer").style.transform = "";
    $("photoViewerImage").style.transform = "";
  }

  let resetPhotoGesture = () => {};

  function bindMobileViewport() {
    // Preserve native scrolling, fast repeated taps and the photo viewer's own zoom.
    function preventPageScale(event) {
      if (!event.cancelable || event.target?.closest?.("#photoViewer")) return;
      if (event.type === "touchmove" && event.touches.length < 2) return;
      event.preventDefault();
    }
    for (const type of ["gesturestart", "gesturechange", "touchmove"]) {
      document.addEventListener(type, preventPageScale, {passive:false, capture:true});
    }
    const orientation = window.screen?.orientation;
    if (!navigator.maxTouchPoints) return;
    // Use the physical screen, never the keyboard-reduced visual viewport.
    function syncPortrait() {
      const {width, height} = window.screen;
      const phone = Math.min(width, height) <= 600;
      const landscape = typeof window.orientation === "number"
        ? Math.abs(window.orientation) === 90
        : orientation?.type ? orientation.type.startsWith("landscape") : width > height;
      const blocked = phone && landscape;
      const root = document.documentElement;
      if (root.classList.contains("portrait-required") === blocked) return;
      root.classList.toggle("portrait-required", blocked);
      if (blocked) document.activeElement?.blur?.();
      else window.requestAnimationFrame(fitComposer);
    }
    syncPortrait();
    orientation?.addEventListener?.("change", syncPortrait);
    window.addEventListener("orientationchange", syncPortrait);
    window.addEventListener("resize", syncPortrait);
    window.addEventListener("pageshow", syncPortrait);
    document.addEventListener("visibilitychange", syncPortrait);
    if (!orientation?.lock) return;
    async function requestPortrait() {
      if (document.hidden) return;
      try { await orientation.lock("portrait-primary"); }
      catch { /* Some browsers only allow locks in installed or fullscreen apps. */ }
    }
    requestPortrait();
    document.addEventListener("visibilitychange", requestPortrait);
    document.addEventListener("fullscreenchange", requestPortrait);
  }

  function bindPhotoViewerSwipe() {
    const viewer = $("photoViewer");
    const image = $("photoViewerImage");
    // The viewer implements its own pinch and pan gestures.
    for (const type of ["gesturestart", "gesturechange", "gestureend"]) {
      viewer.addEventListener(type, event => event.preventDefault(), { passive:false });
    }
    const fingers = new Map();
    const clamp = (v, max) => Math.min(max, Math.max(-max, v));
    let scale = 1, x = 0, y = 0, base, multi = false;
    function draw() {
      x = clamp(x, image.offsetWidth * (scale - 1) / 2);
      y = clamp(y, image.offsetHeight * (scale - 1) / 2);
      image.style.transform = scale === 1 ? "" : `translate3d(${x}px,${y}px,0) scale(${scale})`;
      viewer.style.background = "";
      viewer.classList.toggle("zoomed", scale > 1);
    }
    resetPhotoGesture = () => {
      fingers.clear();
      base = null;
      multi = false;
      scale = 1;
      x = y = 0;
      viewer.classList.remove("is-dragging");
      draw();
    };
    function pair() {
      const [a,b] = fingers.values();
      return { x:(a.x+b.x)/2, y:(a.y+b.y)/2, distance:Math.max(1,Math.hypot(a.x-b.x,a.y-b.y)) };
    }
    function start() {
      if (fingers.size === 2) {
        multi = true;
        draw();
        const rect = image.getBoundingClientRect();
        base = { ...pair(), scale, x0:x, y0:y, cx:rect.left+rect.width/2, cy:rect.top+rect.height/2 };
      } else {
        base = { ...fingers.values().next().value, x0:x, y0:y };
      }
    }
    viewer.addEventListener("pointerdown", e => {
      if (e.target.closest("#closePhotoViewer") || fingers.size >= 2 || e.button !== 0) return;
      fingers.set(e.pointerId, {x:e.clientX, y:e.clientY, backdrop:e.target === viewer});
      e.target.setPointerCapture?.(e.pointerId);
      viewer.classList.add("is-dragging");
      start();
    });
    viewer.addEventListener("pointermove", e => {
      if (!fingers.has(e.pointerId)) return;
      fingers.set(e.pointerId, {x:e.clientX,y:e.clientY});
      if (fingers.size === 2) {
        const p = pair();
        scale = Math.max(1, Math.min(5, base.scale*p.distance/base.distance));
        const ratio = scale/base.scale;
        x = base.x0 + p.x-base.x + (base.x-base.cx)*(1-ratio);
        y = base.y0 + p.y-base.y + (base.y-base.cy)*(1-ratio);
        draw();
      } else if (scale > 1) {
        x = base.x0 + e.clientX-base.x;
        y = base.y0 + e.clientY-base.y;
        draw();
      } else if (!multi) {
        const dy = Math.max(0, e.clientY-base.y);
        image.style.transform = `translateY(${dy}px) scale(${Math.max(.88,1-dy/1200)})`;
        viewer.style.background = `rgba(20,25,31,${Math.max(.15,.92-dy/500)})`;
      }
    });
    function end(e) {
      if (!fingers.delete(e.pointerId)) return;
      if (fingers.size) return start();
      viewer.classList.remove("is-dragging");
      const dx = e.clientX-base.x, dy = e.clientY-base.y;
      if (!multi && scale === 1 && e.type === "pointerup" &&
          ((dy > 75 && dy > Math.abs(dx)) || (base.backdrop && Math.hypot(dx,dy) < 8))) {
        closePhotoViewer();
        return;
      }
      multi = false;
      if (scale < 1.04) scale = 1;
      draw();
    }
    for (const type of ["pointerup","pointercancel","lostpointercapture"]) viewer.addEventListener(type, end);
  }

  function dismissSheetBackdrop(backdrop) {
    if (!backdrop || backdrop.classList.contains("hidden")) return;
    const sheet = backdrop.querySelector(".sheet");
    if (!sheet) return;
    sheet.classList.add("sheet-dismissing");
    setTimeout(() => {
      if (backdrop.id === "shoppingComposerSheet") closeShoppingComposer();
      else if (backdrop.id === "taskSheet" || backdrop.id === "homePurchaseSheet") closeSheets();
      else if (backdrop.id === "categoryPickerSheet") closeCategoryPicker();
      else if (backdrop.id === "categoryActionsSheet") finishCategoryManagement();
      else if (backdrop.id === "categoryEditSheet") closeCategoryEditor();
      else if (backdrop.id === "historyEditSheet") closeHistoryEditor();
      else if (backdrop.id === "shoppingHistorySheet") closeShoppingHistoryManager();
      else backdrop.classList.add("hidden");
      sheet.classList.remove("sheet-dismissing", "sheet-dragging");
      sheet.style.transform = "";
      sheet.style.transition = "";
      sheet.style.opacity = "";
    }, 170);
  }

  function bindSwipeSheets() {
    qsa(".sheet-backdrop").forEach(backdrop => {
      const sheet = backdrop.querySelector(".sheet");
      if (!sheet || sheet.dataset.swipeBound === "true") return;
      sheet.dataset.swipeBound = "true";
      let suppressClickUntil = 0;
      sheet.addEventListener("click", event => {
        if (Date.now() < suppressClickUntil) {
          event.preventDefault();
          event.stopImmediatePropagation();
        }
      }, true);
      sheet.addEventListener("pointerdown", event => {
        if (!event.isPrimary || (event.pointerType === "mouse" && event.button !== 0)) return;
        if (sheet.classList.contains("sheet-dragging") || sheet.classList.contains("sheet-dismissing")) return;
        const fromHeader = event.target.closest(".sheet-handle, .sheet-head");
        const fromCompact = sheet.classList.contains("compact-sheet") && sheet.scrollHeight <= sheet.clientHeight + 2;
        if ((!fromHeader && !fromCompact) || sheet.scrollTop > 2) return;
        const pointerId = event.pointerId;
        const startY = event.clientY;
        const startX = event.clientX;
        let deltaY = 0;
        let dragging = false;
        const move = moveEvent => {
          if (moveEvent.pointerId !== pointerId) return;
          const dy = moveEvent.clientY - startY;
          const dx = moveEvent.clientX - startX;
          if (!dragging) {
            if (dy < -10 || (Math.abs(dx) > 10 && Math.abs(dx) > Math.abs(dy))) {
              cleanup();
              return;
            }
            if (dy < 8) return;
            dragging = true;
            try { sheet.setPointerCapture(pointerId); } catch {}
          }
          deltaY = Math.max(0, dy);
          if (moveEvent.cancelable) moveEvent.preventDefault();
          sheet.classList.add("sheet-dragging");
          sheet.style.transform = `translateY(${deltaY}px)`;
          sheet.style.opacity = String(Math.max(.68, 1 - deltaY / 500));
        };
        function cleanup() {
          window.removeEventListener("pointermove", move);
          window.removeEventListener("pointerup", end);
          window.removeEventListener("pointercancel", end);
          if (sheet.hasPointerCapture(pointerId)) sheet.releasePointerCapture(pointerId);
        }
        const end = endEvent => {
          if (endEvent.pointerId !== pointerId) return;
          cleanup();
          if (!dragging) return;
          suppressClickUntil = Date.now() + 220;
          if (endEvent.type === "pointerup" && deltaY >= 80) dismissSheetBackdrop(backdrop);
          else {
            sheet.style.transition = "transform .18s ease, opacity .18s ease";
            sheet.style.transform = "translateY(0)";
            sheet.style.opacity = "1";
            setTimeout(() => { sheet.classList.remove("sheet-dragging"); sheet.style.transition = ""; sheet.style.transform = ""; sheet.style.opacity = ""; }, 190);
          }
        };
        window.addEventListener("pointermove", move, { passive: false });
        window.addEventListener("pointerup", end);
        window.addEventListener("pointercancel", end);
      });
    });
  }

  async function saveTask(event) {
    event.preventDefault();
    const id = $("taskId").value;
    const payload = {
      household_id: household.id,
      title: $("taskTitle").value.trim(),
      assignee: $("taskAssignee").value || null,
      is_urgent: $("taskUrgent").checked,
      updated_at: new Date().toISOString()
    };
    if (!payload.title) return;

    let result;
    if (id) {
      result = await supabase.from("house_tasks").update(payload).eq("id", id);
    } else {
      payload.created_by = user.id;
      result = await supabase.from("house_tasks").insert(payload);
    }

    if (result.error) return showToast(t("toast.saveTaskError"), "warning");
    closeSheets();
    showToast(t(id ? "toast.taskUpdated" : "toast.taskAdded"), id ? "confirmation" : "add");
    await loadAll();
  }

  async function toggleTask(id) {
    const task = tasks.find(row => row.id === id);
    if (!task) return;
    const next = !task.is_done;
    return changeStatus("house_tasks", task, {
      is_done:next, completed_by:next ? user.id : null, completed_at:next ? new Date().toISOString() : null
    }, t(next ? "toast.taskCompleted" : "toast.taskReopened"),
      next ? {is_done:false,completed_by:null,completed_at:null} : null);
  }

  async function deleteTask() {
    const id = $("taskId").value;
    const task = tasks.find(row => row.id === id);
    if (!task || !await confirmRow("task", task.title)) return;
    const { data, error } = await supabase.from("house_tasks").delete()
      .eq("household_id", household.id).eq("id", id).eq("title", task.title).select("id");
    if (error || !data?.length) return showToast(t("toast.deleteError"), "warning");
    closeSheets();
    showToast(t("toast.taskDeleted"), "deletion");
    await loadAll();
  }

  async function createHousehold() {
    const button = $("createHouseholdBtn");
    setLoading(button, true);
    const name = $("householdName").value.trim() || t("onboarding.defaultHome");
    const { data, error } = await supabase.rpc("create_household", { household_name: name });
    setLoading(button, false);
    if (error) return showToast(error.message || t("toast.createError"), "warning");
    await routeForUser();
    if (data?.[0]?.join_code) {
      showToast(currentLang === "uk" ? `Home created: ${data[0].join_code}` : `Maison créée : ${data[0].join_code}`, "add");
    }
  }

  async function joinHousehold() {
    const button = $("joinHouseholdBtn");
    const code = $("joinCode").value.trim().toUpperCase();
    if (!code) return;
    setLoading(button, true);
    const { error } = await supabase.rpc("join_household", { household_code: code });
    setLoading(button, false);
    if (error) return showToast(t("toast.invalidCode"), "warning");
    await routeForUser();
    showToast(t("toast.joined"));
  }

  async function login(event) {
    event.preventDefault();
    const button = event.submitter;
    setLoading(button, true);
    const { error } = await supabase.auth.signInWithPassword({
      email: $("loginEmail").value.trim(),
      password: $("loginPassword").value
    });
    setLoading(button, false);
    if (error) showToast(t("toast.loginError"), "warning");
  }

  async function signup(event) {
    event.preventDefault();
    const button = event.submitter;
    setLoading(button, true);
    const displayName = $("signupName").value.trim();
    const { data, error } = await supabase.auth.signUp({
      email: $("signupEmail").value.trim(),
      password: $("signupPassword").value,
      options: { data: { display_name: displayName } }
    });
    setLoading(button, false);
    if (error) return showToast(error.message || t("toast.accountError"), "warning");
    if (!data.session) {
      showToast(t("toast.verifyEmail"));
    } else {
      user = data.user;
      await routeForUser();
    }
  }


  async function changePasswordFromProfile(event) {
    event.preventDefault();
    const button = event.submitter;
    const password = $("profileNewPassword").value;
    const confirmation = $("profileConfirmPassword").value;

    if (password.length < 8) return showToast(t("toast.passwordTooShort"), "warning");
    if (password !== confirmation) return showToast(t("toast.passwordMismatch"), "warning");

    setLoading(button, true, currentLang === "uk" ? "Saving…" : "Enregistrement…");
    const { data, error } = await supabase.auth.updateUser({ password });
    setLoading(button, false);

    if (error) {
      console.error("Profile password update error", error);
      showToast(error.message || t("toast.passwordUpdateError"), "warning");
      return;
    }

    user = data.user || user;
    $("changePasswordForm").reset();
    $("changePasswordSheet").classList.add("hidden");
    showToast(t("toast.passwordChanged"));
  }

  async function logout() {
    closeSheets();
    cleanupRealtime();
    await supabase.auth.signOut();
  }

  function bindUI() {
    qsa("[data-lang]").forEach(button => button.addEventListener("click", () => setLanguage(button.dataset.lang)));

    qsa("[data-auth-tab]").forEach(button => button.addEventListener("click", () => {
      setAuthPanel(button.dataset.authTab);
    }));

    $("forgotPasswordLink").addEventListener("click", () => {
      const email = $("loginEmail").value.trim();
      if (email) $("forgotPasswordEmail").value = email;
      setAuthPanel("forgot");
    });
    $("backToLoginBtn").addEventListener("click", () => setAuthPanel("login"));
    $("loginForm").addEventListener("submit", login);
    $("signupForm").addEventListener("submit", signup);
    $("forgotPasswordForm").addEventListener("submit", requestPasswordReset);
    $("resetPasswordForm").addEventListener("submit", saveRecoveredPassword);
    $("createHouseholdBtn").addEventListener("click", createHousehold);
    $("joinHouseholdBtn").addEventListener("click", joinHousehold);
    $("logoutOnboarding").addEventListener("click", logout);
    $("logoutBtn").addEventListener("click", logout);

    qsa(".nav-button").forEach(button => button.addEventListener("click", () => showPage(button.dataset.page)));
    qsa("[data-go]").forEach(button => button.addEventListener("click", () => showPage(button.dataset.go)));
    qsa("[data-page-jump]").forEach(button => button.addEventListener("click", () => showPage(button.dataset.pageJump)));
    qsa("[data-house-mode-jump]").forEach(button => button.addEventListener("click", () => {
      setHouseMode(button.dataset.houseModeJump);
      showPage("house");
    }));
    qsa("[data-house-mode]").forEach(button => button.addEventListener("click", () => setHouseMode(button.dataset.houseMode)));

    qsa("#shoppingFilters [data-shopping-filter]").forEach(button => button.addEventListener("click", () => {
      shoppingFilter = button.dataset.shoppingFilter;
      qsa("#shoppingFilters [data-shopping-filter]").forEach(x => {
        x.classList.toggle("active", x === button);
        x.setAttribute("aria-pressed", String(x === button));
      });
      renderShopping();
    }));

    $("shoppingCategoryTrigger").addEventListener("click", () => openCategoryPicker("new"));
    $("enterStore").addEventListener("click", () => setStoreMode(true));
    $("exitStore").addEventListener("click", () => setStoreMode(false));
    qsa("#storeSizes [data-size]").forEach(button => button.addEventListener("click", () => {
      applyStoreSize(button.dataset.size);
      try { localStorage.setItem(storeSizeKey(), button.dataset.size); } catch {}
    }));
    $("shoppingCategoryFilterTrigger").addEventListener("click", () => openCategoryPicker("filter"));
    $("shoppingEditCategoryTrigger").addEventListener("click", () => openCategoryPicker("edit"));
    $("shoppingCategory").addEventListener("change", event => {
      newShoppingCategory = categoryMeta(event.target.value).key;
      renderCategoryControls();
    });
    $("shoppingCategoryFilter").addEventListener("change", event => {
      shoppingCategoryFilter = event.target.value || "all";
      renderCategoryControls();
      renderShopping();
    });
    bindShoppingComposer();
    $("shoppingName").addEventListener("focus", () => renderShoppingSuggestions(true));
    $("shoppingName").addEventListener("input", () => renderShoppingSuggestions(true));
    $("clearBoughtBtn").addEventListener("click", clearBought);

    containHistoryScroll($("shoppingHistorySheet"), $("shoppingHistoryList"));
    containHistoryScroll($("historyEditSheet"), $("historyEditForm"));
    $("openShoppingHistory").addEventListener("click", openShoppingHistoryManager);
    $("closeShoppingHistory").addEventListener("click", closeShoppingHistoryManager);
    $("shoppingHistorySheet").addEventListener("click", event => {
      if (event.target === $("shoppingHistorySheet")) closeShoppingHistoryManager();
    });
    $("browseRemembered").addEventListener("click", () => openShoppingHistoryManager(true));
    $("shoppingHistorySearch").addEventListener("input", () => {
      renderShoppingHistoryManager();
      $("shoppingHistoryList").scrollTop = 0;
    });
    $("shoppingHistorySearch").addEventListener("keydown", event => {
      if (event.key === "Enter" && !event.isComposing) {
        event.preventDefault();
        event.target.blur();
      }
    });
    $("shoppingHistorySheet").addEventListener("keydown", event => {
      if (event.key === "Escape") closeShoppingHistoryManager();
    });
    $("shoppingHistoryList").addEventListener("click", event => {
      const use = event.target.closest("[data-history-use]");
      const edit = event.target.closest("[data-history-edit]");
      const remove = event.target.closest("[data-history-delete]");
      if (use) {
        useRememberedItem(use.dataset.historyUse);
      } else if (edit) openHistoryEditor(edit.dataset.historyEdit);
      else if (remove) deleteHistoryItem(remove.dataset.historyDelete, remove);
    });
    $("historyEditForm").addEventListener("submit", saveHistoryEdit);
    $("closeHistoryEdit").addEventListener("click", closeHistoryEditor);
    $("historyEditSheet").addEventListener("click", event => {
      if (event.target === $("historyEditSheet")) closeHistoryEditor();
    });
    $("historyEditCategoryTrigger").addEventListener("click", () => openCategoryPicker("history"));

    $("shoppingSuggestions").addEventListener("mousedown", event => event.preventDefault());
    $("shoppingSuggestions").addEventListener("click", event => {
      const suggestion = event.target.closest("[data-history-id]");
      if (suggestion) chooseShoppingHistory(suggestion.dataset.historyId);
    });

    document.addEventListener("click", event => {
      if (!event.target.closest(".shopping-add-area")) $("shoppingSuggestions").classList.add("hidden");
    });

    $("shoppingList").addEventListener("click", event => {
      const toggle = event.target.closest("[data-shopping-toggle]");
      const menu = event.target.closest("[data-shopping-menu]");
      const categoryToggle = event.target.closest("[data-category-toggle]");
      const categoryMenu = event.target.closest("[data-category-menu]");
      if (toggle) toggleShopping(toggle.dataset.shoppingToggle);
      if (menu) openShoppingActions(shopping.find(item => item.id === menu.dataset.shoppingMenu));
      if (categoryToggle) toggleCategoryCollapsed(categoryToggle.dataset.categoryToggle);
      if (categoryMenu && !categoryDragJustEnded) openCategoryActions(categoryMenu.dataset.categoryMenu);
    });

    $("closeShoppingActions").addEventListener("click", closeSheets);
    $("shoppingActionsSheet").addEventListener("click", event => { if (event.target === $("shoppingActionsSheet")) closeSheets(); });
    $("shoppingEditAction").addEventListener("click", () => openShoppingEditSheet(shopping.find(item => item.id === shoppingActionItemId)));
    $("shoppingDeleteAction").addEventListener("click", () => deleteShopping(shoppingActionItemId));

    $("shoppingEditForm").addEventListener("submit", saveShoppingEdit);
    $("shoppingEditCategory").addEventListener("change", event => {
      event.target.dataset.lastValue = event.target.value;
      renderCategoryControls();
    });
    $("closeShoppingEdit").addEventListener("click", closeSheets);
    $("shoppingEditSheet").addEventListener("click", event => { if (event.target === $("shoppingEditSheet")) closeSheets(); });

    $("closeCategoryPicker").addEventListener("click", closeCategoryPicker);
    $("categoryPickerSheet").addEventListener("click", event => { if (event.target === $("categoryPickerSheet")) closeCategoryPicker(); });
    $("categoryPickerList").addEventListener("click", event => {
      if (categoryDragJustEnded) return;
      const menu = event.target.closest("[data-category-picker-drag]");
      if (menu) {
        openCategoryActions(menu.dataset.categoryPickerDrag, true);
        return;
      }
      const choice = event.target.closest("[data-category-choice]");
      if (choice) selectCategoryFromPicker(choice.dataset.categoryChoice);
    });
    $("categoryPickerAdd").addEventListener("click", () => {
      if (categoryPickerTarget === "history") return;
      const target = categoryPickerTarget || "new";
      $("categoryPickerSheet").classList.add("hidden");
      openCategoryEditor(null, target);
    });
    bindCategoryDrag($("categoryPickerList"), "[data-category-picker-drag]", ".category-picker-row[data-category-key]", row => row.dataset.categoryKey);
    bindCategoryDrag($("shoppingList"), "[data-category-drag]", ".shopping-category-group[data-category-group]", row => row.dataset.categoryGroup);

    $("closeCategoryActions").addEventListener("click", finishCategoryManagement);
    $("categoryActionsSheet").addEventListener("click", event => { if (event.target === $("categoryActionsSheet")) finishCategoryManagement(); });
    $("categoryEditAction").addEventListener("click", () => openCategoryEditor(categoryMeta(categoryActionKey)));
    $("categoryMoveUpAction").addEventListener("click", () => moveCategory(-1));
    $("categoryMoveDownAction").addEventListener("click", () => moveCategory(1));
    $("categoryDeleteAction").addEventListener("click", deleteCategory);
    $("categoryEditForm").addEventListener("submit", saveCategory);
    $("closeCategoryEdit").addEventListener("click", closeCategoryEditor);
    $("categoryEditSheet").addEventListener("click", event => { if (event.target === $("categoryEditSheet")) closeCategoryEditor(); });

    $("priorityList").addEventListener("click", event => {
      const toggle = event.target.closest("[data-task-toggle]");
      const purchaseToggle = event.target.closest("[data-home-purchase-toggle]");
      if (toggle) toggleTask(toggle.dataset.taskToggle);
      if (purchaseToggle) toggleHomePurchase(purchaseToggle.dataset.homePurchaseToggle);
    });

    $("taskForm").addEventListener("submit", saveTask);
    $("closeTaskSheet").addEventListener("click", closeSheets);
    $("deleteTaskBtn").addEventListener("click", deleteTask);
    $("taskSheet").addEventListener("click", event => { if (event.target === $("taskSheet")) closeSheets(); });

    $("taskList").addEventListener("click", event => {
      const toggle = event.target.closest("[data-task-toggle]");
      const edit = event.target.closest("[data-task-edit]");
      if (toggle) toggleTask(toggle.dataset.taskToggle);
      if (edit) openTaskSheet(tasks.find(task => task.id === edit.dataset.taskEdit));
    });

    qsa("#taskFilters [data-filter]").forEach(button => button.addEventListener("click", () => {
      taskFilter = button.dataset.filter;
      qsa("#taskFilters [data-filter]").forEach(x => {
        x.classList.toggle("active", x === button);
        x.setAttribute("aria-pressed", String(x === button));
      });
      renderTasks();
    }));

    qsa("#homePurchaseFilters [data-purchase-filter]").forEach(button => button.addEventListener("click", () => {
      homePurchaseFilter = button.dataset.purchaseFilter;
      qsa("#homePurchaseFilters [data-purchase-filter]").forEach(x => {
        x.classList.toggle("active", x === button);
        x.setAttribute("aria-pressed", String(x === button));
      });
      renderHomePurchases();
    }));

    $("homePurchasePrivateToggle").addEventListener("change", event => {
      const isPrivate = event.target.checked;
      if (isPrivate) $("homePurchaseAssignee").value = user.id;
      $("homePurchaseAssignee").disabled = isPrivate;
    });
    $("homePurchasePhotoPicker").addEventListener("click", () => $("homePurchasePhotoInput").click());
    $("homePurchasePhotoInput").addEventListener("change", event => {
      const file = event.target.files?.[0] || null;
      if (!file) return;
      if (!String(file.type || "").startsWith("image/") || file.size > 15 * 1024 * 1024) {
        showToast(t("purchase.photoTooLarge"), "warning");
        event.target.value = "";
        return;
      }
      clearHomePurchasePreviewObjectUrl();
      homePurchasePhotoFile = file;
      homePurchaseRemovePhoto = false;
      homePurchasePreviewObjectUrl = URL.createObjectURL(file);
      renderHomePurchasePhotoEditor(homePurchasePreviewObjectUrl);
    });
    $("homePurchaseRemovePhoto").addEventListener("click", () => {
      clearHomePurchasePreviewObjectUrl();
      homePurchasePhotoFile = null;
      homePurchaseRemovePhoto = !!homePurchaseEditingPhotoPath;
      $("homePurchasePhotoInput").value = "";
      renderHomePurchasePhotoEditor("");
    });
    $("homePurchaseForm").addEventListener("submit", saveHomePurchase);
    $("closeHomePurchaseSheet").addEventListener("click", closeSheets);
    $("homePurchaseSheet").addEventListener("click", event => { if (event.target === $("homePurchaseSheet")) closeSheets(); });
    $("homePurchaseList").addEventListener("click", event => {
      const toggle = event.target.closest("[data-home-purchase-toggle]");
      const menu = event.target.closest("[data-home-purchase-menu]");
      const photo = event.target.closest("[data-photo-view]");
      if (toggle) toggleHomePurchase(toggle.dataset.homePurchaseToggle);
      if (photo) openPhotoViewer(photo.dataset.photoView);
      if (menu) openHomePurchaseActions(homePurchases.find(item => item.id === menu.dataset.homePurchaseMenu));
    });
    $("closeHomePurchaseActions").addEventListener("click", closeSheets);
    $("homePurchaseActionsSheet").addEventListener("click", event => { if (event.target === $("homePurchaseActionsSheet")) closeSheets(); });
    $("homePurchaseEditAction").addEventListener("click", () => {
      const item = homePurchases.find(row => row.id === homePurchaseActionId);
      $("homePurchaseActionsSheet").classList.add("hidden");
      openHomePurchaseSheet(item);
    });
    $("homePurchaseBoughtAction").addEventListener("click", () => toggleHomePurchaseBoughtAction(homePurchaseActionId));
    $("homePurchaseDeleteAction").addEventListener("click", () => deleteHomePurchase(homePurchaseActionId));

    $("openHouseholdInfo").addEventListener("click", () => $("shareSheet").classList.remove("hidden"));
    $("profileShareBtn").addEventListener("click", () => $("shareSheet").classList.remove("hidden"));
    $("profileChangePasswordBtn").addEventListener("click", () => {
      $("changePasswordForm").reset();
      $("changePasswordSheet").classList.remove("hidden");
      requestAnimationFrame(() => $("profileNewPassword")?.focus());
    });
    $("closeChangePasswordSheet").addEventListener("click", () => $("changePasswordSheet").classList.add("hidden"));
    $("changePasswordSheet").addEventListener("click", event => {
      if (event.target === $("changePasswordSheet")) $("changePasswordSheet").classList.add("hidden");
    });
    $("changePasswordForm").addEventListener("submit", changePasswordFromProfile);
    $("profileColorChoices").addEventListener("click", event => {
      const choice = event.target.closest("[data-profile-color]");
      if (choice) saveProfileStyle({ color: choice.dataset.profileColor });
    });
    $("profileIconChoices").addEventListener("click", event => {
      const choice = event.target.closest("[data-profile-icon]");
      if (choice) saveProfileStyle({ icon: choice.dataset.profileIcon });
    });
    $("sharedQuoteInput").addEventListener("input", event => {
      quoteDraftOwner = event.target.value === household?.shared_quote ? null : quoteOwner();
    });
    $("saveSharedQuoteBtn").addEventListener("click", saveSharedQuote);
    $("sharedQuoteInput").addEventListener("keydown", event => { if (event.key === "Enter") { event.preventDefault(); saveSharedQuote(); } });
    $("closePhotoViewer").addEventListener("click", closePhotoViewer);
    bindMobileViewport();
    bindPhotoViewerSwipe();
    bindSwipeSheets();
    bindPageSwipes();
    $("profileLogoutBtn").addEventListener("click", logout);
    $("closeShareSheet").addEventListener("click", closeSheets);
    $("shareSheet").addEventListener("click", event => { if (event.target === $("shareSheet")) closeSheets(); });
    $("copyCodeBtn").addEventListener("click", async () => {
      const code = household?.join_code || "";
      try {
        await navigator.clipboard.writeText(code);
        showToast(t("toast.copied"));
      } catch {
        showToast(`Code: ${code}`);
      }
    });
  }

  init();
})();
