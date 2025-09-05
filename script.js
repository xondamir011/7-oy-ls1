// response javob kutish
// request malumot yuborish

// fetch('https://dummyjson.com/users')
// .then(request=> request.json())
// .then(data=>{
//   console.log(data.users);
// renderList(data.users)
// })
// const tbody = document.getElementById('tbody')
// const input = document.querySelector('input')

// function renderList(item){
//  item.forEach(foydalanuvchi => {
//     const tr = document.createElement('tr')
//        tr.innerHTML = `
//       <th>${foydalanuvchi.id}</th>
//       <td>${foydalanuvchi.firstName} ${foydalanuvchi.lastName}</td>
//        <td>${foydalanuvchi.address.address} ${foydalanuvchi.address}</td>
//        <td>${foydalanuvchi.age}</td>
//    `
//    tbody.append(tr)
//  });
   
//  const input = document.getElementById('input')

// input.addEventListener("input", () => {
//   const val = input.value.toLowerCase().trim();
//   const filtered = input.filter(input => i.name.toLowerCase().includes(val));
//   renderList(filtered);
// });
// }
// renderList(input)


let users = [];

const container = document.getElementById("container");
const searchInput = document.getElementById("search");


function renderUsers(list) {
  container.innerHTML = "";
  list.forEach((user) => {
    const card = document.createElement("div");
    card.className = "bg-green-600 text-white p-4 rounded shadow";
    card.innerHTML = `
      <h2 class="font-bold text-lg">Ismi: ${user.name}</h2>
      <p>Username: ${user.username}</p>
      <p>Manzil: ${user.address.street}</p>
      <p>Email: ${user.email}</p>
    ; `
    container.appendChild(card);
  });
}


fetch("https://jsonplaceholder.typicode.com/users")
  .then((res) => res.json())
  .then((data) => {
    users = data;
    renderUsers(users); 
  });

searchInput.addEventListener("input", () => {
  const value = searchInput.value.toLowerCase();
  const filtered = users.filter(
    (user) =>
      user.name.toLowerCase().includes(value) ||
      user.email.toLowerCase().includes(value) 
  );
  renderUsers(filtered);
});

