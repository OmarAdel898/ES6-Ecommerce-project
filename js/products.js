
var element=``;
// {
//     category
// : 
// "men's clothing"
// description
// : 
// "Your perfect pack for everyday use and walks in the forest. Stash your laptop (up to 15 inches) in the padded sleeve, your everyday"
// id
// : 
// 1
// image
// : 
// "https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_t.png"
// price
// : 
// 109.95
// rating
// : 
// {rate: 3.9, count: 120}
// title
// : 
// "Fjallraven - Foldsack No. 1 Backpack, Fits 15 Laptops"
// }
const cards=document.getElementById('cards');
var prodDetail=0;
var prodAddcart=0;
fetch('https://fakestoreapi.com/products')
.then(res=>res.json())
.then(data=>{
    console.log(data,typeof data);
    data.forEach(prod=>{
        element+=`
        <div class="pcard col-2">
            <div class="pcard__img">
                <img src="${prod.image}" alt="">
            </div>
            <div class="pcard__info d-flex flex-column justify-content-evenly">
                <h3 class="pcard__title" id="pcard__title">${prod.title}</h3>
                <p class="pcard__price" id="pcard__price">$${prod.price}</p>
                <div class="pcard__btns d-flex justify-content-between  align-items-center">
                    <button id="detail__btn" class="detail__btn" onclick="showDetails(${prod.id});"><i class="fa-regular fa-eye"></i></button>
                    <button id="addtocart__btn" class="addtocart__btn" onclick="prodAddcart=1"><i class="fa-solid fa-plus"></i></button>
                </div>
            </div>
        </div>
        `
        cards.innerHTML+=element;
    })
});

function showDetails(prodId){
    localStorage.setItem('productDetails',prodId);
    location.href=`../pages/product.html`;
}