let wall = document.getElementById("wall");

let moreButton = document.getElementById("more");
let skip = 0;

let popup = document.getElementById("popup");
let closePopupWindow= document.getElementById("closePopupWindow");
let popupArt = document.getElementById("popupArt");
let artTitle = document.getElementById("artTitle");
let artArtist = document.getElementById("artArtist");
let artFunFact = document.getElementById("artFunFact")

let columns = Math.floor((window.innerWidth -32)/96);
let rows = Math.ceil((window.innerHeight/120));

async function openPopup(art){
    artTitle.textContent = art.title
    popupArt.src = art.images.web.url;
    // artArtist.textContent = art.creators[0].name;
    if (art.creators.length > 0){
        artArtist.textContent = art.creators[0].name;
    } else {
        artArtist.textContent = "Artist unknown"
    }
    // artDescription.textContent = art.did_you_know;
    if (art.did_you_know){
        artFunFact.textContent = art.did_you_know;
    } else {
        artFunFact.textContent = "Sorry! Could not find one :(";
    }
    popup.showModal();
}


async function loadArt(amount){
    let response = await fetch("https://openaccess-api.clevelandart.org/api/artworks/?has_image=1&cc0=1&limit=" + amount + "&skip=" + skip + "&fields=id,title,images,creators,did_you_know");
    let result = await response.json()
    let artworks = result.data;

    console.log(artworks);

    for (let art of artworks){
        if (art.images){
            let img = document.createElement("img");
            img.src = art.images.web.url;
            img.alt = art.title;
            wall.appendChild(img);            
            img.addEventListener("click", function(){
                openPopup(art);
            });
        }
    }

    skip = skip + amount;
}


loadArt(columns * rows);

moreButton.addEventListener("click", function(){
    loadArt(100);
});

closePopupWindow.addEventListener("click", function(){
    popup.close();
});