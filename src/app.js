
// import * as basicLightbox from 'basiclightbox';

// import 'basiclightbox/dist/basicLightbox.min.css';

// const galleryItems = [
//   {
//     preview:
//       'https://cdn.pixabay.com/photo/2019/05/14/16/43/himilayan-blue-poppy-4202825__340.jpg',
//     original:
//       'https://cdn.pixabay.com/photo/2019/05/14/16/43/himilayan-blue-poppy-4202825_1280.jpg',
//     description: 'Hokkaido Flower',
//   },
//   {
//     preview:
//       'https://cdn.pixabay.com/photo/2019/05/14/22/05/container-4203677__340.jpg',
//     original:
//       'https://cdn.pixabay.com/photo/2019/05/14/22/05/container-4203677_1280.jpg',
//     description: 'Container Haulage Freight',
//   },
//   {
//     preview:
//       'https://cdn.pixabay.com/photo/2019/05/16/09/47/beach-4206785__340.jpg',
//     original:
//       'https://cdn.pixabay.com/photo/2019/05/16/09/47/beach-4206785_1280.jpg',
//     description: 'Aerial Beach View',
//   },
//   {
//     preview:
//       'https://cdn.pixabay.com/photo/2016/11/18/16/19/flowers-1835619__340.jpg',
//     original:
//       'https://cdn.pixabay.com/photo/2016/11/18/16/19/flowers-1835619_1280.jpg',
//     description: 'Flower Blooms',
//   },
//   {
//     preview:
//       'https://cdn.pixabay.com/photo/2018/09/13/10/36/mountains-3674334__340.jpg',
//     original:
//       'https://cdn.pixabay.com/photo/2018/09/13/10/36/mountains-3674334_1280.jpg',
//     description: 'Alpine Mountains',
//   },
//   {
//     preview:
//       'https://cdn.pixabay.com/photo/2019/05/16/23/04/landscape-4208571__340.jpg',
//     original:
//       'https://cdn.pixabay.com/photo/2019/05/16/23/04/landscape-4208571_1280.jpg',
//     description: 'Mountain Lake Sailing',
//   },
//   {
//     preview:
//       'https://cdn.pixabay.com/photo/2019/05/17/09/27/the-alps-4209272__340.jpg',
//     original:
//       'https://cdn.pixabay.com/photo/2019/05/17/09/27/the-alps-4209272_1280.jpg',
//     description: 'Alpine Spring Meadows',
//   },
//   {
//     preview:
//       'https://cdn.pixabay.com/photo/2019/05/16/21/10/landscape-4208255__340.jpg',
//     original:
//       'https://cdn.pixabay.com/photo/2019/05/16/21/10/landscape-4208255_1280.jpg',
//     description: 'Nature Landscape',
//   },
//   {
//     preview:
//       'https://cdn.pixabay.com/photo/2019/05/17/04/35/lighthouse-4208843__340.jpg',
//     original:
//       'https://cdn.pixabay.com/photo/2019/05/17/04/35/lighthouse-4208843_1280.jpg',
//     description: 'Lighthouse Coast Sea',
//   },
// ];




// const galleryList = document.querySelector(".js-gallery");

// const createItemMarkup = array => {
//     galleryList.innerHTML = array.map(({preview, original, description}) => `
//         <li class="gallery__item">
//         <img src="${preview}" alt="${description}" data-source="${original}" class="gallery__image">
//     </li>`).join("")
// }


// galleryList.addEventListener("click", openModalClick)


// window.addEventListener("keydown", onEscClose) 



// let instance = null;




// function onEscClose (event) {
//     if (event.code === "Escape") {
//         console.log("Click Escape");
//         instance.close()
        
//     }
    
// }


// function openModalClick (event){
//     if (!event.target.classList.contains("gallery__image")) {
//         return
//     }
    
//     const originImageSrc = event.target.dataset.source;
//     console.log(originImageSrc);
//     instance = basicLightbox.create(`
//     <div class="modal">
//         <img src="${originImageSrc}" alt="">
//     </div>
// `)

// instance.show()
    
// }


// createItemMarkup(galleryItems)


// // instance.close()







import Chart from 'chart.js/auto';

const data = {
  labels: [
    'Red',
    'Blue',
    'Yellow',
    'Green',
    'Tomato'
  ],
  datasets: [{
    label: 'My First Dataset',
    data: [100, 100, 100, 100, 100],
    backgroundColor: [
      'rgb(255, 99, 132)',
      'rgb(54, 162, 235)',
      'rgb(255, 205, 86)',
      'rgb(0, 255, 0)',
      'rgb(255, 99, 71)'
      
    ],
    hoverOffset: 4
  }]
};

// const config = {

// type: 'line',

// data: data,

// options: {}

// };



const config = {
  type: 'doughnut',
  data: data,
};


// const config = {
//   type: 'bar',
//   data: data,
//   options: {
//     scales: {
//       y: {
//         beginAtZero: true
//       }
//     }
//   },
// };

const canvasElement = document.getElementById("myChart")
const myChart = new Chart(canvasElement, config);


