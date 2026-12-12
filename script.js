    const textDisplay=document.getElementById("type-display");
    const textContainer=document.getElementById("text-container");
    const typeInput=document.getElementById("type-input");
    const restartBtn=document.getElementById("type-restart");



    
    const wordList = ["the","be","to","of","and","a","in","that","have","it",
                  "for","not","on","with","he","as","you","do","at","this",
                  "but","his","by","from","they","we","say","her","she","or",
                  "an","will","my","one","all","would","there","their","what","so",
                  "up","out","if","about","who","get","which","go","me","when",
                  "make","can","like","time","no","just","him","know","take","people",
                  "into","year","your","good","some","could","them","see","other","than",
                  "keyboard","practice","challenge","accuracy","sentence","computer","language","adventure",
                  "beautiful","different","important","remember","question","together","something","tomorrow",
                  "knowledge","telephone","wonderful","yesterday","development","experience","environment","community",
                  "technology","programming","javascript","restaurant","imagination","communication","opportunity","understanding"];

                  let mode="time";
                  let duration=30;
                  let wordCount=25;

                  function generateText(){
                    const count=mode==="time"? 200: wordCount;
                    const words=[];
                    for (let i=0;i<count;i++){
                        const randomIndex=Math.floor(Math.random()* wordList.length);
                        words.push(wordList[randomIndex]);
                    }
                        return words.join(" ");
                  }
                  let currentText=generateText();
    function loadText(text){

        textContainer.innerHTML="";
        text.split("").forEach((char, index) =>{
            const span=document.createElement("span");
            span.textContent=char;

            if (index===0){
                span.classList.add("active");
            }
            textContainer.appendChild(span);
    });
    }
    loadText(currentText);

    textDisplay.addEventListener("click", (e) =>{

        if (e.target !== restartBtn){
            typeInput.focus();
        }
    });


    typeInput.addEventListener("input", ()=>{
            if (!started){
    startTimer();
}
        const spans = textContainer.querySelectorAll("span");
        const typedChars= typeInput.value.split("");
        if (typedChars.length>prevLength){
            totalTyped++;
            if(typedChars[typedChars.length-1]!==currentText[typedChars.length-1]){
                totalErrors++;
            }
        }
        prevLength=typedChars.length;
        let correctCount=0;
        spans.forEach((span,index) =>{
            span.classList.remove("correct", "incorrect", "active");
            if (index<typedChars.length){
                if(typedChars[index]===span.textContent){
                    span.classList.add("correct");
                    correctCount++;
                }
                else{
                    span.classList.add("incorrect");
                }
            }
            else if(index===typedChars.length){
                span.classList.add("active");
            }
        });
         const minutes= Math.max((Date.now()-startTime)/60000,1/60);
    const wpmm=Math.round((correctCount/5)/minutes);
    wpm.textContent=wpmm;
     const accuracyy=totalTyped===0?100: Math.round(((totalTyped-totalErrors)/totalTyped)*100);
    accuracy.textContent=accuracyy+"%"
    if (typedChars.length===currentText.length){
        endTest();
    }
    });


    function resetTest(){
        clearInterval(timerId);
        timeLeft=duration;
        started=false;
        startTime=0;
      typeInput.disabled=false;
      typeInput.value="";
      time.textContent= mode==="time"? duration+"s":"-";
      wpm.textContent="0";
      accuracy.textContent="100%";
      currentText=generateText();
      loadText(currentText);
      totalTyped=0;
      totalErrors=0;
      prevLength=0;
      
      result.style.display="none";
      document.getElementById("all").style.display="block";
      typeInput.focus();
      updateActive();
      
    }
    restartBtn.addEventListener("click",resetTest);

    const time=document.getElementById("stat-time");
    let timeLeft=30;
    let timerId=null;
    let started=false;


    function startTimer(){
        started=true;
         startTime=Date.now();
         if(mode!=="time") return;
        timerId=setInterval(()=>{
            timeLeft--;
            time.textContent=timeLeft + "s";

            if (timeLeft<=0){
                endTest();
            }
        }, 1000);
    }

    function endTest(){
        clearInterval(timerId);
        typeInput.disabled=true;
        resWpm.textContent=wpm.textContent;
        resAccuracy.textContent=accuracy.textContent;
        resultTimeoutId=setTimeout(()=>{

            
        document.getElementById("all").style.display="none";
        document.getElementById("result").style.display="block";
        },150);

    }

    const wpm=document.getElementById("stat-wpm");
    const accuracy=document.getElementById("stat-accuracy");
    let startTime=0;
    let totalTyped=0;
    let totalErrors=0;
    let prevLength=0;

    
    
   

   const topBtns=[
    document.getElementById("top-1"),
    document.getElementById("top-2"),
    document.getElementById("top-3")
   ];

   const timeOptions=[15,30,60];
   const wordOptions=[10,25,50];

   function showOptions(){
    topBtns.forEach((btn,i)=>{
        btn.textContent=mode==="time"?timeOptions[i]+"s": wordOptions[i];
    });
   }


document.getElementById("top-time").addEventListener("click",()=>{
    mode="time";
    duration=30;
    showOptions();
    resetTest();
});
document.getElementById("top-words").addEventListener("click",()=>{
    mode="words";
    wordCount=25;
    showOptions();
    resetTest();
});

topBtns.forEach((btn,i)=>{
    btn.addEventListener("click",()=>{
        if (mode==="time"){
            duration=timeOptions[i];
        }
        else{
            wordCount=wordOptions[i];
        }
        resetTest();
    });
});

const timeBtn=document.getElementById("top-time");
const wordsBtn=document.getElementById("top-words");

function updateActive(){
    timeBtn.classList.toggle("active",mode==="time");
    wordsBtn.classList.toggle("active",mode==="words");
    const selected=mode==="time" ? timeOptions.indexOf(duration): wordOptions.indexOf(wordCount);
    topBtns.forEach((btn,i)=>{
        btn.classList.toggle("active", i===selected);
    });
}

updateActive();

const themeBtn=document.getElementById("top-mode");
themeBtn.addEventListener("click",()=>{
    document.body.classList.toggle("dark");
    const isDark=document.body.classList.contains("dark");
    themeBtn.textContent= isDark? "Light":"Dark";
    localStorage.setItem("theme", isDark? "dark":"light");
    typeInput.focus();
});

if (localStorage.getItem("theme")==="dark"){
    document.body.classList.add("dark");
    themeBtn.textContent="Light";
}

const result=document.getElementById("result");
const resWpm=document.getElementById("res-wpm");
const resAccuracy=document.getElementById("res-accuracy");
const resAgain=document.getElementById("res-again");

resAgain.addEventListener("click", resetTest);
   
    
