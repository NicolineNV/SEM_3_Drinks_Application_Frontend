const API_URL = "https://drinksapi.nvisby.com/api/v1";
const FAVORITES_KEY = "favorites";

let allCocktails = [];
let selectedId = null;


async function fetchJson(path) {
    const response = await fetch(`${API_URL}${path}`);
    if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
    }
    return response.json();
}


function getFavorites() {
    try {
        return JSON.parse(localStorage.getItem(FAVORITES_KEY)) ?? [];
    } catch {
        return [];
    }
}

function saveFavorites(ids) {
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(ids));
}


function toggleFavorite(id) {
    const favorites = getFavorites();
    const updated = favorites.includes(id) 
        ? favorites.filter(f => f !== id)
        : [...favorites, id];
    
    saveFavorites(updated);
    return updated.includes(id);
}


function renderFamilyOptions(families, cocktails) {
    const counts = cocktails.reduce((acc, c) => {
        acc[c.cocktailFamily] = (acc[c.cocktailFamily] ?? 0) + 1;
        return acc;
    }, {});

    const select = document.getElementById("family-filter");
    select.innerHTML = 
        `<option value="">All families (${cocktails.length})</option>`+
        families
            .map(f => `<option value="${f.name}">${f.name} (${counts[f.name] ?? 0})</option>`)
            .join("");
}


function renderCocktails(cocktails) {
    const favorites = getFavorites();
    const list = document.getElementById("cocktail-list");
    
    list.innerHTML = cocktails
        .map(c => `
            <li>
                <button type="button" data-id="${c.id}" ${c.id === selectedId ? 'aria-current="true"' : ""}>
                    ${favorites.includes(c.id) ? "♥ " : ""}${c.name}
                </button> 
                <small>(${c.cocktailFamily})</small>
            </li>`)
        .join("");
}


function favoriteLabel(isFavorite) {
    return isFavorite ? "♥ Saved" : "♡ Save";
}


function renderDetails(cocktail) {
    const details = document.getElementById("cocktail-details");

    const ingredients = [cocktail.spirit, cocktail.liqueur, 
                            cocktail.mixer, cocktail.syrup].filter(Boolean);
    
    const isFavorite = getFavorites().includes(cocktail.id);

    details.innerHTML = `
        <h2>${cocktail.name}</h2>
        <button type="button" class="favorite-toggle" data-id="${cocktail.id}" aria-pressed="${isFavorite}">
            ${favoriteLabel(isFavorite)}
        </button>
        <p><em>${cocktail.description}</em></p>
        <p>Family: ${cocktail.cocktailFamily}</p>
        <h3>Ingredients</h3>
        <ul>${ingredients.map(i => `<li>${i}</li>`).join("")}</ul>
        ${cocktail.garnish ? `<p>Garnish: ${cocktail.garnish}</p>` : ""}
        <h3>Instructions</h3>
        <p>${cocktail.instructions}</p>
    `;

    details.removeAttribute("hidden");
}


function showDetailsMessage(message) {
    const details = document.getElementById("cocktail-details");
    details.textContent = message;
    details.removeAttribute("hidden");
}


function refreshList() {
    const selected = document.getElementById("family-filter").value;
    const shown = selected === ""
        ? allCocktails
        : allCocktails.filter(c => c.cocktailFamily === selected);

    renderCocktails(shown);
    document.getElementById("status").textContent =
        `Showing ${shown.length} cocktails · ${getFavorites().length} favorites`;
}


document.getElementById("family-filter").addEventListener("change", refreshList);


document.getElementById("cocktail-list").addEventListener("click", async (event) => {
    const button = event.target.closest("button[data-id]");
    if (!button) return;

    selectedId = Number(button.getAttribute("data-id"));
    refreshList();
    showDetailsMessage("Loading...");

    try {
        const cocktail = await fetchJson(`/cocktails/${selectedId}`);
        renderDetails(cocktail);
    } catch (error) {
        showDetailsMessage(`Could not load details: ${error.message}`);
        console.error(error);
    }
});


document.getElementById("cocktail-details").addEventListener("click", (event) => {
    const button = event.target.closest(".favorite-toggle");
    if(!button) return;

    const id = Number(button.getAttribute("data-id"));
    const isFavorite = toggleFavorite(id);

    button.setAttribute("aria-pressed", String(isFavorite));
    button.textContent = favoriteLabel(isFavorite);
    refreshList();
});


async function init() {
    try {
        const [families, cocktails] = await Promise.all([
            fetchJson("/families"),
            fetchJson("/cocktails")
        ]);

        allCocktails = cocktails;
        renderFamilyOptions(families, cocktails);
        refreshList();

    } catch (error) {
        document.getElementById("status").textContent = `Could not load families: ${error.message}`;
        console.error(error);
    }
}


init();