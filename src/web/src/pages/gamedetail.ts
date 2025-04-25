interface Game {
    title: string;
    image: string;
    description?: string;
}

class GameDetailsComponent extends HTMLElement {
    public connectedCallback(): void {
        const shadow: ShadowRoot = this.attachShadow({ mode: "open" });

        const raw: string | null = sessionStorage.getItem("selectedGame");
        if (!raw) {
            shadow.innerHTML = "<p>Geen game geselecteerd.</p>";
            return;
        }
        // console.log("beschrijving", game.description);
        const game: Game = JSON.parse(raw) as Game;

        const style: string = `
            .details-container {
                max-width: 600px;
                margin: 2rem auto;
                padding: 1rem;
                background: #f9f9f9;
                border-radius: 10px;
                box-shadow: 0 2px 8px rgba(0,0,0,0.1);
            }

            .details-container img {
                width: 100%;
                border-radius: 10px;
                margin-bottom: 1rem;
            }

            .details-container h1 {
                margin-bottom: 0.5rem;
            }

            .details-container p {
                color: #444;
            }
        `;

        shadow.innerHTML = `
        <style>${style}</style>
        <div class="details-container">
            <img src="${game.image}" alt="Game Image" />
            <h1>${game.title}</h1>
            <div>${game.description || "Geen beschrijving beschikbaar."}</div>
        </div>
    `;
    }
}

window.customElements.define("game-details", GameDetailsComponent);
