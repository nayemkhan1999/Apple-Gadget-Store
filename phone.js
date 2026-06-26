const dataLoad = async (searchText = "samsung") => {
  const res = await fetch(
    `https://openapi.programming-hero.com/api/phones?search=${searchText}`,
  );
  const data = await res.json();
  const phones = data.data;
  showDisplayCard(phones);
};

// show display cards
const showDisplayCard = (phones) => {
  const cardContainer = document.getElementById("card-container");
  const seeMore = document.getElementById("see-more");

  // remove old data
  cardContainer.textContent = "";

  // No data found
  if (phones.length === 0) {
    seeMore.classList.add("hidden");
    cardContainer.innerHTML = `
    <div class="text-center col-span-full py-10">
      <h2 class="text-3xl font-bold text-red-500">No Data Found!</h2>
      <p class="mt-2 text-gray-500">Try Again with another keyword.</p>
    </div>
  `;
    return;
  }

  //  see more and conditions
  if (phones.length > 9) {
    seeMore.classList.remove("hidden");
  } else {
    seeMore.classList.add("hidden");
  }

  // do not show all data slice in just 9 data
  phones = phones.slice(0, 9);

  phones.forEach((phone) => {
    // console.log(phone);
    // new div
    const newDiv = document.createElement("div");
    newDiv.innerHTML = `
        <div class="card bg-base-100  shadow-sm">
            <figure>
              <img
                src="${phone.image}"
                alt="Shoes"
              />
            </figure>
            <div class="card-body">
              <h2 class="card-title">${phone.phone_name}</h2>
              <p>
                A card component has a figure, a body part, and inside body
                there are title and actions parts
              </p>
              <div class="card-actions justify-end">
                <button class="btn btn-primary">Buy Now</button>
              </div>
            </div>
          </div>
        `;
    cardContainer.appendChild(newDiv);
  });
};
//  Search function
const inputSearch = () => {
  const inputType = document.getElementById("input-type");
  const searchText = inputType.value;
  inputType.value = "";
  dataLoad(searchText);
  console.log(searchText, "hello");
};

dataLoad();
