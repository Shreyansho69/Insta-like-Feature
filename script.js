let card = document.querySelector(".card");
let like = document.querySelector("#like");

card.addEventListener("dblclick", () => {


  like.style.opacity = "1";
  like.style.transform = "translate(-50%, -50%) scale(1) rotate(30deg)";


  setTimeout(() => {
    like.style.transform = "translate(-50%, -300%) scale(1) rotate(0deg)";
  }, 800);
  setTimeout(() => {
    like.style.opacity = "0";
  }, 1100);

  setTimeout(() => {
    like.style.transform = "translate(-50%, -50%) scale(0) rotate(-30deg)";
  }, 1500);

});
