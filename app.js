let main = document.querySelector("#mn");
let btns = document.querySelector(".btns");
let all = document.querySelector("#all");
let container = document.querySelector("#container");
let btn = document.querySelector("#btn");

all.addEventListener("click", () => {
  fetch("https://restaurant.stepprojects.ge/api/Products/GetAll")
    .then((resp) => resp.json())
    .then((resp) => {
      console.log(resp);
      renderHtml(resp);
    });
});
fetch("https://restaurant.stepprojects.ge/api/Products/GetAll")
  .then((resp) => resp.json())
  .then((resp) => {
    console.log(resp);
    renderHtml(resp);
  });

fetch("https://restaurant.stepprojects.ge/api/Categories/GetAll")
  .then((resp) => resp.json())
  .then((resp) => {
    console.log(resp);
    renderBtns(resp);
  })
  .catch((error) => console.error("Error fetching categories:", error));

function renderBtns(categoryArr) {
  categoryArr.forEach((el) => {
    let btn = document.createElement("button");
    btn.style.color = "red"
    btn.style.backgroundColor = "darkred"
    btn.innerText = el.name;
    btn.addEventListener("click", () => {
      fetch(
        `https://restaurant.stepprojects.ge/api/Categories/GetCategory/${el.id}`
      )
        .then((resp) => resp.json())
        .then((resp) => {
          console.log(resp);
          renderHtml(resp.products);
        });
    });
    btns.appendChild(btn);
  });
}


function renderHtml(productArr) {
  main.innerHTML = "";
  productArr.forEach((el) => {
    let btn = document.createElement("button");
    btn.innerText = "Add to Cart";
    btn.classList.add("addBtn");
    btn.addEventListener("click", () => {

      if (localStorage.getItem("token") != null && localStorage.getItem("token") != undefined) {


        fetch("https://restaurant.stepprojects.ge/api/Baskets/GetAll")
          .then(resp => {
            if (!resp.ok) {
              throw new Error("call was not succesfull");
            }
            return resp.json()
          })
          .then(resp => {
            console.log(resp)
            if (resp.some(el1 => el1.product.id == el.id)) {
              resp.forEach(el2 => {
                if (el2.product.id == el.id) {
                  fetch(`https://restaurant.stepprojects.ge/api/Baskets/UpdateBasket`, {
                    method: "PUT",
                    headers: {
                      "Content-Type": "application/json",
                    },
                    body: JSON.stringify({
                      quantity: el2.quantity + 1,
                      price: el2.price + el2.product.price,
                      productId: el2.product.id,
                    }),
                  })

                    .then(resp => {
                      console.log(resp)
                      alert("updated")
                    })
                }
              })

            }
            else {
              fetch("https://restaurant.stepprojects.ge/api/Baskets/AddToBasket", {
                method: "POST",
                headers: {
                  "Content-Type": "application/json",
                },
                body: JSON.stringify({
                  quantity: 1,
                  price: el.price,
                  productId: el.id,
                }),
              }).then(rep => {
                alert("added")
              });
            }

          })
          .catch(er => console.log(er))
      }
      else {

        window.location.href = "login.html"

      }


    });
    let card = document.createElement("div");
    card.innerHTML = `

  <img src="${el.image}" class="card-img-top" alt="...">
  <div class="card-body">
    <h5  class="card-title">${el.name}</h5>
        <h5 class="card-title">${el.price}$</h5>
    <p class="card-text">Some quick example text to build on the card title and make up the bulk of the card’s content.</p>
   
  </div>
    `;
    card.appendChild(btn);
    card.classList.add("card");
    card.style.width = "18rem";
    main.appendChild(card);
  });
}


// <----------------------აკარდიონი------------------------>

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

function renderBtns(categoryArr) {
  categoryArr.forEach((el) => {
    let btn = document.createElement("button");
    btn.innerText = el.name;
    btn.addEventListener("click", (event) => {
      document.querySelectorAll(".btns button").forEach((b) => {
        b.style.backgroundColor = "darkred";
        b.style.color = "red";
        b.addEventListener('click', () => {
          b.style.backgroundColor = "white"
          b.style.color = "red"
          b.style.transition = "0.7s"
        })
         b.addEventListener('click', () => {
          b.style.backgroundColor = ""
          b.style.color = ""
          b.style.transition = ""
        })
      });
      event.target.style.backgroundColor = "red";
      event.target.style.color = "white";
      fetch(
        `https://restaurant.stepprojects.ge/api/Categories/GetCategory/${el.id}`
      )
        .then((resp) => resp.json())
        .then((resp) => {
          console.log(resp);
          renderHtml(resp.products);
        });
    });
    btns.appendChild(btn);
  });
}

//-------------------------------filter------------------------


let spicyRange = document.querySelector("#spicyRange")
let nuts = document.querySelector("#nuts")
let vegan = document.querySelector("#vegan")
let filter = document.querySelector("#filter")
let reset = document.querySelector("#reset")


reset.addEventListener("click", () => {
  fetch("https://restaurant.stepprojects.ge/api/Products/GetAll")
    .then((resp) => resp.json())
    .then((resp) => {
      console.log(resp);
      renderHtml(resp);
    });
})


filter.addEventListener("click", () => {


  fetch(`https://restaurant.stepprojects.ge/api/Products/GetFiltered?vegeterian=${vegan.checked}&nuts=${nuts.checked}&spiciness=${spicyRange.value}`)
    .then(resp => resp.json())
    .then(resp => {
      console.log(resp);
      renderHtml(resp)
    })
})




