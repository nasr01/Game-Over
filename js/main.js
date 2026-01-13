
async function getDataMmorpg() {
    try {
        const options = {
            method: 'GET',
            headers: {
                'x-rapidapi-key': '04c40d94c5mshb4349fb27e1d95ap117fa7jsn17e6bf0c229a',
                'x-rapidapi-host': 'free-to-play-games-database.p.rapidapi.com'
            }
        };
        let response = await fetch('https://free-to-play-games-database.p.rapidapi.com/api/games?platform=browser&category=mmorpg&sort-by=release-date', options)

        let allGames = await response.json()

        displayData(allGames, '.mmorpg');
        // console.log(allGames);

    } catch (error) {
        console.error(error);
    }
}

async function getDataShooter() {
    try {
        const options = {
            method: 'GET',
            headers: {
                'x-rapidapi-key': '04c40d94c5mshb4349fb27e1d95ap117fa7jsn17e6bf0c229a',
                'x-rapidapi-host': 'free-to-play-games-database.p.rapidapi.com'
            }
        };
        let response = await fetch('https://free-to-play-games-database.p.rapidapi.com/api/games?platform=browser&category=shooter&sort-by=release-date', options)

        let allGames = await response.json()

        displayData(allGames, '.shooter');
        // console.log(allGames);

    } catch (error) {
        console.error(error);
    }
}

async function getDataSailing() {
    try {
        const options = {
            method: 'GET',
            headers: {
                'x-rapidapi-key': '04c40d94c5mshb4349fb27e1d95ap117fa7jsn17e6bf0c229a',
                'x-rapidapi-host': 'free-to-play-games-database.p.rapidapi.com'
            }
        };
        let response = await fetch('https://free-to-play-games-database.p.rapidapi.com/api/games?platform=browser&category=sailing&sort-by=release-date', options)

        let allGames = await response.json()

        displayData(allGames, '.sailing');
        // console.log(allGames);

    } catch (error) {
        console.error(error);
    }
}


async function getDataPermadeath() {
    try {
        const options = {
            method: 'GET',
            headers: {
                'x-rapidapi-key': '04c40d94c5mshb4349fb27e1d95ap117fa7jsn17e6bf0c229a',
                'x-rapidapi-host': 'free-to-play-games-database.p.rapidapi.com'
            }
        };
        let response = await fetch('https://free-to-play-games-database.p.rapidapi.com/api/games?platform=browser&category=permadeath&sort-by=release-date', options)

        let allGames = await response.json()

        displayData(allGames, '.permadeath');
        // console.log(allGames);

    } catch (error) {
        console.error(error);
    }
}

async function getDataSuperhero() {
    try {
        const options = {
            method: 'GET',
            headers: {
                'x-rapidapi-key': '04c40d94c5mshb4349fb27e1d95ap117fa7jsn17e6bf0c229a',
                'x-rapidapi-host': 'free-to-play-games-database.p.rapidapi.com'
            }
        };
        let response = await fetch('https://free-to-play-games-database.p.rapidapi.com/api/games?platform=browser&category=superhero&sort-by=release-date', options)

        let allGames = await response.json()

        displayData(allGames, '.superhero');
        // console.log(allGames);

    } catch (error) {
        console.error(error);
    }
}

async function getDataPixel() {
    try {
        const options = {
            method: 'GET',
            headers: {
                'x-rapidapi-key': '04c40d94c5mshb4349fb27e1d95ap117fa7jsn17e6bf0c229a',
                'x-rapidapi-host': 'free-to-play-games-database.p.rapidapi.com'
            }
        };
        let response = await fetch('https://free-to-play-games-database.p.rapidapi.com/api/games?platform=browser&category=pixel&sort-by=release-date', options)

        let allGames = await response.json()

        displayData(allGames, '.pixel');
        // console.log(allGames);

    } catch (error) {
        console.error(error);
    }
}


function displayData(games, place) {
    const container = document.querySelector(place);
    container.innerHTML = "";

    games.forEach(game => {
        container.innerHTML += ` <div class="col-lg-3 col-md-4 col-sm-6 col-12 my-3">
                <div class="card h-100 border-black">
                    <img src="${game.thumbnail}" class="card-img-top p-2 bg-27230" alt="${game.title}">
                    <div class="card-body position-relative bg-27230 text-white">
                        <h6 class="card-title">${game.title}</h6>
                        <p class="card-text text-center my-3">${game.short_description}</p>
                        <button class="btn btn-primary position-absolute top-0 end-0 m-2">
                            free
                        </button>
                    </div>
                    <div class="card-footer bg-27230 text-white border-black position-relative">
                       <small>${game.genre}</small>
                       <small class="position-absolute end-0 me-3"> ${game.platform} </small>
                    </div>
                </div>
            </div>`;
    });
}

function callFunction(){

    getDataMmorpg();
    getDataShooter();
    getDataSailing();
    getDataPermadeath();
    getDataSuperhero();
    getDataPixel();
}

callFunction();