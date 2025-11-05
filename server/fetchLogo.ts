"use server";

export interface Team {
  idTeam: string;
  strTeam: string;
  strBadge?: string; // team logo
  strDescriptionEN?: string; // team description
}

export async function getArsenalLogo(): Promise<{ badge?: string; description?: string } | null> {
  const ARSENAL_ID = 133604; // Arsenal team ID in TheSportsDB

  try {
    const res = await fetch(
      `https://www.thesportsdb.com/api/v1/json/${process.env.SPORTSDB_API_KEY}/lookupteam.php?id=${ARSENAL_ID}`,
      { cache: "no-store" } // avoid caching
    );

    console.log("TheSportsDB status:", res.status);

    if (!res.ok) {
      const text = await res.text();
      console.error("TheSportsDB error:", text);
      return null;
    }

    const data = await res.json();

    if (Array.isArray(data.teams) && data.teams.length > 0) {
      const team: Team = data.teams[0];
      console.log("Fetched Arsenal team:", team);
      return {
        badge: team.strBadge,
        description: team.strDescriptionEN,
      };
    }

    return null;
  } catch (error) {
    console.error("Fetch failed:", error);
    return null;
  }
}