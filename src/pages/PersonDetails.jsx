import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "../styles/PersonDetails.css";

export default function PersonDetails() {
  const { id } = useParams();
  const [person, setPerson] = useState(null);
  const [errorMsg, setErrorMsg] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const loadPersonDetails = async () => {
      const token = localStorage.getItem("bearer");
      if (!token) {
        setErrorMsg("Please log in to view this person's details.");
        return;
      }

      try {
        const response = await fetch(`http://4.237.58.241:3000/people/${id}`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (!response.ok) {
          throw new Error("Failed to fetch person details.");
        }

        const result = await response.json();
        setPerson(result);
      } catch (err) {
        console.error("Error fetching person:", err);
        setErrorMsg(err.message || "Something went wrong.");
      }
    };

    loadPersonDetails();
  }, [id]);

  if (errorMsg) {
    return <p style={{ padding: "2rem", color: "crimson" }}>{errorMsg}</p>;
  }

  if (!person) {
    return <p style={{ padding: "2rem" }}>Fetching person details...</p>;
  }

  return (
    <div className="personalDetails">
      <h2>{person.name}</h2>
      <p><strong>Born:</strong> {person.birthYear || "Unknown"}</p>
      <p><strong>Died:</strong> {person.deathYear || "Still alive"}</p>

      <h3 style={{ marginTop: "2rem" }}>Roles</h3>
      <ul>
        {person.roles.map((role, idx) => (
          <li key={idx}>
            {role.movieName} ({role.category}) as{" "}
            {role.characters?.length ? role.characters.join(", ") : "Unknown"} – IMDb: {role.imdbRating}
          </li>
        ))}
      </ul>
    </div>
  );
}
