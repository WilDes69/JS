var ul = document.getElementById("answers");
var nextBTN = document.getElementById("nextbtn");
var questionCard = document.getElementById("questionBox");
var opt1 = document.getElementById("opt1");
var opt2 = document.getElementById("opt2");
var opt3 = document.getElementById("opt3");
var opt4 = document.getElementById("opt4");

var app = {
    questions:[
        {
            q: "What does HTML stand for",
            options: [
                'Hypertext Makeup Language', 'Hypertext Markup Language', 'Hypertext Markdown Language', 'Hypertool Markup Language'
            ],
            answer: 2

        },
        {
            q: "How do you get an HTML id in Javascript",
            options: [
                'document.getElementbyClassName()', 'document.write()', 'document.readyState()', 'document.getElementById()'
            ],
            answer: 4

        },
        {
            q: "What is in the following NOT part of an HTML structure",
            options: [
                'H1', 'A', 'W', 'P'
            ],
            answer: 3

        }
], index : 0, score : 0,
    
    load:function(){
        if(this.index<=this.questions.length-1){
            questionCard.innerHTML = this.index+1+". "+this.questions[this.index].q;
            opt1.innerHTML = this.questions[this.index].options[0];
            opt2.innerHTML = this.questions[this.index].options[1];
            opt3.innerHTML = this.questions[this.index].options[2];
            opt4.innerHTML = this.questions[this.index].options[3];

        }
        else{
            questionCard.innerHTML="Quiz Completed";
            ul.style.display="none";
            nextBTN.style.display="none";
        }

    },
    scoreCard:function(){
        scoreCard.innerHTML = this.score+"/"+this.questions.length;
    },
    check:function(ele){
        
        var id=ele.id.split('');
        if(id[id.length-1]==this.questions[this.index].answer){
            this.score++;
            ele.className="correct";
            console.log("correct");
            this.scoreCard();
        }
        else{
            ele.className="wrong";
            
        }
        console.log(this.score);
    },
    preventClick:function(){
        for(let i = 0; i<ul.children.length; i++){
            ul.children[i].style.pointerEvents = "none";
        }
    },
    allowClick:function(){
        for(let j=0; j<ul.children.length; j++){
            ul.children[j].style.pointerEvents = "auto";
            ul.children[j].className = "";
        }
    }
    ,
    next:function(){
        this.index++;
        this.load();
        
    }
}
window.load = app.load();
function button(ele){
    app.check(ele);
    app.preventClick();
}
function next(){
    app.next();
    app.allowClick();
}


