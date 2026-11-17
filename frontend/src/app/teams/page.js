"use client";

import { useReactor } from 'reactotron-react-js';
import { useState } from 'react';

export default function TeamsPage() {
    const router = useRouter();
    const [selectedTeam, setSelectedTeam] = useState("");

    return (
        <main>
            <h1>Choose Your Team</h1>
        </main>
    );
}