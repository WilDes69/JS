const DatePicker = document.getElementById("Date");
const TargettedTime = document.getElementById("Targetted-time");
const Times = document.getElementById("Times");
const StartBtn = document.getElementById("StartBtn");
const Pause= document.getElementById("PauseBtn");
const reset = document.getElementById("ResetBtn");
const warning = document.getElementById("Warning");
let countdown;
let targetDateTime;
let pausing = true;

function updatedisplay(){
    const now = new Date().getTime();
    const diff = targetDateTime-now;
    const day = Math.floor(diff/ (1000 * 60 * 60 * 24));
    const hr = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const mnt = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const sec = Math.floor((diff % (1000 * 60)) / 1000);

    console.log(now);
    console.log(diff);
    Times.textContent = `${String(day).padStart(2, '0')}:${String(hr).padStart(2, '0')}:${String(mnt).padStart(2, '0')}:${String(sec).padStart(2, '0')}`;
}

function Start(){
    targetDateTime = new Date(DatePicker.value+' '+TargettedTime.value).getTime();
     const now = new Date().getTime();
    if(targetDateTime<now){
        warning.textContent = "Error";
        setTimeout(()=>{
            warning.textContent = " ";
        }, 5000);
        
        return ;
    }
    if(pausing){
        
        pausing = false;
        countdown = setInterval(updatedisplay, 1000)
    }

    else{
        pausing = true;
        clearInterval(countdown);
    }

}
function StopTime(){
    pausing = true;
    clearInterval(countdown);
}

function resetbtn(){
    clearInterval(countdown);
    Times.textContent = "00:00:00:00";
    pausing = true;
}