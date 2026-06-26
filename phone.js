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
  const spinner = document.getElementById("loading-spinner");

  // remove old data
  cardContainer.textContent = "";

  // No data found
  if (phones.length === 0) {
    seeMore.classList.add("hidden");
    spinner.classList.add("hidden");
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
              <h2 class="card-title items-center justify-center font-bold">${phone.phone_name}</h2>             
              <div class="card-actions justify-center">
                <button onClick = "detailsDataLoad('${phone.slug}')"
                
                class="btn btn-primary bg-slate-400 text-black border-none tracking-widest rounded-full">Details</button>
              </div>
            </div>
          </div>
        `;
    cardContainer.appendChild(newDiv);
  });
  loadingSpinner(false);
};
//  Search function
const inputSearch = () => {
  const inputType = document.getElementById("input-type");
  const searchText = inputType.value;
  inputType.value = "";
  dataLoad(searchText);
  loadingSpinner(true);
};

// loading spinner section
const loadingSpinner = (isLoading) => {
  const spinner = document.getElementById("loading-spinner");
  if (isLoading === true) {
    spinner.classList.remove("hidden");
  } else {
    spinner.classList.add("hidden");
  }
};

// phone details data Load
const detailsDataLoad = async (id) => {
  const res = await fetch(`https://openapi.programming-hero.com/api/phone/${id}`,);
  const data = await res.json();
  const details = data.data

  phoneDetails(details);
};
// phone Details
const phoneDetails = (details) => {
 my_modal_5.showModal()
  console.log(details);
 const detailsModal = document.getElementById('details-modal')
 detailsModal.innerHTML = `
 <div class="items-center justify-center flex rounded-xl shadow-lg p-10 m-5 bg-slate-100">
 <img  src="${details.image}" alt="">
 </div>
 <div class="my-3 ">
 <h3 class="font-bold text-xl tracking-wider">${details.name}</h3>
 <p class="text-[14px] font-medium text-[#706F6F]" my-2">It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.</p>
 <h4 class="font-semibold text-[16px]">Storage : <span class="text-[16px] font-light text-[#706F6F]">${details.mainFeatures.storage}</span></h4>
 <h4 class="font-semibold text-[16px]">DisplaySize : <span class="text-[16px] font-light text-[#706F6F]">${details.mainFeatures.displaySize}</span></h4>
 <h4 class="font-semibold text-[16px]">ChipSet : <span class="text-[16px] font-light text-[#706F6F]">${details.mainFeatures.chipSet}</span></h4>
 <h4 class="font-semibold text-[16px]">Memory : <span class="text-[16px] font-light text-[#706F6F]">${details.mainFeatures.memory}</span></h4>
 <h4 class="font-semibold text-[16px]">Slug : <span class="text-[16px] font-light text-[#706F6F]">${details.slug}</span></h4>
 <h4 class="font-semibold text-[16px]">ReleaseDate : <span class="text-[16px] font-light text-[#706F6F]">${details.releaseDate}</span></h4>
 <h4 class="font-semibold text-[16px]">Brand : <span class="text-[16px] font-light text-[#706F6F]">${details.brand}</span></h4>
 <h4 class="font-medium text-[16px] text-[#706F6F]">  : AYes, with A-GPS, GLONASS, GALILEO, BDS, QZSS</h4>
 </div>
 `
 
};
dataLoad();
