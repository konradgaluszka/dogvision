import dynamic from "next/dynamic";

function Home() {
  return (
    <main style={{ padding: "2rem", fontFamily: "system-ui, sans-serif" }}>
      <h1>Hello World</h1>
      <p>Dogvision frontend is running.</p>
    </main>
  );
}

export default dynamic(() => Promise.resolve(Home), { ssr: false });
