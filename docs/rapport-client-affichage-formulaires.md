# Rapport d'analyse : affichage des formulaires (images et mise en page)

**Projet :** XP-Forms
**Date :** décembre 2026
**Sujet :** Différences d'affichage des formulaires selon les postes, en particulier la disposition « images à gauche (un tiers) et questions à droite (deux tiers) »

---

## 1. Résumé

- La mise en page « un tiers / deux tiers » est **correcte** sur les écrans suffisamment larges.
- Lorsque la fenêtre est **plus étroite que 1056 pixels**, les colonnes passent automatiquement **les unes sous les autres**. C'est un comportement prévu par la bibliothèque qui affiche nos formulaires (form-js), et non une erreur de notre application.
- Les **images ne sont pas en cause** : elles gardent leurs proportions et s'adaptent à leur colonne.
- Ce comportement est **identique sous Windows et sous Linux** à largeur de fenêtre égale.
- Les différences observées entre postes s'expliquent très probablement par la **largeur d'affichage réellement disponible**, qui dépend de la résolution de l'écran et de son agrandissement (« mise à l'échelle »). Cette explication reste à confirmer sur le poste concerné.
- Le problème signalé sur **écran 4K** n'a pas encore pu être reproduit de façon fiable. Une règle de notre feuille de style qui agrandit la page sur les très grands écrans a été identifiée, mais **son rôle n'est pas démontré**.

---

## 2. Contexte et objectif

Les formulaires comportent des images et des questions disposées côte à côte. Il avait été constaté que cette disposition n'apparaissait pas de la même façon sur tous les postes (un problème sous Windows absent sous Linux, et un problème d'affichage sur écran 4K). L'objectif de cette analyse était de comprendre l'origine de ces différences, sans modifier l'application.

---

## 3. Méthode

1. Relevé du code de la page affichée (structure et styles) dans le navigateur.
2. Mesure de la taille des colonnes et des images pour différentes largeurs de fenêtre, de 216 à 1920 pixels.
3. Comparaison des mesures entre **Windows** et **Linux**, à largeur de fenêtre égale.
4. Lecture de la feuille de style de la bibliothèque form-js et de celle de notre application, pour identifier les règles qui modifient la disposition.
5. Tests sur la règle d'agrandissement de la page (`zoom`).

---

## 4. Constats

### 4.1 La mise en page est correcte sur écran large

La bibliothèque découpe chaque ligne en **16 parts égales**. Dans le formulaire analysé :
- les images occupent **5 parts sur 16** (environ un tiers) ;
- le texte et les questions occupent **11 parts sur 16** (environ deux tiers).

Sur une fenêtre large, la colonne des images représente environ 29 % de la largeur de la page. La différence avec 31,25 % (5/16) vient des marges.

### 4.2 Les images ne sont pas la cause

- L'image analysée mesure 1920 × 1280 pixels.
- Dans le formulaire, elle est limitée à la largeur de sa colonne et ses **proportions sont respectées** (rapport 3:2).

### 4.3 Seuil de passage en colonnes empilées : 1056 pixels

La bibliothèque contient une règle qui ne conserve la disposition « côte à côte » qu'à partir de **1056 pixels** de largeur d'affichage. En dessous, les colonnes s'empilent : l'image prend toute la largeur et les questions passent dessous.

Ce seuil a été **confirmé par la mesure** : à 1060 pixels, la colonne des images fait environ 31 % de la ligne (côte à côte) ; à 1050 pixels, elle occupe toute la ligne (empilée).

### 4.4 Même comportement sous Windows et sous Linux

À largeur de fenêtre égale (1200, 1000, 900 et 800 pixels), les mesures sont **strictement identiques** sur les deux systèmes. Le système d'exploitation n'est donc pas en cause.

### 4.5 La largeur d'affichage dépend de l'écran

La largeur utilisée par le navigateur n'est pas celle de l'écran physique : elle est divisée par l'agrandissement choisi dans le système. Par exemple, un écran de 1920 pixels agrandi à 200 % offre une largeur d'affichage de 960 pixels, soit **moins que le seuil de 1056 pixels**. Le formulaire s'affiche alors empilé.

