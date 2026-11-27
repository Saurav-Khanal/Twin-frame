const frontImage=document.getElementById("front-image");
const backImage=document.getElementById("back-image");

frontImage.addEventListener("change",(e)=>{
const selectedImage=e.target.files[0];
console.log(selectedImage);
})

backImage.addEventListener("change",(e)=>{
    const selectedImageSecond=e.target.files[0];
    console.log(selectedImageSecond);
})