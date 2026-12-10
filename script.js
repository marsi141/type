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
        spans.forEach((span,index) =>{
            span.classList.remove("correct", "incorrect", "active");
            if (index<typedChars.length){
                if(typedChars[index]===span.textContent){
                    span.classList.add("correct");
                }
                else{
                    span.classList.add("incorrect");
                }
            }
            else if(index===typedChars.length){
                span.classList.add("active");
            }
        });
    });


    restartBtn.addEventListener("click", ()=>{
        typeInput.value="";
        loadText(sampleText);
        typeInput.focus();
    });

    const time=document.getElementById("stat-time");
    let timeLeft=30;
    let timerId=null;
    let started=false;


    function startTimer(){
        started=true;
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
