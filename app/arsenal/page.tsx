import styles from './PlayerPage.module.css';
import { getArsenalPlayers, Player } from '../../server/fetchPlayers';

export default async function PlayerPage() {
  const data = await getArsenalPlayers();
  const players = Array.isArray(data) ? data : [];

  return (
    <div className={styles.pageWrapper}>
      <h1>Arsenal Players</h1>
      <div className={styles.grid}>
        {players.map((player: Player) => (
          <div className={styles.playerCard} key={player.idPlayer}>
            {player.strThumb && <img className={styles.playerImage} src={player.strThumb} alt={player.strPlayer} />}
            <h2 className={styles.playerName}>{player.strPlayer}</h2>
            <p className={styles.playerInfo}>Position: {player.strPosition || 'N/A'}</p>
            <p className={styles.playerInfo}>Nationality: {player.strNationality || 'N/A'}</p>
          </div>
        ))}
      </div>
    </div>
  );
}