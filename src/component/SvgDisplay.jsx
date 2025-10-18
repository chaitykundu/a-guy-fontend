import React from "react";
// ⬇️ Move this to TOP of your file (before ChatInterface)
export default function SvgDisplay({ fileUrl }) {
  const [dataUri, setDataUri] = React.useState("");

  React.useEffect(() => {
    async function loadSvg() {
      try {
        const res = await fetch(
          `${import.meta.env.VITE_REACT_BASE_URL}${fileUrl}`
        );
        const svgText = await res.text();
        const encoded = encodeURIComponent(svgText)
          .replace(/'/g, "%27")
          .replace(/"/g, "%22");
        const uri = `data:image/svg+xml;charset=utf-8,${encoded}`;
        setDataUri(uri);
      } catch (err) {
        console.error("SVG fetch error:", err);
      }
    }
    loadSvg();
  }, [fileUrl]); // ✅ add dependency

  return (
    <div style={{ textAlign: "center", marginTop: 20 }}>
      {dataUri && (
        <div
          className="text-white "
          dangerouslySetInnerHTML={{
            __html: decodeURIComponent(dataUri),
          }}
        />
      )}
    </div>
  );
}
