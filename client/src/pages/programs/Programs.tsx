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
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchPrograms = async () => {
      try {
        const response = await fetch("http://localhost:3310/api/programs");
        if (!response.ok) {
          throw new Error(`Erreur HTTP : ${response.status}`);
        }
        const data = await response.json();
        setPrograms(data);
      } catch (err) {
        if (err instanceof Error) {
          setError(err.message);
        } else {
          setError("Une erreur inconnue est survenue");
        }
      } finally {
        setIsLoading(false);
      }
    };

    fetchPrograms();
  }, []);

  if (isLoading) return <div>Chargement...</div>;
  if (error) return <div>Erreur : {error}</div>;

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
