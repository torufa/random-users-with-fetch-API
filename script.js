function change() {
  // Select main container where all cards will go
  let main = document.querySelector(".main");
  main.innerHTML = "";

  fetch("https://randomuser.me/api/?results=1")
    .then((res) => res.json())
    .then((data) => {
      data.results.forEach((u) => {
        // Create card container
        const card = document.createElement("div");
        card.className = "bg-gray-900 rounded-lg shadow-lg p-6 w-80";

        // Image wrapper
        const imgWrapper = document.createElement("div");
        imgWrapper.className = "flex justify-center mb-4";

        // Image element
        const img = document.createElement("img");
        img.src = u.picture.large;
        img.alt = "User Avatar";
        img.className = "w-24 h-24 rounded-full border-4 border-blue-500";

        imgWrapper.appendChild(img);

        // User name
        const name = document.createElement("h2");
        name.className = "text-2xl font-bold text-center mb-2";
        name.textContent = u.name.first + " " + u.name.last;

        // User email
        const email = document.createElement("p");
        email.className = "text-gray-400 text-center mb-4";
        email.textContent = u.email;

        // Append elements to card
        card.appendChild(imgWrapper);
        card.appendChild(name);
        card.appendChild(email);

        // Append card to main container
        main.appendChild(card);
      });
    });
}

let btn = document.createElement("button");
btn.innerText = "Refresh";
document.body.appendChild(btn);
btn.addEventListener("click", change);
