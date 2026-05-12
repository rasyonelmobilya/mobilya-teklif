import { useState } from "react";
import logo from "./assets/logo.png";

function App() {
  const [genislik, setGenislik] = useState("");
  const [yukseklik, setYukseklik] = useState("");
  const [derinlik, setDerinlik] = useState("");
  const [cekmece, setCekmece] = useState("");
  const [kapak, setKapak] = useState("");
  const [renk, setRenk] = useState("");

  let fiyat =
    Number(genislik) *
      Number(yukseklik) *
      Number(derinlik) *
      0.02 +
    Number(cekmece) * 700 +
    Number(kapak) * 500;

  if (renk === "Antrasit") fiyat += 600;
  if (renk === "Ceviz") fiyat += 600;
  if (renk === "Kumtasi") fiyat += 600;

  const teklifAl = () => {
    const mesaj = `Merhaba,

Mobilya Teklif Bilgileri

Genislik: ${genislik} cm
Yukseklik: ${yukseklik} cm
Derinlik: ${derinlik} cm
Kapak Sayisi: ${kapak}
Cekmece Sayisi: ${cekmece}
Renk: ${renk}

Tahmini Fiyat: ${Math.round(fiyat)} TL`;

    const url = `https://wa.me/905016645661?text=${encodeURIComponent(
      mesaj
    )}`;

    window.open(url, "_blank");
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#f5f5f5",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "Arial",
      }}
    >
      <div
        style={{
          background: "white",
          padding: "40px",
          borderRadius: "20px",
          width: "420px",
          boxShadow: "0 0 20px rgba(0,0,0,0.1)",
        }}
      >
        <img
          src={logo}
          alt="logo"
          style={{
            width: "180px",
            display: "block",
            margin: "0 auto 20px",
          }}
        />

        <h1
          style={{
            textAlign: "center",
            fontSize: "32px",
            marginBottom: "25px",
          }}
        >
          Rasyonel Mobilya
        </h1>

        <input
          type="number"
          placeholder="Genislik (cm)"
          value={genislik}
          onChange={(e) => setGenislik(e.target.value)}
          style={inputStyle}
        />

        <input
          type="number"
          placeholder="Yukseklik (cm)"
          value={yukseklik}
          onChange={(e) => setYukseklik(e.target.value)}
          style={inputStyle}
        />

        <input
          type="number"
          placeholder="Derinlik (cm)"
          value={derinlik}
          onChange={(e) => setDerinlik(e.target.value)}
          style={inputStyle}
        />

        <input
          type="number"
          placeholder="Kapak Sayisi"
          value={kapak}
          onChange={(e) => setKapak(e.target.value)}
          style={inputStyle}
        />

        <input
          type="number"
          placeholder="Cekmece Sayisi"
          value={cekmece}
          onChange={(e) => setCekmece(e.target.value)}
          style={inputStyle}
        />

        <select
          value={renk}
          onChange={(e) => setRenk(e.target.value)}
          style={inputStyle}
        >
          <option value="">Renk Seciniz</option>
          <option value="Beyaz">Beyaz</option>
          <option value="Antrasit">Antrasit</option>
          <option value="Ceviz">Ceviz</option>
          <option value="Kumtasi">Kumtasi</option>
        </select>

        <h2
          style={{
            marginTop: "25px",
            textAlign: "center",
          }}
        >
          Tahmini Fiyat: {Math.round(fiyat)} TL
        </h2>

        <p
          style={{
            textAlign: "center",
            color: "gray",
            fontSize: "14px",
          }}
        >
          Bu fiyat ortalama fiyatlandirmadir.
        </p>

        <button
          onClick={teklifAl}
          style={{
            width: "100%",
            padding: "15px",
            marginTop: "20px",
            background: "black",
            color: "white",
            border: "none",
            borderRadius: "10px",
            cursor: "pointer",
            fontSize: "16px",
          }}
        >
          Teklif Gonder
        </button>
      </div>
    </div>
  );
}

const inputStyle = {
  width: "100%",
  padding: "12px",
  marginTop: "15px",
  borderRadius: "8px",
  border: "1px solid #ccc",
};

export default App;