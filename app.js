const name = document.getElementById("inputName");
const pass = document.getElementById("inputPass");
const login = document.getElementById("login");
function year(){
  const year = new Date().getFullYear();
  document.getElementById("year").innerText= year;
}
document.getElementById("login").addEventListener("click", () => { 
  if(name.value.toLowerCase() == "test" && pass.value == "0123456"){
    document.getElementById("navHeader").classList.remove("hidden");
    document.getElementById("Vocabularies_section").classList.remove("hidden");
    Swal.fire({
      title: "Good job!",
      text: "Login successfully!",
      icon: "success",
    });
    name.value = "";
    pass.value = "";
    name.setAttribute("disabled", true);
    pass.setAttribute("disabled", true);
    login.setAttribute("disabled", true);
    
  }else{
    Swal.fire({
      title: "Wrong name or password!",
      text: "Please enter the valid infomation",
      icon: "error",
    });
  }
});

document.getElementById("logout").addEventListener("click", () => {
      document.getElementById("navHeader").classList.add("hidden");
      document.getElementById("Vocabularies_section").classList.add("hidden");
       name.disabled = false;
       pass.disabled = false;
       login.disabled = false;       
});

function removeStyle() {
  const tempbtns = document.getElementsByClassName("active");
  for (const tempbtn of tempbtns) {
    tempbtn.classList.remove("active");
  }
}


const loadData = () => {
  fetch("https://openapi.programming-hero.com/api/levels/all")
    .then((res) => res.json())
    .then((data) => showData(data.data));
};
function dynamicBtn(data) {
  const dynamicBtn = document.getElementById(data);
}

const showData = (lessons) => {
  const loadTitleContainer = document.getElementById("loadTitleContainer");

  lessons.forEach((lesson) => {
    const div = document.createElement("div");
    div.innerHTML = `
      <button id="btn-${lesson.level_no}" class="btn btn-outline btn-primary dynamicBtn" onclick="btnLoadData('${lesson.level_no}')">Lesson-${lesson.level_no}</button>
    `;
    loadTitleContainer.append(div);
  });
};

function pronounceWordLoad(id) {
  const url = `https://openapi.programming-hero.com/api/word/${id}`;
  fetch(`${url}`)
    .then((res) => res.json())
    .then((data) => pronounceWord(data.data.word));
}

function pronounceWord(word) {
    const utterance = new SpeechSynthesisUtterance(word);
    utterance.lang = "en-EN"; // English
    window.speechSynthesis.speak(utterance);
  }

const btnLoadData = (btncatLevel) => {
  const url = `https://openapi.programming-hero.com/api/level/${btncatLevel}`;
  fetch(`${url}`)
    .then((res) => res.json())
    .then((data) => {
      removeStyle();
      const tmbtn = document.getElementById(`btn-${btncatLevel}`);
      tmbtn.classList.add("active");
      loadCards(data.data);
    });
};

const loadCardDetails = (id) => {
  const url = `https://openapi.programming-hero.com/api/word/${id}`;
  
  fetch(`${url}`)
    .then((res) => res.json())
    .then((data) => {
      showCardDetails(data.data);
    });
}

const showCardDetails = (cardData) => {
  document.getElementById("show_card_data").showModal();
  document.getElementById("synonyms").innerHTML= "";


  document.getElementById("modal_data_show").innerHTML = `
    <h3 class="text-3xl font-bold">${cardData.word}(${cardData.meaning})</h3>
    <p class="py-4 font-bold">Meaning</p>
    <p class="py-4">${cardData.meaning}</p>
    <p class="py-4 font-bold">Example</p>
    <p class="py-4">${cardData.sentence}</p>
  `;  
    
    if( cardData.synonyms.length <= 0 ){
      const div = document.createElement("div");     
      div.innerHTML = `
      <p class="text-3xl font-bold">No Synonyms</p>
      `;
      document.getElementById("synonyms").append(div);
      return
    }else{
      cardData.synonyms.forEach(synonym => {
      const div = document.createElement("div");     
      div.innerHTML =  `
      <button class="btn font-bold text-xl">${synonym}</button>
      `
      document.getElementById("synonyms").append(div);
      return;
    })
  }  
  
};

const loadCards = (cards) => {
  const cardsContainer = document.getElementById("cardsContainer");
  cardsContainer.innerHTML = "";

  if (cards.length == 0) {
    const div = document.createElement("div");
    cardsContainer.classList.remove("grid-cols-3");
    div.innerHTML = `
      <div class="flex justify-center items-center flex-col w-full">
        <img src="./assets/alert-error.png" alt="">
        <p class="">এই Lesson এ এখনো কোন Vocabulary যুক্ত করা হয়নি।</p>
        <p>নেক্সট Lesson এ যান</p>
      </div>
    
      `;

    cardsContainer.append(div);
    return;
  }
// .slice(0, 6)

  cards.forEach((card) => {
    cardsContainer.classList.add("grid-cols-3");
    cardsContainer.classList.remove("grid-cols-1");
    const div = document.createElement("div");
    div.innerHTML = `<div class="card text-center">
      <div class="card-body space-y-4">
        <h2 class="text-3xl font-bold">${card.word}</h2>
        <p class="text-xl font-bold">Meaning And Pronunciation</p>
        <p class="text-xl">${!!card.meaning ? card.meaning : "No Word Found"}/${
      !!card.pronunciation ? card.pronunciation : "No Word found"
    }</p>
        <div class="card-actions justify-between">
        <button class="text-xl btn" onclick="loadCardDetails(${
          card.id
        })"><i class="fa-solid fa-circle-exclamation"></i></button>
        <button class="text-xl btn" onclick="pronounceWordLoad(${
          card.id
        })"><i class="fa-solid fa-volume-high"></i></button>
        </div>
      </div>
    </div>
    `;

    cardsContainer.append(div);
  });
};
year();
loadData();
