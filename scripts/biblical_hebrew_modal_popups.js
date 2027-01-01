"use strict";

//-- glitter explosion user reward -----------------------------
//--------------------------------------------------------------

//To make the explosion start higher up on the screen, 
//decrease the default y coordinate in your explodeGlitter function parameters—for example, 
//changing window.innerHeight / 2 (50% down) to window.innerHeight * 0.3 (30% down).

function explodeGlitter(x = window.innerWidth / 2, y = window.innerHeight * .3) {
  const colors = ['#ffd700', '#ffffff', '#ff7eb9', '#7afcff', '#feff9c'];
  const particleCount = 100; // Slightly fuller burst

  for (let i = 0; i < particleCount; i++) {
    const speck = document.createElement('div');
    speck.className = 'glitter-speck';
    speck.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
    speck.style.boxShadow = `0 0 8px ${speck.style.backgroundColor}`;
    speck.style.left = x + 'px';
    speck.style.top = y + 'px';
    document.body.appendChild(speck);

    // Wider spread and gentle downward drift
    const angle = Math.random() * Math.PI * 2;
    const distance = 80 + Math.random() * 320;
    const moveX = Math.cos(angle) * distance;
    const moveY = Math.sin(angle) * distance + 180;

    const animation = speck.animate([
      { transform: 'translate(0, 0) scale(1)', opacity: 1 },
      // Stays bright and full-sized for 70% of the animation
      { transform: `translate(${moveX * 0.8}px, ${moveY * 0.75}px) scale(0.9)`, opacity: 1, offset: 0.8 },
      // Fades out only in the final 30%
      { transform: `translate(${moveX}px, ${moveY}px) scale(0.2)`, opacity: 0 }
    ], {
      // Lasts 5.2 to 6.2 seconds instead of ~1 second
      duration: 5200 + Math.random() * 1000,
      easing: 'cubic-bezier(0.16, 1, 0.3, 1)'
    });

    animation.onfinish = () => speck.remove();
  }
}

//-- create the modal popup used as reward for finishing an exercise
//------------------------------------------------------------------

function crRewardModalDiv(thisid){
   const modal = document.createElement("div");
   modal.classList.add("reward-modal-background");
   modal.setAttribute("id", thisid);
   
  // document.getElementsByTagName("main")[0].appendChild(modal);
   document.getElementsByTagName("body")[0].appendChild(modal);

}
function crModalContentDiv(thisid){

   const modalContent = document.createElement("div");
   modalContent.classList.add("reward-modal-box");
   
   const closeBtn = document.createElement("span");
   closeBtn.classList.add("btn-close");
   closeBtn.addEventListener("click",function(){closeRewardModal();});
   modalContent.appendChild(closeBtn);
   
   const modal = document.getElementById(thisid);
   modal.appendChild(modalContent);
   
}   

function closeRewardModal(){
	//test("hi");
	const modal = document.getElementById("rewardModal");
	//modal.style.display="none";
	if (!( modal == null)) {modal.parentNode.removeChild(modal);}
}

function getRewardImage(){
   var randomIndex2 = Math.floor(Math.random() * 5);
   switch (randomIndex2){
	   case 0:
          var rewardImage = "images/How-To-Draw-A-Sunflower.jpg";
		  break;
	   case 1:	  
          var rewardImage = "images/How-To-Draw-A-Daffodil.jpg";
		  break;
	   case 2:	  
          var rewardImage = "images/Lavender-Drawing.jpg";
		  break;
	   case 3:	  
          var rewardImage = "images/Carnation-Drawing.jpg";
		  break;
	   case 4:	  
          var rewardImage = "images/Geranium-Drawing.jpg";
		  break;
   }
   return rewardImage;
}	

function getCongratulationsText(){
   
   var randomIndex1 = Math.floor(Math.random() * 5);
   switch (randomIndex1){
	   case 0:
	      var thisText = "Well done!";
		  break;
	   case 1:	  
	      var thisText = "Good job!";
		  break;
	   case 2:	  
	      var thisText = "Excellent!";
		  break;
	   case 3:	  
	      var thisText = "You're a star!";
		  break;
	   case 4:	  
	      var thisText = "Keep it up!";
		  break;
   }
   return thisText;
}	

//-- this used for exercises in lessons where user selects the Hebrew
//   word(s) corresponding to the selected word(s) in the English translation
function rewardModalExerciseTable(nWrong){
//test("hello from rewardModalExerciseTable, nWrong=" );		
    var rewardModalID = "rewardModal";	
    crRewardModalDiv(rewardModalID);
    crModalContentDiv(rewardModalID);

    var thisSpec = document.getElementById(rewardModalID);
    const modalContent = thisSpec.firstElementChild;

    const modalSpan = document.createElement("span");
    modalSpan.classList.add("reward-modal-content");
   //modalSpan.classList.add("blink");	
      
    const thisImage = document.createElement("img");
    thisImage.src = getRewardImage();
    thisImage.classList.add("flower-img");
	   
    var congratulationsText = getCongratulationsText(); 
		
    if (nWrong == 0){
	   var thisText = congratulationsText + " Perfect!";	
       modalContent.appendChild(thisImage);
    } else if (nWrong < 3){
	   var thisText = congratulationsText + "   Almost perfect!";	
       modalContent.appendChild(thisImage);
    } else if (nWrong < 6){
       var thisText = "You made a few mistakes - maybe you should repeat this exercise.";
       modalContent.appendChild(thisImage);
    } else {
       var thisText = "You're not really on top of this! You should repeat the exercise.";
    }		   
	
    const modalText = document.createTextNode(thisText); 
    modalSpan.appendChild(modalText);
    modalContent.appendChild(modalSpan);
		
   
    thisSpec.style.display = "block";
   
    if (nWrong <3) {const myTimeout = setTimeout(closeRewardModal,4000);}
	
  
}



