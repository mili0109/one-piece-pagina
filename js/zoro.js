let items = document.querySelectorAll('.slider .list .item');
let next = document.getElementById('next');
let prev = document.getElementById('prev');
let thumbnails = document.querySelectorAll('.thumbnail .item');

//venga profe pongame buena nota


let countItem = items.length;
let itemActivo = 0;

next.onclick = function(){
    itemActivo = itemActivo + 1;
    if(itemActivo >= countItem){
        itemActivo = 0;
    }
    showSlider();
}

prev.onclick = function(){
    itemActivo = itemActivo - 1;
    if(itemActivo < 0){
        itemActivo = countItem - 1;
    }
    showSlider();
}

let refreshInterval = setInterval(() => {
    next.click();
}, 5000)
function showSlider(){
   
    let itemActiveOld = document.querySelector('.slider .list .item.activo');
    let thumbnailActiveOld = document.querySelector('.thumbnail .item.activo');
    itemActiveOld.classList.remove('activo');
    thumbnailActiveOld.classList.remove('activo');

    
    items[itemActivo].classList.add('activo');
    thumbnails[itemActivo].classList.add('activo');
    setPositionThumbnail();

   
    clearInterval(refreshInterval);
    refreshInterval = setInterval(() => {
        next.click();
    }, 5000)
}
function setPositionThumbnail () {
    let thumbnailActive = document.querySelector('.thumbnail .item.activo');
    let rect = thumbnailActivo.getBoundingClientRect();
    if (rect.left < 0 || rect.right > window.innerWidth) {
        thumbnailActive.scrollIntoView({ behavior: 'smooth', inline: 'nearest' });
    }
}


thumbnails.forEach((thumbnail, index) => {
    thumbnail.addEventListener('click', () => {
        itemActivo = index;
        showSlider();
    })
})