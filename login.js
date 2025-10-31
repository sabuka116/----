
let phone = document.querySelector("#phone")
let pass = document.querySelector("#pass")
let reg = document.querySelector("#reg")

let form = document.querySelector("#form")


form.addEventListener("submit", (e)=>{
  e.preventDefault()
  fetch('https://rentcar.stepprojects.ge/api/Users/login', {
    method : "POST",
    headers : {
      'Content-Type' : 'application/json'
    },
    body : JSON.stringify({
      phoneNumber : phone.value,
      password : pass.value
    })
  })
  .then(resp => {
    if(resp.ok){
      resp.json()
    }
    else{
      alert("wrong input")
    }
  })
  .then(resp => {
    console.log(resp)
    localStorage.setItem("token", resp.token)
    window.location.href = "index.html"
  })
})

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
