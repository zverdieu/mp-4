import { getArsenalLogo } from "../server/fetchLogo";

export default async function Home() {
  const arsenal = await getArsenalLogo();

  if (!arsenal) {
    return <p>Failed to load Arsenal info.</p>;
  }

  return (
    <div className="home-container">
      <img src={arsenal.badge} alt="Arsenal logo" className="home-logo" />
      <p className="home-description">{arsenal.description}</p>
    </div>
  );
}