import { useEffect, useState } from "react";

function PhotoGallery() {
  const [photos, setPhotos] = useState([]);

 const fetchPhotos = async () => {
  try {
    // Tworzymy sztuczną tablicę 10 zdjęć
    const data = Array.from({ length: 10 }, (_, index) => ({
     
      thumbnailUrl: "https://picsum.photos/200/200",

    }));

    setPhotos(data);
  } catch (error) {
    console.error("Błąd podczas pobierania zdjęć:", error);
  }
};

  useEffect(() => {
    fetchPhotos();
  }, []);

  return (
    <div>
      <h1>Galeria zdjęć</h1>

      <button onClick={fetchPhotos}>Odśwież</button>

      <div style={{ display: "flex", flexWrap: "wrap", gap: "20px", marginTop: "20px" }}>
        {photos.map((photo) => (
          <div
            key={photo.id}
            style={{
              border: "1px solid #ccc",
              padding: "10px",
              width: "200px",
              textAlign: "center",
            }}
          >
            <img
              src={photo.thumbnailUrl}
              alt={photo.title}
              style={{ width: "100%", marginBottom: "10px" }}
            />
            <p>{photo.title}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default PhotoGallery;
