import { useEffect, useState } from "react";

interface Programs {
  id: number;
  title: string;
  synopsis: string;
  poster: string;
  country: string;
  year: number;
}

function Programs() {
  const [programs, setPrograms] = useState<Programs[]>([]);

  useEffect(() => {
    fetch(`${import.meta.env.VITE_API_URL}/api/programs`)
      .then((response) => {
        // 1. On vérifie si le serveur a répondu avec un statut 200
        if (response.status === 200) {
          return response.json(); // Si oui, on extrait les données JSON
        }
        // Si non, on lève une erreur pour bloquer le prochain .then
        throw new Error(`Erreur serveur : Statut ${response.status}`);
      })
      .then((data: Programs[]) => {
        // 2. On stocke les données dans le state si tout s'est bien passé
        setPrograms(data);
      })
      .catch((error) => {
        // 3. On gère l'erreur (problème de réseau ou statut différent de 200)
        console.error("Impossible de charger les programmes :", error);
      });
  }, []); // Le tableau vide [] signifie que la requête ne se lance qu'une seule fois, au chargement du composant

  return (
    <div>
      <h2>Liste des Programmes</h2>
      {programs.length === 0 ? (
        <p>Aucun programme trouvé.</p>
      ) : (
        <div>
          {programs.map((program) => (
            <ul key={program.id}>
              <li>{program.title}</li>
              <li>{program.synopsis}</li>
              <li>
                <img src={program.poster} alt="" />
              </li>
            </ul>
          ))}
        </div>
      )}
    </div>
  );
}
export default Programs;
