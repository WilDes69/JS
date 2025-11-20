let start = document.getElementById("start");
let Stop = document.getElementById("stop");
let reset= document.getElementById("reset");
let hr= 0
let mn= 0
let sc= 0
let count = 0

let htmlHR = document.getElementById("hr");
let htmlMN = document.getElementById("mn");
let htmlSC = document.getElementById("sc");
let htmlMM = document.getElementById("mm");

function stopwatch(){
    if (timer) {
        count++;
        if(count==100){
           sc++;
           count = 0;
        }
        if(sc==60){
           mn++;
           sc == 0;
        }
         if(mn==60){
           hr++;
           mn == 0;
        }
        let stringhr = hr;
        let stringmn = mn;
        let stringsc = sc;
        let stringcount = count;
        if (hr<10){
            stringhr = "0"+stringhr;
        }
        if (mn<10){
            stringmn = "0"+stringmn;
        }
        if (sc<10){
            stringsc = "0"+stringsc;
        }
        if (count<10){
            stringcount = "0"+stringcount;
        }
        htmlHR.innerHTML = stringhr;
        htmlMN.innerHTML = stringmn;
        htmlSC.innerHTML = stringsc;
        htmlMM.innerHTML = count;
        setTimeout(stopwatch, 10);
    }
}

function Start(){
    timer = true
    stopwatch()
}

function STOP(){
    timer = false;

}

function RESET(){
    timer = false;
       htmlHR.innerHTML = "00";
        htmlMN.innerHTML = "00";
        htmlSC.innerHTML = "00";
        htmlMM.innerHTML = "00";
         hr= 0
         mn= 0
        sc= 0
         count = 0
}