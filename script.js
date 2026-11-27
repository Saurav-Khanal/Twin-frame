const frontImage = document.getElementById("front-image");
const backImage = document.getElementById("back-image");
const canvas = document.getElementById("output-canvas");
const context = canvas.getContext("2d");
const downloadButton=document.getElementById("button2");
canvas.width = 800;
canvas.height = 1000;
frontImage.addEventListener("change", (e) => {
  const selectedImage = e.target.files[0];
  const temporaryUrl = URL.createObjectURL(selectedImage);
  document.getElementById("front-preview").src = temporaryUrl;
  const preview = document.getElementById("front-preview");
  preview.onload = () => {
    context.drawImage(preview, 0, 0, 800, 500);
  };
  console.log(temporaryUrl);
});

backImage.addEventListener("change", (e) => {
  const selectedImageSecond = e.target.files[0];
  const temporaryUrl = URL.createObjectURL(selectedImageSecond);
  document.getElementById("back-preview").src = temporaryUrl;
  const backPreview = document.getElementById("back-preview");
  backPreview.onload = () => {
    context.drawImage(backPreview, 0, 500, 800, 500);
  };
  console.log(selectedImageSecond);
});

downloadButton.addEventListener("click",()=>{
    const imageURL=canvas.toDataURL("image/png");
    const link=document.createElement("a");
    link.href=imageURL;
    link.download="twin-frame.png";
    link.click();
})