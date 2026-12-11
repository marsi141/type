    const textDisplay=document.getElementById("type-display");
    const textContainer=document.getElementById("text-container");
    const typeInput=document.getElementById("type-input");
    const restartBtn=document.getElementById("type-restart");



    const sampleText="A quick brown fox jumps over the lazy dog";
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
    loadText(sampleText);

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
     const accuracyy=typedChars.length===0?100:Math.round((correctCount/typedChars.length)*100);
    accuracy.textContent=accuracyy+"%"
    if (typedChars.length===sampleText.length){
        endTest();
    }
    });


    restartBtn.addEventListener("click", ()=>{
        clearInterval(timerId);
        timeLeft=30;
        started=false;
        startTime=0;
      typeInput.disabled=false;
      typeInput.value="";
      time.textContent="30s";
      wpm.textContent="0";
      accuracy.textContent="100%";
      loadText(sampleText);
      typeInput.focus();
    });

    const time=document.getElementById("stat-time");
    let timeLeft=30;
    let timerId=null;
    let started=false;


    function startTimer(){
        started=true;
         startTime=Date.now();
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
    }

    const wpm=document.getElementById("stat-wpm");
    const accuracy=document.getElementById("stat-accuracy");
    let startTime=0;
    
    
   

   ;
