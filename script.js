let wall = document.getElementById("wall");

let columns = Math.floor((window.innerWidth -32)/96);
let rows = Math.ceil((window.innerHeight/120));

async function loadArt(){
    let response = await fetch("https://openaccess-api.clevelandart.org/api/artworks/?has_image=1&cc0=1&limit=100&fields=id,title,images");
    let result = await response.json();
    let artworks = result.data;
    console.log(artworks);

    for (let art of artworks){
        if (art.images){
            let img = document.createElement("img");
            img.src = art.images.web.url;
            img.alt = art.title;
            wall.appendChild(img);            
        }
    }
}

loadArt(columns * rows);