### 4.6 Une règle d'agrandissement dans notre feuille de style

Notre feuille de style contient une règle qui **agrandit toute la page** sur les très grands écrans :
- à partir de **2000 pixels** de large : agrandissement de 10 % ;
- à partir de **3500 pixels** de large : agrandissement de 90 %.

L'activation de la première règle a été **vérifiée** (agrandissement de 1,1 mesuré à 2500 pixels). Cette propriété n'est pas standard et peut se comporter différemment d'un navigateur à l'autre.

---

## 5. Ce qui n'est pas encore confirmé

| Point | État |
|---|---|
| Le problème rapporté sous Windows vient d'un agrandissement d'écran qui fait passer la largeur sous 1056 pixels | **Hypothèse la plus probable**, à vérifier sur le poste concerné |
| La règle d'agrandissement est la cause du problème sur écran 4K | **Non démontré** : désactiver cette règle à 3840 pixels n'a pas rétabli l'affichage |
| Reproduction du problème 4K | **Non reproduit de façon fiable** : une première série de tests n'a pas pu fixer la largeur d'affichage souhaitée, elle doit être refaite |

---

## 6. Options possibles

| Option | Avantages | Points d'attention |
|---|---|---|
| **A. Conserver le comportement actuel** (colonnes empilées sous 1056 px) | Aucun développement, comportement standard de la bibliothèque, lisible sur petits écrans | Le formulaire ne ressemble plus à la maquette « un tiers / deux tiers » sur les postes très agrandis |
| **B. Forcer la disposition côte à côte** sur toutes les largeurs | Même disposition sur tous les postes | Nécessite de modifier le comportement de la bibliothèque ; colonnes très étroites et texte peu lisible sur petits écrans |
| **C. Revoir la règle d'agrandissement** (`zoom`) | Supprime une propriété non standard et imprévisible | À ne décider qu'après confirmation de son rôle ; l'effet sur les grands écrans actuels doit être testé |

Une décision est attendue sur le niveau d'exigence : **la disposition « un tiers / deux tiers » doit-elle être garantie sur tous les postes, ou l'empilement sur écran étroit est-il acceptable ?** Cela dépend des écrans réellement utilisés pendant les passations.

**Point technique à retenir :** le seuil de 1056 pixels dépend de la taille de police de base. Agrandir la police de la page pour compenser un grand écran ferait monter ce seuil (environ 1267 pixels pour une police agrandie de 20 %) et empilerait les colonnes sur des écrans où elles sont aujourd'hui côte à côte.

---

## 7. Prochaines étapes

1. **Vérifier l'hypothèse de l'agrandissement d'écran** sur le poste où le problème a été constaté : relever la largeur d'affichage réelle, l'agrandissement de l'écran et la disposition obtenue.
2. **Reproduire le cas 4K** avec une largeur d'affichage vérifiée (3840, 2500 et 1920 pixels), puis comparer avec et sans la règle d'agrandissement.
3. **Choisir une option** (A, B ou C) avec le client, en tenant compte des écrans utilisés.
4. **Tester toute modification** sur plusieurs largeurs (1920, 1280, 1056, 1000 et 3840 pixels) avant validation.

---

## 8. Conclusion

L'affichage des formulaires n'est pas déficient : il s'adapte à la largeur d'affichage disponible, et le seuil de **1056 pixels** explique le passage de la disposition « côte à côte » à la disposition « empilée ». Les images sont correctement dimensionnées. Les différences entre postes viennent de la largeur réellement disponible, très probablement à cause de l'agrandissement de l'écran, et non du système d'exploitation. Le cas des écrans 4K reste à reproduire avant de conclure sur la règle d'agrandissement.

---

## 9. Tests à réaliser ultérieurement pour confirmer les hypothèses

Ces tests permettront de confirmer ou d'écarter les points non établis (section 5) avant toute décision de modification.

