// Script de démonstration : enregistre un formulaire dont 2 champs ont le même id (=> une insertion échoue)
const formService = require("./services/formService");
const db = require("./base_de_donnee/db");

const id = "Form_test_" + Date.now();
const schema = {
  type: "default",
  components: [
    { id: "champ_A", type: "textfield", label: "Nom", key: "nom" },
    { id: "champ_B", type: "textfield", label: "Prénom", key: "prenom" },
    { id: "champ_B", type: "textfield", label: "Doublon", key: "doublon" }, // même id que champ_B => erreur
  ],
};
// Affiche l'erreur tardive au lieu de planter, pour pouvoir montrer l'état de la base ensuite
process.on("uncaughtException", (e) =>
  console.log("ERREUR TARDIVE (après le message de succès) :", e.message)
);
(async () => {
  try {
    const msg = await formService.saveForm(id, "TEST BUG", schema);
    console.log("RESULTAT saveForm :", msg);
  } catch (e) {
    console.log("ERREUR saveForm :", e.message);
  }

  // On laisse un peu de temps aux écritures en retard, puis on regarde ce qu'il y a vraiment en base
  setTimeout(() => {
    db.get("SELECT COUNT(*) AS n FROM forms WHERE id = ?", [id], (e, f) => {
      db.get("SELECT COUNT(*) AS n FROM components WHERE form_id = ?", [id], (e2, c) => {
        console.log("\n--- ETAT DE LA BASE ---");
        console.log("Formulaire enregistré :", f.n === 1 ? "OUI" : "NON");
        console.log("Composants enregistrés :", c.n, "sur 3");
        process.exit();
      });
    });
  }, 500);
})();