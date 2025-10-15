const btnShare = document.querySelector(".btn-share")
const btnShareAfter = document.querySelector(".btn-shareAfter")
const ShareAfter = document.querySelector(".share-after")
const Profile = document.querySelector(".container-profile")

btnShare.addEventListener('click', ()=>{
 ShareAfter.classList.toggle("active");
 Profile.classList.toggle("hidden");
 
})

btnShareAfter.addEventListener("click", ()=>{
    ShareAfter.classList.remove("active");
    Profile.classList.remove("hidden");

})