### Test 1 : vérifier l'effet de l'agrandissement d'écran (hypothèse « largeur sous 1056 px »)

- **Objectif :** confirmer que les différences d'affichage entre postes viennent de la largeur d'affichage réellement disponible.
- **Où :** sur le poste où le problème a été constaté, dans le navigateur habituel, en plein écran.
- **Comment :** relever la largeur d'affichage, l'agrandissement de l'écran (par exemple 150 % ou 200 %) et la résolution de l'écran, puis faire une capture de la page.
- **Résultat attendu si l'hypothèse est juste :** une largeur d'affichage inférieure à 1056 pixels avec des colonnes empilées.
- **Si ce n'est pas le cas :** une largeur supérieure ou égale à 1056 pixels avec des colonnes empilées indiquerait un autre problème, à rechercher.

### Test 2 : reproduire le cas des écrans 4K

- **Objectif :** vérifier que le problème signalé sur 4K peut être reproduit de manière fiable.
- **Comment :** afficher le formulaire à trois largeurs d'affichage (3840, 2500 et 1920 pixels). Avant chaque mesure, **contrôler que la largeur réellement appliquée correspond à celle demandée**, recharger la page, puis relever la largeur d'affichage, l'agrandissement appliqué et la taille de l'image, avec une capture.
- **Variante :** sur un écran de 1920 pixels, réduire le zoom du navigateur à 50 % pour obtenir une largeur d'affichage d'environ 3840 pixels.
- **Résultat attendu :** une disposition différente de celle observée à 1920 pixels, avec un agrandissement de 1,1 à 2500 pixels et de 1,9 à partir de 3500 pixels.

### Test 3 : comparer avec et sans la règle d'agrandissement (`zoom`)

- **Objectif :** déterminer si cette règle est la cause du problème sur grand écran.
- **Comment :** une fois le test 2 valide, afficher le formulaire à 3840 pixels, faire une capture, désactiver la règle d'agrandissement, puis refaire une capture. Décrire précisément ce qui est jugé anormal sur la première capture.
- **Résultat attendu si la règle est en cause :** l'affichage redevient conforme après désactivation.
- **Remarque :** un premier essai n'a pas rétabli l'affichage ; il doit être refait dans des conditions vérifiées.

### Test 4 : comparer Windows et Linux dans des conditions identiques

- **Objectif :** confirmer qu'aucune différence ne vient du système d'exploitation.
- **Comment :** sur chaque poste, avec le même navigateur (même version), la même largeur d'affichage et le même agrandissement, relever les mêmes valeurs et comparer les captures.
- **Résultat attendu :** des valeurs identiques, comme observé aux largeurs déjà testées.

### Test 5 : valider l'option retenue

- **Objectif :** s'assurer qu'une modification éventuelle ne dégrade pas l'affichage.
- **Comment :** après le choix d'une option (section 6), tester le formulaire à 1920, 1280, 1056, 1000 et 3840 pixels, sur Windows et sur Linux, avec des captures avant et après.
- **Critères de validation :** disposition conforme à la décision du client, texte lisible, aucune image coupée ou déformée, aucun défilement horizontal inattendu.

---

## Annexe : mesures relevées

Largeur de la colonne des images, selon la largeur d'affichage :

| Largeur d'affichage (px) | Colonne des images (px) | Disposition |
|---|---|---|
| 1920 | 470 | côte à côte |
| 1592 | 455 | côte à côte |
| 1400 | 405 | côte à côte |
| 1200 | 342,5 | côte à côte |
| 1100 | 311,25 | côte à côte |
| 1060 | 298,75 | côte à côte |
| **1050** | **946** | **empilée** |
| 1000 | 896 | empilée |
| 900 | 796 | empilée |
| 800 | 696 | empilée |
| 700 | 598 | empilée |
| 290 | 205 | empilée |

Aux largeurs mesurées sur les deux systèmes (1200, 1000, 900 et 800 pixels), les valeurs sont identiques sous Windows et sous Linux.
