const frontImage=document.getElementById("front-image");
const backImage=document.getElementById("back-image");

frontImage.addEventListener("change",(e)=>{
const selectedImage=e.target.files[0];
const temporaryUrl=URL.createObjectURL(selectedImage);
document.getElementById("front-preview").src=temporaryUrl;
console.log(temporaryUrl);
})

backImage.addEventListener("change",(e)=>{
    const selectedImageSecond=e.target.files[0];
    const temporaryUrl=URL.createObjectURL(selectedImageSecond)
    document.getElementById("back-preview").src=temporaryUrl;
    console.log(selectedImageSecond);
})