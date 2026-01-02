var prodId=localStorage.getItem('productDetails');
var stars=document.getElementsByClassName('fa-star');
var prodContainer=document.getElementById('prod');
console.log(prodId);


fetch(`https://fakestoreapi.com/products/${prodId}`)
.then(res=>res.json())
.then(prod=>{
    var startNumber=Math.round(prod.rating.rate);
    console.log(startNumber);
    
    prodContainer.innerHTML=`
            <div class="prod__img col-3">
                <img src="${prod.image}" alt="">
            </div>
            <div class="prod__info col-5 d-flex flex-column justify-content-evenly">
                <p class="prod__title">${prod.title}</p>
                <div class="prod__rate d-flex">
                    <span id="rate__stars">
                        <i class="fa-regular fa-star"></i>
                        <i class="fa-regular fa-star "></i>
                        <i class="fa-regular fa-star"></i>
                        <i class="fa-regular fa-star"></i>
                        <i class="fa-regular fa-star"></i>
                    </span> <p id="rate__count">${prod.rating.count} Ratings</p> 
                </div>
                <div class="prod__price">
                    <p id="price">$ ${prod.price}</p>
                </div>
                <p id="prod__desc">${prod.description}</p>
                <button class="addCart__btn btn" onclick="addToCart(${prod.id})">Add To Cart</button>
            </div>
    `;
    colorStars(startNumber)
})

console.log(stars);

function colorStars(num){
    for(let i=0;i<num;i++){
        stars[i].classList.add('fa-solid');
    }
}

