"use server";

export interface Player {
  idPlayer: string;
  strPlayer: string;
  strPosition: string;
  strNationality?: string;
  strThumb?: string; // player image
}

export async function getArsenalPlayers(): Promise<Player[]> {
  const ARSENAL_ID = 133604; // Arsenal team ID in TheSportsDB

  try {
    const res = await fetch(
      `https://www.thesportsdb.com/api/v1/json/${process.env.SPORTSDB_API_KEY}/lookup_all_players.php?id=${ARSENAL_ID}`
    );
    console.log("TheSportsDB status:", res.status);

    if (!res.ok) {
      const text = await res.text();
      console.error("TheSportsDB error:", text);
      return [];
    }

    const data = await res.json();
    const players: Player[] = Array.isArray(data.player)
      ? data.player.map((p: any) => ({
          idPlayer: p.idPlayer,
          strPlayer: p.strPlayer,
          strPosition: p.strPosition,
          strNationality: p.strNationality,
          strThumb: p.strThumb, // player image
        }))
      : [];

    console.log("Fetched Arsenal players:", players);
    return players;
  } catch (error) {
    console.error("Fetch failed:", error);
    return [];
  }
}