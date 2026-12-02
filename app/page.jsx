// O protótipo completo fica em public/prototipo.html (HTML, CSS e JS num arquivo só).
// Esta página só o exibe em tela cheia, para funcionar no v0 e na Vercel.
export default function Home() {
  return (
    <iframe
      src="/prototipo.html"
      title="App do Cliente Megalink · Protótipo"
      style={{ position: "fixed", inset: 0, width: "100%", height: "100dvh", border: 0 }}
    />
  );
}
