import Link from "next/link";

export default function Home() {
    return (
        <main className = "landing">
            <nav className = "navbar">
                <Link href = "/" className = "logo">
                    NHL Dashboard
                </Link>
            </nav>

            <section className = "hero">
                <p className = "eyebrow">ONE PLACE, ALL THE SCORES</p>

                <h1>
                    Stats at your fingertips.
                </h1>

                <p className = "description">
                    I built this website to practice and learn skills with frontend and backend programming skills.
                    I combined my love for hockey with my passion for coding to bring you this real-time dashboard, 
                    complete with team colors and logos! Simply select the team you want to see the stats of in the dropdown menu
                    and you can see their current record, points, and games played. You can veiw their recent and live games, scores,
                    and upcoming games. Stay tuned for more features to come!
                </p>

                <Link href = "/dashboard" className = "cta">
                    Explore the Dashboard
                </Link>
            </section>
        </main>
    );
}