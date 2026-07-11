
//  (async function getApi(){


 
 
//  var element = await  fetch("https://forkify-api.jonas.io/api/v2/recipes?search=pizza");

//   var mohamed = await element.json();
//   var data = mohamed.recipe;
//   var mytext ="";
//   for(var i =0; i<data.lengeth;i++){
//     var cartona = `
//     <div class="col-md-3 text-center">
//             <img src="${data[i].image_url[0]}" class="w-100">
//             <h5>${data[i].title}</h5>
//             <h6>${data[i].id}</h6>
          
//         </div> `;
//         mytext = mytext + cartona;
//   }
//   document.querySelector("test").innerHTML = mytext;
//   })();




fetch("https://jsonplaceholder.typicode.com/photos")
.then(function(element){
    return element.json();
})
.then(function (mohamed){
    var data =mohamed.product;
     var mytext ="";
  for(var i =0 ; i< data.length ;i++){
    var cartona = `
    <div class="col-md-3 text-center">
            <img src="${data[i].url[0]}" class="w-100">
            <h5>${data[i].title}</h5>
            <h6>${data[i].id}</h6>
          
        </div> `;
        mytext = mytext + cartona;
  }
  document.querySelector("test").innerHTML = mytext;
});