import Navbar from "../components/navbar.jsx";
import Cards from "../components/card.jsx";

const Homepage = () => {
    const gameData = [
        {
            image: "/assets/Samurai.jpeg",
            title: "Samurai Chains",
            description: "Samurai Chains is a 2D action game that combines fast-paced combat with strategic chain mechanics. Players take on the role of a skilled samurai who wields a unique weapon - a chain that can be used for both offense and defense. The game features intense battles against various enemies, where players must master the art of chaining attacks together to defeat their foes. With its stylish visuals, fluid animations, and challenging gameplay, Samurai Chains offers an immersive experience for fans of action games."
        },
        {
            image: "/assets/Samurai-Chains.avif",
            title: "Samurai Wars",
            description: "Samurai Wars is an epic strategy game set in feudal Japan, where players take on the role of a powerful warlord vying for control over the land. Players must build and manage their own army of samurai warriors, each with unique abilities and skills, to conquer rival factions and expand their territory. The game features a rich storyline filled with political intrigue, alliances, and betrayals, as players navigate through a complex web of relationships and power struggles. With its deep strategic gameplay, stunning visuals, and immersive world-building, Samurai Wars offers an unforgettable gaming experience for fans of strategy games."
        },
        {
            image: "/assets/Cyber-Punk.webp",
            title: "Cyberpunk 2077",
            description: "Cyberpunk 2077 is an open-world action role-playing game set in the dystopian Night City. Players assume the role of V, a mercenary with customizable cybernetic enhancements, as they navigate through a sprawling metropolis filled with crime, corruption, and advanced technology. The game features a branching narrative with multiple endings, allowing players to make choices that impact the story and their character's development. With its immersive world, engaging gameplay mechanics, and stunning visuals, Cyberpunk 2077 offers an unforgettable gaming experience for fans of the cyberpunk genre."
        },
        {
            image: "/assets/fc25.avif",
            title: "FC 25",
            description: "FC 25 is a football game where players can create and manage their own football club, competing against other teams in a dynamic and immersive football experience. The game features realistic gameplay mechanics, allowing players to control every aspect of their team, from tactics and formations to player transfers and training. With its stunning graphics, intuitive controls, and deep strategic elements, FC 25 offers an engaging and authentic football gaming experience for fans of the sport."
            
        },
        {
            image: "/assets/mario.png",
            title: "Super Mario Bros",
            description: "Super Mario Bros is a classic platformer game that follows the adventures of Mario, a plumber who must rescue Princess Peach from the evil Bowser. Players navigate through various levels filled with obstacles, enemies, and power-ups, using Mario's jumping and running abilities to overcome challenges. With its iconic characters, catchy music, and timeless gameplay, Super Mario Bros has become one of the most beloved and influential video games of all time."
        },

    ];  

        
    
    return(
        <section id="home">
            <Navbar />
            <div className="hero">
                <div className="hero-copy">
                    <span className="hero-kicker">Arcade Curation</span>
                    <h1>Enter the Garden of handpicked games and cinematic worlds.</h1>
                    <p>
                        ShadowGarden brings together stylish fighters, neon-drenched adventures, sports staples, and timeless classics in one place. Browse the collection, watch the highlights, and find your next obsession.
                    </p>
                    <div className="hero-actions">
                        <a href="#games" className="hero-primary">Browse Games</a>
                        <a href="#about" className="hero-secondary">Watch the Story</a>
                    </div>
                </div>
                <div className="hero-panel">
                    <p className="hero-panel-label">Featured Drop</p>
                    <h2>5 standout titles</h2>
                    <p>
                        Fast combat, open worlds, football management, and platforming classics selected to keep the page varied and sharp.
                    </p>
                </div>
            </div>
            <div className="section-heading" id="games">
                <span>Collection</span>
                <h2>Games in the Garden</h2>
            </div>
            <div className="card-grid">
                {gameData.map((item, index) => (
                    <Cards
                    key={index}
                    image={item.image}
                    title={item.title}
                    description={item.description}
                    />
                ))}
            </div>        
                                
        </section>
    );
};

export default Homepage;