//-- this used for alefbet exercises and drag/drop exercises in lessons	

function rewardModal(rewardText="Congratulations!"){
   var rewardModalID = "rewardModal";	
   crRewardModalDiv(rewardModalID);
   crModalContentDiv(rewardModalID);

   var thisSpec = document.getElementById(rewardModalID);
   const modalContent = thisSpec.firstElementChild;

   const modalSpan = document.createElement("span");
   modalSpan.classList.add("reward-modal-content");
   modalSpan.classList.add("blink");
   //modalSpan.font = "Courier";
   //const modalText = document.createTextNode(rewardText); 
   const modalText = document.createTextNode(getCongratulationsText()); 
   modalSpan.appendChild(modalText);
   modalContent.appendChild(modalSpan);
   
   const thisImage = document.createElement("img");
   thisImage.src = getRewardImage();
   thisImage.classList.add("flower-img");
   modalContent.appendChild(thisImage);
 
   //modal.appendChild(modalContent);
   //thisSpec.appendChild(modalContent);
   
   thisSpec.style.display = "block";
   
  //  const myTimeout = setTimeout(closeRewardModal,5000);
    const myTimeout = setTimeout(closeRewardModal,4000);
}

//-- create the modal popup used when checking answer in syllables exercise - not correct? seems OK June 2025
//---------------------------------------------------------------------------------------
function closeSyllablesModal(){
	//test("hi");
	const modal = document.getElementById("syllablesModal");
	//modal.style.display="none";
	if  (!( modal == null)) {modal.parentNode.removeChild(modal);}
}	
function syllablesModal(correctAnswer){

   const modal = document.createElement("div");
   modal.classList.add("syllables-modal-background");
   modal.setAttribute("id", "syllablesModal");

   const modalContent = document.createElement("div");
   modalContent.classList.add("syllables-modal-box");

   //const closeBtn = document.createElement("span");
   const closeBtn = document.createElement("span");
   closeBtn.classList.add("btn-close");
   closeBtn.addEventListener("click",function(){closeSyllablesModal();});
   modalContent.appendChild(closeBtn);

   const span1 = document.createElement("span");
   var message = "Not quite. Keep trying!";
   message = "\u2639"  + " " + message;
   const text1 = document.createTextNode(message); 
   span1.appendChild(text1);
   modalContent.appendChild(span1);


   const para1 = document.createElement("p");
   
   const span2 = document.createElement("span");
   const text2 = document.createTextNode("Show correct answer"); 
   span2.appendChild(text2);
   span2.classList.add("clickable");
   span2.classList.add("underline");
   span2.addEventListener("click",function()
        {this.nextElementSibling.classList.remove("hidden");
		 });
   para1.appendChild(span2);

   const span3 = document.createElement("span");
   const text3 = document.createTextNode(" " + correctAnswer); 
   span3.appendChild(text3);
   span3.classList.add("hebrew35");
   span3.classList.add("hidden");
   para1.appendChild(span3);
   
   modalContent.appendChild(para1);

   modal.appendChild(modalContent);
 //  document.getElementsByTagName("main")[0].appendChild(modal);
   document.getElementsByTagName("body")[0].appendChild(modal);
   
   var thisSpec = document.getElementById("syllablesModal");
   thisSpec.style.display = "block";
   
   //const myTimeout = setTimeout(closeRewardModal,5000);
}


//-- create the modal popup to communicate why consonant-vowel exercise not created
//---------------------------------------------------------------------------------------
function closeConsonantVowelModal(){
	//test("hi");
	const modal = document.getElementById("consonantVowelModal");
	//modal.style.display="none";
	if (!( modal==null)) {modal.parentNode.removeChild(modal);}
}	
function consonantVowelModal(message){

   const modal = document.createElement("div");
   modal.classList.add("syllables-modal-background");
   modal.setAttribute("id", "consonantVowelModal");

   const modalContent = document.createElement("div");
   modalContent.classList.add("syllables-modal-box");

   //const closeBtn = document.createElement("span");
   const closeBtn = document.createElement("span");
   closeBtn.classList.add("btn-close");
   closeBtn.addEventListener("click",function(){closeConsonantVowelModal();});
   modalContent.appendChild(closeBtn);


   const para1 = document.createElement("p");
  
   const span1 = document.createElement("span");
   const text1 = document.createTextNode(message); 
   span1.appendChild(text1);
   para1.appendChild(span1);

   
   modalContent.appendChild(para1);

   modal.appendChild(modalContent);
 //   document.getElementsByTagName("main")[0].appendChild(modal);
    document.getElementsByTagName("body")[0].appendChild(modal);
   
   var thisSpec = document.getElementById("consonantVowelModal");
   thisSpec.style.display = "block";
   
   //const myTimeout = setTimeout(closeRewardModal,5000);
}
