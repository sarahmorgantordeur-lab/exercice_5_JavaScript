let page = 1;
chargerPerso(page);
function changerPage (){
    page++;
    chargerPerso(page);
};

function firstPage() {
    page = 1;
    chargerPerso(page);
};

function lastPage() {
    page = 42;
    chargerPerso(page);
};

function pagePrecedente (){
    page--;
    chargerPerso(page);
};

async function chargerPerso(page) {
  let list = document.getElementById("persos");
  list.innerHTML='';
  const res = await fetch(`https://rickandmortyapi.com/api/character?page=${page}`);

  const data = await res.json(); //charger dans data les données du json et reste dans json mais ne doit plus faire un appel à chaque fois
  
  for (const element of data.results) {

    list.appendChild(await createCharacterCard(element));
  }
};

async function createCharacterCard(element) {

  const div = document.createElement("div");
  div.className = "perso";
  let urlImg = element.image;
  const ep = await chargerEpisodes(element.episode);

  if (element.status === "Alive") {
    div.innerHTML = `
            <img src=${urlImg} alt='image' class='caracter'>
            <h2>${element.name}</h2>
            <p class='gender'>${element.gender}</p>
            <span class='species'>${element.species}</span>
            <span class='statusAlive'>${element.status}</span>
            <p>${ep}</p>
            `;

  } else if (element.status === "Dead") {
    div.innerHTML = `
            <img src=${urlImg} alt='image' class='caracter'>
            <h2>${element.name}</h2>
            <p class='gender'>${element.gender}</p>
            <span class='species'>${element.species}</span>
            <span class='statusDead'>${element.status}</span>
            <p>${ep}</p>
            `;
  } else {
    div.innerHTML = `
            <img src=${urlImg} alt='image' class='caracter'>
            <h2>${element.name}</h2>
            <p class='gender'>${element.gender}</p>
            <span class='species'>${element.species}</span>
            <span class='statusDead'>${element.status}</span>
            <p>${ep}</p>
            `;
  } 
    return div;
}

async function chargerEpisodes(caracters) {
  try {
    const promise = caracters.map((car) =>
      fetch(car).then((res) => {
        return res.json();
      })
    );
    const names = await Promise.all(promise);
    let name = names.map((e) => e.name);
    newName = name.join(", ");

    return newName;
  } catch {}
}