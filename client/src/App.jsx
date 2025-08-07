import { useState, useRef } from "react";

function App() {
  const [uploadedUrl, setUploadedUrl] = useState(null);
  const [message, setMessage] = useState("");
  const fileInputRef = useRef();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const file = fileInputRef.current.files[0];
    if (!file) {
      setMessage("Por favor, selecciona un archivo.");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);

    const res = await fetch("http://localhost:3001/upload", {
      method: "POST",
      body: formData,
    });

    const data = await res.json();
    setMessage(data.message);
    const url = "http://localhost:3001/" + data.path;
    setUploadedUrl(url);
  };

  return (
    <div style={{ padding: "2rem", fontFamily: "sans-serif" }}>
      <h1>Subir archivo</h1>
      <form onSubmit={handleSubmit}>
        <input type="file" ref={fileInputRef} />
        <button type="submit">Subir</button>
      </form>
      {message && <p>{message}</p>}
      {uploadedUrl && (
        <div>
          <h3>Archivo subido:</h3>
          <img src={uploadedUrl} alt="Subido" width="200" />
        </div>
      )}
    </div>
  );
}

export default App;
