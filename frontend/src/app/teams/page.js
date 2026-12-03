"use client";

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import styles from './teams.module.css';

const conferences = [
    {
        name: 'Eastern Conference',
        divisions: ['Atlantic', 'Metropolitan']
    },
    {
        name: 'Western Conference',
        divisions: ['Central', 'Pacific']
    }
];

export default function TeamsPage() {
    const router = useRouter();

    const [standings, setStandings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        async function fetchStandings() {
            try {
                const response = await fetch('/api/standings');

                if (!response.ok) {
                    throw new Error('Could not retrieve NHL standings');
                }

                const data = await response.json();

                setStandings(data.standings);
            } catch (error) {
                console.error(error);
                setError(error.message);
            } finally {
                setLoading(false);
            }
        }

        fetchStandings();
    }, []);

    if (loading) {
        return <main className={styles.page}>
            <h1>Loading NHL Standings...</h1>
        </main>;
    }

    if (error) {
        return <main className={styles.page}>
            <h1>Unable to Load Standings</h1>
            <p>{error}</p>
        </main>;
    }

    return (
        <main className={styles.page}>
            <header className={styles.header}>
                <p className={styles.eyebrow}>2026–27 NHL SEASON</p>
                <h1>NHL Standings</h1>
                <p>Every division. Every team. One place.</p>
            </header>

            {conferences.map((conference) => (
                <section
                    key={conference.name}
                    className={styles.conference}
                >
                    <h2>{conference.name}</h2>

                    <div className={styles.divisionGrid}>
                        {conference.divisions.map((division) => {
                            const divisionTeams = standings
                                .filter(team =>
                                    team.divisionName === division &&
                                    team.conferenceName ===
                                        conference.name.replace(' Conference', '')
                                )
                                .sort((a, b) =>
                                    a.divisionSequence - b.divisionSequence
                                );

                            return (
                                <div
                                    key={division}
                                    className={styles.division}
                                >
                                    <h3>{division} Division</h3>

                                    <div className={styles.tableWrapper}>
                                        <table>
                                            <thead>
                                                <tr>
                                                    <th>#</th>
                                                    <th>Team</th>
                                                    <th>GP</th>
                                                    <th>W</th>
                                                    <th>L</th>
                                                    <th>OTL</th>
                                                    <th>PTS</th>
                                                </tr>
                                            </thead>

                                            <tbody>
                                                {divisionTeams.map((team) => (
                                                    <tr
                                                        key={team.teamAbbrev.default}
                                                        onClick={() =>
                                                            router.push(
                                                                `/dashboard/${team.teamAbbrev.default}`
                                                            )
                                                        }
                                                        className={styles.teamRow}
                                                    >
                                                        <td>
                                                            {team.divisionSequence}
                                                        </td>

                                                        <td>
                                                            <div className={styles.teamInfo}>
                                                                <img
                                                                    src={team.teamLogo}
                                                                    alt=""
                                                                />
                                                                <span>
                                                                    {team.teamName.default}
                                                                </span>
                                                            </div>
                                                        </td>

                                                        <td>{team.gamesPlayed}</td>
                                                        <td>{team.wins}</td>
                                                        <td>{team.losses}</td>
                                                        <td>{team.otLosses}</td>
                                                        <td className={styles.points}>
                                                            {team.points}
                                                        </td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </section>
            ))}
        </main>
    );
}