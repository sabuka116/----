let cont = document.querySelector("#cont")
//----------
fetch("https://restaurant.stepprojects.ge/api/Baskets/GetAll")
.then(resp =>{
  if(!resp.ok){
    throw new Error("call was not succesfull");
  }
  return resp.json()
})
.then(resp => {
  console.log(resp)
  renderBascket(resp)
})
.catch(er => console.log(er))
//----------------
function renderBascket(arr){
  arr.forEach(el => {
     let card = document.createElement("div")
   card.classList.add("card")
   card.style.width ="18rem"
   card.innerHTML = `
     <img src="${el.product.image}" class="card-img-top" alt="...">
  <div class="card-body">
    <h5 class="card-title">QUANTITY:${el.quantity}</h5>
        <h5 class="card-title">PRICE:${el.price}$</h5>
  </div>`
  let btnDelete = document.createElement("button")
  btnDelete.innerText = "Delete"
  btnDelete.style.backgroundColor="red"
  btnDelete.style.color="white"
  btnDelete.addEventListener("click", ()=>{
      fetch(`https://restaurant.stepprojects.ge/api/Baskets/DeleteProduct/${el.product.id}`, {
        method : "DELETE"
      })
    
     .then(resp => {
      console.log(resp)
      window.location.reload() 
     })
    })
    let btnPlus = document.createElement("button")
  btnPlus.innerText = "+"
  btnPlus.style.backgroundColor="green"
  btnPlus.style.color="white"
  btnPlus.addEventListener("click", ()=>{
      fetch(`https://restaurant.stepprojects.ge/api/Baskets/UpdateBasket`, {
        method : "PUT",
         headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          quantity: el.quantity+1,
          price: el.price+el.product.price,
          productId: el.product.id,
        }),
      })
    
     .then(resp => {
      console.log(resp)
      window.location.reload() 
     })
    })
    let btnMinus = document.createElement("button")
  btnMinus.innerText = "-"
  btnMinus.style.backgroundColor="yellow"
  btnMinus.style.color="white"
  btnMinus.addEventListener("click", ()=>{
      fetch(`https://restaurant.stepprojects.ge/api/Baskets/UpdateBasket`, {
        method : "PUT",
         headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          quantity: el.quantity-1,
          price: el.price-el.product.price,
          productId: el.product.id,
        }),
      })
    
     .then(resp => {
      console.log(resp)
      window.location.reload() 
     })
    })
  card.appendChild(btnDelete)
  card.appendChild(btnPlus)
  card.appendChild(btnMinus)
  cont.appendChild(card)
  });
}
//-------------
const headers = document.querySelectorAll('.accordion-header');

    headers.forEach(header => {
      header.addEventListener('click', () => {
        const content = header.nextElementSibling;

       
        document.querySelectorAll('.accordion-content').forEach(c => {
          if (c !== content) {
            c.style.maxHeight = null;
            c.classList.remove('active');
          }
        });

        
        if (content.style.maxHeight) {
          content.style.maxHeight = null;
          content.classList.remove('active');
        } else {
          content.style.maxHeight = content.scrollHeight + 'px';
          content.classList.add('active');
        }
      });
    });




















