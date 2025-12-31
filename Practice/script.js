let btn = document.querySelector("button");

let isOn = false;

btn.addEventListener("click",function(){
  if(!isOn){
    btn.classList.remove("off")
    btn.classList.add("on");
    btn.textContent = "ON";
    isOn = true;
  }else{
    btn.classList.remove("on");
    btn.classList.add("off");
    btn.textContent = "OFF"
    isOn = false;

  }
})