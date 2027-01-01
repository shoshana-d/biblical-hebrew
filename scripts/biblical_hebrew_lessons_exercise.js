		 // these functions defined in biblical_hebrew_utility_funcs_soundclick_hideshow.js:
		 //   soundclickEventListener() 
	     //   crExtendedAudio(element)  
         //   crExtendedAudioElementsSpan(audioFileName)
         //   convertHebrewWordToArray(hebrewWord) 
         //   crSelectedArray(highlightsSpecs,thisHebrewConsonants.length) 
		 
		 //   rewardModalExerciseTable defined in biblical_hebrew_modal_popups.js
		 
		 // many constants defined in biblical_hebrew_global_consts.js
		 // for example, mspace, bet, dash
		 // also globalWordMarkerClass


// 1. Use textContent to drop HTML tags and normalize text entities.
// 2. Globally replace explicit non-breaking spaces (\u00A0) with standard spaces.
//var thisTranslation = translations[shuffleOrder[r]].textContent
//  .replace(/\u00A0/g, ' ') 
//  .trim()
//  .split(/\s+/);	

"use strict";

document.addEventListener('DOMContentLoaded', function() {
   var i;
   
   // create the text before each exercise table
   var onloadLessonsExerciseClass = document.getElementsByClassName("onload-lessons-exercise-text-before");
   for (i = 0; i < onloadLessonsExerciseClass.length; i++) {
      var thisSpec = onloadLessonsExerciseClass[i];
      createLessonsExerciseTextBefore(thisSpec);
   }	
   
   // create the exercise tables in JS on load (includes event listeners) 
   var onloadLessonsExerciseClass = document.getElementsByClassName("onload-lessons-exercise");
   for (i = 0; i < onloadLessonsExerciseClass.length; i++) {
      var thisSpec = onloadLessonsExerciseClass[i];
      createLessonsExercise(thisSpec);
   }	
 

   // create the exercise tables in JS on load (includes event listeners)
   // this is the exercise just in English, practising finding nouns or verbs   
   var onloadLessonsExerciseClass = document.getElementsByClassName("onload-lessons-English-exercise");
   for (i = 0; i < onloadLessonsExerciseClass.length; i++) {
      var thisSpec = onloadLessonsExerciseClass[i];
      createLessonsEnglishExercise(thisSpec);
   }	
 
})	


// -when user clicks on correct answer word it is outlined
// and if there is a translation it is displayed beneath
// - checks to see whether user has clicked on all the correct answer words
// also (1/1/2027) checks whether all answers in this table row completed


function lessonsExerciseAnswerEventListener(ev, tableid){
	const thisElement = ev.target;
	const thisCell = thisElement.parentElement.parentElement.parentElement;
	const thisRow = thisCell.parentElement;
	const thisTable = document.getElementById(tableid);
	
	// show translation if there is one
	if (thisElement.nextSibling != null){ 
       thisElement.nextSibling.classList.remove("hidden");
    }
	
	//thisElement.classList.add("lesson-exercise-answer-text-border");
	thisElement.classList.add(globalWordMarkerClass);

    thisElement.classList.remove("js-notchecked");
	
	// check whether all correct answers in this row have been identified
	var rownUnchecked = thisCell.getElementsByClassName("js-notchecked").length;
	if (rownUnchecked == 0) {
		thisRow.classList.add("lesson-exercise-row-completed");
	}	
	
	// check whether all correct answers in table have been identified
	var nUnchecked = thisTable.getElementsByClassName("js-notchecked").length;
//console.log("hello from lessonsExerciseAnswerEventListener, nUnchecked=", nUnchecked);
   if (nUnchecked == 0) {
	   var nWrong = thisTable.getElementsByClassName("lesson-exercise-wrong-answer").length;
       rewardModalExerciseTable(nWrong); 
//console.log("hello from lessons_exercise, nWrong=",nWrong);
	   if (nWrong < 3){
//console.log("hello from lessons_exercise, nWrong<3");
		   explodeGlitter();
	   }
	  // explodeGlitter();
    }	  
}	

function lessonsEnglishExerciseAnswerEventListener(ev, tableid, alreadyDoneList, nTestItems){
//console.log("Hello from lessonsEnglishExerciseAnswerEventListener, alreadyDoneList=",alreadyDoneList);
	var thisElement = ev.target;
	
	//thisElement.classList.add("lesson-exercise-answer-text-border");
	thisElement.classList.add(globalWordMarkerClass);

    thisElement.classList.remove("js-notchecked");
	
	// check whether all correct answers have been identified
	var thisTable = document.getElementById(tableid);
	var nUnchecked = thisTable.getElementsByClassName("js-notchecked").length;
    if (nUnchecked == 0) {
	   var tick = thisTable.getElementsByClassName("tick");
	   tick[0].classList.remove("hidden");
	   
       thisTable.parentElement.getElementsByClassName("js-already-done")[0].innerHTML  = alreadyDoneList;
	   var nAlreadyDone = alreadyDoneList.trim().split(/\s+/).length;
	   var alreadyDoneMSG = "You have completed " + nAlreadyDone + " out of " + nTestItems + " exercises.";
       thisTable.parentElement.parentElement.getElementsByClassName("js-already-done-msg")[0].innerHTML  = alreadyDoneMSG;

	   var nWrong = thisTable.getElementsByClassName("lesson-exercise-wrong-answer").length;
       if (nWrong == 0) {
		   rewardModalExerciseTable(nWrong); 
	       explodeGlitter();
	   }
	   
    }	  
}

	

// -when user clicks on wrong answer class lesson-exercise-wrong-answer is added to the word
function lessonsExerciseWrongAnswerEventListener(ev, tableid){
	var thisElement = ev.target;
	if (!(thisElement.classList.contains("lesson-exercise-wrong-answer"))){
		thisElement.classList.add("lesson-exercise-wrong-answer");
	}	
}	

function lessonsExerciseShowTranslationEventListener(ev){
	var i;
	var thisElement = ev.target;
	var translations = thisElement.parentElement.parentElement.getElementsByClassName("js-should-know");

    for (i = 0; i < translations.length; i++) {
	   if (thisElement.classList.contains("button-plus")){
		  translations[i].classList.remove("hidden");
	   } else {
		  translations[i].classList.add("hidden");
       }		   
    }
    thisElement.classList.toggle("button-plus");
    thisElement.classList.toggle("button-minus");
}	

// add the instructions text that goes before each exercise	
function createLessonsExerciseTextBefore(thisDiv){
  var showHideInstructionsPara = document.createElement('p');
  
  showHideInstructionsPara.addEventListener('click',function(){ShowHideNextSibling(event)});
  var span = document.createElement('span');
  span.classList.add("button-plus");
  showHideInstructionsPara.appendChild(span);
  showHideInstructionsPara.appendChild(document.createTextNode(' Instructions'));
 // span.addEventListener('click', ShowHideParentNextSiblingEventListener)
//  thisDiv.parentNode.insertBefore(showHideInstructionsPara, thisDiv);
  thisDiv.appendChild(showHideInstructionsPara);

  var instructionsDiv = document.createElement("div");
  instructionsDiv.classList.add("hidden");
  
  var unorderedList = document.createElement('ul');
  var listItem = document.createElement('li');
  
  listItem.appendChild(document.createTextNode("For each "));
  
  var span = document.createElement('span');
 // span.classList.add("lesson-exercise-question-text-border");
  span.classList.add(globalWordMarkerClass);
  span.appendChild(document.createTextNode("word"));
  listItem.appendChild(span);
  
  listItem.appendChild( document.createTextNode(" in the translation,click on the corresponding word in the Hebrew. "));
  
  unorderedList.appendChild(listItem);
  instructionsDiv.appendChild(unorderedList);
 
  instructionsDiv.appendChild(document.createElement('p'));

  var unorderedList = document.createElement('ul');
  var listItem = document.createElement('li');
 
  listItem.appendChild(document.createTextNode("Click on "));
  
  var span = document.createElement('span');
  span.classList.add("start-audio");
  listItem.appendChild(span);
  
  listItem.appendChild(document.createTextNode("to hear the audio. "));
  listItem.appendChild(document.createTextNode(" You should listen  until you can identify the Hebrew word corresponding to "));
  
  var span = document.createElement('span');
 // span.classList.add("lesson-exercise-question-text-border");
  span.classList.add(globalWordMarkerClass);
  span.appendChild(document.createTextNode("word"));
  listItem.appendChild(span);

  listItem.appendChild(document.createTextNode(". Listen to the audio while looking at text."));
  listItem.appendChild(document.createTextNode(" Ideally, you should be able to speak along with the audio. "));
 
  unorderedList.appendChild(listItem);
  instructionsDiv.appendChild(unorderedList);

  var para = document.createElement('p');
  para.appendChild(document.createTextNode('There is a "reward" for identifying all the '));
  var span = document.createElement('span');
 // span.classList.add("lesson-exercise-question-text-border");
  span.classList.add(globalWordMarkerClass);
  span.appendChild(document.createTextNode("words."));
  para.appendChild(span);
  instructionsDiv.appendChild(para);
  
  thisDiv.appendChild(instructionsDiv);
	
}

function reCreateLessonsExercise(thisTableId){
	// thisTableId is the id of the exercise table
	
   // remove the exercise table if it exists
   var thisDiv = document.getElementById(thisTableId);	 
   if ( thisDiv != null) {
	   // remove div
	   thisDiv.parentNode.removeChild(thisDiv);
    }

   // now create the list again
   var instructionsDivId = "cr-" + thisTableId;
   var instructionsDiv =  document.getElementById(instructionsDivId);
   createLessonsExercise(instructionsDiv);

}	

function createLessonsExercise(thisDiv){
	// thisDiv is div with the instructions for creating the exercise table
	// if there are separate words in the Hebrew that should be treated as a single entity, insert | between the
	//    words, no spaces
	var r;
	var i;
	var j;
	
	const hebrewClass = "hebrew30";
	
	thisDiv.classList.add("lesson-exercise-background");
	
    var thisTable = document.createElement("table");
    thisTable.setAttribute("id", thisDiv.id.replace("cr-",""));
    thisTable.classList.add("lesson-exercise-table");
	var translations = thisDiv.getElementsByClassName("js-lessons-exercise-translation");
	var references = thisDiv.getElementsByClassName("js-lessons-exercise-reference");
	var hebrewAudio = thisDiv.getElementsByClassName("js-lessons-exercise-hebrew-audio"); // includes directory
	var hebrewText = thisDiv.getElementsByClassName("js-lessons-exercise-hebrew-text");
	var answerWords = thisDiv.getElementsByClassName("js-lessons-exercise-answer-words");
	var shouldKnowWords = thisDiv.getElementsByClassName("js-lessons-exercise-should-know-words");
	
	//var audioDir = thisDiv.getElementsByClassName("js-lessons-exercise-audio-dir")[0].innerHTML.trim();
	var nselectionDiv = thisDiv.getElementsByClassName("js-lessons-exercise-nselection");
	if (nselectionDiv.length > 0) {
		var nItems = nselectionDiv[0].innerHTML.trim();
		if (nItems > translations.length) {var nItems = translations.length;}
	} else 	{ 
		var nItems = translations.length;
	}

    var shuffleOrder = shuffleArray(createIntegerArray(0, translations.length-1));

	
    for (r = 0; r < nItems; r++) {
	
	   var thisRow = document.createElement("tr");
	   
	   var thisTranslation = translations[shuffleOrder[r]];
	   var thisReference = references[shuffleOrder[r]];
	   var thisHebrewAudio = hebrewAudio[shuffleOrder[r]];
	   var thisHebrewText = hebrewText[shuffleOrder[r]];
	   var thisAnswerWords = answerWords[shuffleOrder[r]];
	   var thisShouldKnowWords = shouldKnowWords[shuffleOrder[r]];
		
	  // column 1
      //---------	  
	   var col1 = document.createElement("td");
	   
 	   var sections = thisTranslation.innerHTML.trim().split(globalDivider1);
	   var para = document.createElement('p');
	   para.classList.add("no-margin");
	   for (i = 0; i < sections.length; i++) {
          var text0 = document.createTextNode(sections[i]);
	      var span0 = document.createElement("span");
		    // put a border round every second block
			// these are the questions
		  if (i % 2 == 1) {
			//  span0.classList.add("lesson-exercise-question-text-border");
			  span0.classList.add(globalWordMarkerClass);
		  }
	      span0.appendChild(text0);
	      para.appendChild(span0);
       }
	   col1.appendChild(para);
	   
	  // var para = document.createElement('p');
      // para.classList.add("biblical-reference");
	  // para.innerHTML = thisReference.innerHTML;
	  // col1.appendChild(para);
	   var span = document.createElement('span');
       span.classList.add("biblical-reference");
	   span.innerHTML = thisReference.innerHTML;
	   col1.appendChild(span);
	   
	   thisRow.appendChild(col1);

	   
	  // column 2
      //---------	  
	   
	   var col2 = document.createElement("td");
  
	 //   var thisAudio = document.createElement('audio');
     //   thisAudio.controls = 'controls';
     //   thisAudio.src = setMp3Name(addAudioDirToSoundName(thisHebrewAudio.innerHTML.trim(),audioDir));
     //   thisAudio.type = 'audio/mpeg';
	 //   col2.appendChild(thisAudio);
	   
	 //   var br = document.createElement("br");
	 //   col2.appendChild(br);
		
	   
	   var answerDiv = document.createElement("div");
	   answerDiv.classList.add("flex-container-rtl");
	   answerDiv.classList.add("lesson-exercise-heb-flex-container");
	   
	   //var thisAnswerList = thisAnswer.children;
	   var hebrewWords = thisHebrewText.innerHTML.trim().split(/\s+/); //split by one or more spaces

	   var anyShouldKnowWords = false;
	   var shouldKnowWordsList = [];
 	   for (i = 0; i < hebrewWords.length; i++) {shouldKnowWordsList[i]="";}
	   if (thisShouldKnowWords.innerHTML.trim().length > 0) {
		   anyShouldKnowWords = true;
		   var tempList = thisShouldKnowWords.innerHTML.trim().split(globalDivider1);
//test("hello from createLessonsExercise, hebrewWords:"+ hebrewWords + ",templist:" + tempList);   
		   for (i=0; i < tempList.length; i++){
			   var thisPair = tempList[i].trim().split(globalDivider2);
			   shouldKnowWordsList[Number(thisPair[0])-1] = thisPair[1].trim();
		   }	   
	   }
	   
			// save text of questions
	   var questionWords = [];
	   for (i = 0; i < sections.length; i++) {
		  if (i % 2 == 1) {questionWords[(i-1)/2] = sections[i];}
       }
	   var hebrewAnswerWordNumbers = thisAnswerWords.innerHTML.trim().split(/\s+/); //split by one or more spaces
	   
 	   for (i = 0; i < hebrewWords.length; i++) {
          var thisAnswerDiv = document.createElement("div");
		  
	      var hebrewPara = document.createElement("p");
	      hebrewPara.classList.add(hebrewClass);
	      hebrewPara.classList.add("clickable");

			  // deal with possiblity of  >1 word for example adonai elohim
			  //-------------------------------------------------------
		  var thisHebrewWords = hebrewWords[i].trim().replaceAll(globalDivider1," ");
          hebrewPara.appendChild(document.createTextNode(thisHebrewWords));
		  
		  var anyTranslation = false;
		  var isAnswerWord = false;
		  
	    // is this hebrew word an answer word?
		  for (j=0; j < hebrewAnswerWordNumbers.length; j++) {
			 if (hebrewAnswerWordNumbers[j]-1 ==  i){
		        hebrewPara.addEventListener("click", function(){lessonsExerciseAnswerEventListener(event, thisTable.id);});
			    hebrewPara.classList.add("js-notchecked");
				 
				anyTranslation = true;
				isAnswerWord = true;
				var translationPara = document.createElement("p");
                translationPara.appendChild(document.createTextNode(questionWords[j]));
				translationPara.classList.add("lesson-exercise-translation-under-hebrew");
				translationPara.classList.add("hidden");
             }			 
		  }	
          
		 // is this hebrew word a should know word?
		  if (anyShouldKnowWords){
			   if (shouldKnowWordsList[i] != ""){
				   anyTranslation = true;
				   var translationPara = document.createElement("p");
                   translationPara.appendChild(document.createTextNode(shouldKnowWordsList[i]));
				   //translationPara.classList.add("flex-container-lessons-tooltip");
			       translationPara.classList.add("js-should-know");
				   translationPara.classList.add("hidden");
			   }	   
		  }	
		  
          if (!(isAnswerWord)) {hebrewPara.addEventListener("click", function(){lessonsExerciseWrongAnswerEventListener(event, thisTable.id);});}
          thisAnswerDiv.appendChild(hebrewPara);
		  
		  if (anyTranslation) {thisAnswerDiv.appendChild(translationPara);}
		  
		  answerDiv.appendChild(thisAnswerDiv);
        }      

	    col2.appendChild(answerDiv);
	   
	    thisRow.appendChild(col2);
	   
	   
	  // column 3
      //---------	
	    var col3 = document.createElement("td");

      //  addExtendedAudioElements(col3, thisHebrewAudio.innerHTML.trim())
        col3.appendChild(crExtendedAudioElementsSpan(thisHebrewAudio.innerHTML.trim()));
	   
//        var span1 = document.createElement("span");   
//	    span1.classList.add("start-audio");
//	    span1.classList.add("clickable");
//	    span1.addEventListener('click', startPauseClickEventListener )
//        col3.appendChild(span1);
		
//		var span2 = crStopClickSpan();
//		col3.appendChild(span2);

//        var audioElement = document.createElement("audio"); 
//        audioElement.src = 	setMp3Name(addAudioDirToSoundName(thisHebrewAudio.innerHTML.trim(),audioDir));
//        audioElement.addEventListener('ended', endedEventListener)
//        col3.appendChild(audioElement);
	  
	 //   var thisAudio = document.createElement('audio');
     //   thisAudio.controls = 'controls';
     //   thisAudio.src = setMp3Name(addAudioDirToSoundName(thisHebrewAudio.innerHTML.trim(),audioDir));
     //   thisAudio.type = 'audio/mpeg';
	 //   col2.appendChild(thisAudio);
	    if (anyShouldKnowWords){
		   var br1 =  document.createElement("br");
           col3.appendChild(br1);
	       var span4 = document.createElement("span");
	       span4.classList.add("button-plus");
		   span4.addEventListener("click", function(){lessonsExerciseShowTranslationEventListener(event);});
           col3.appendChild(span4);
		}
	    thisRow.appendChild(col3);
		
	    thisTable.appendChild(thisRow);
 	 }

     thisDiv.appendChild(thisTable);
	
}

function reCreateLessonsEnglishExercise(thisTableId){
	// thisTableId is the id of the exercise table
	
   // remove the exercise table if it exists
   var thisDiv = document.getElementById(thisTableId);	 
   if ( thisDiv != null) {
	   // remove div
	   thisDiv.parentNode.removeChild(thisDiv);
    }

   // now create the list again
   var instructionsDivId = "cr-" + thisTableId;
   var instructionsDiv =  document.getElementById(instructionsDivId);
   createLessonsEnglishExercise(instructionsDiv);

}	

function createLessonsEnglishExercise(thisDiv){
	// thisDiv is div with the instructions for creating the exercise table
	// user clicks on words which are nouns/verbs/prepositions/pronouns
	
	var r;
	var i;
	var j;
	
    var thisTable = document.createElement("table");
    thisTable.setAttribute("id", thisDiv.id.replace("cr-",""));
    thisTable.classList.add("English-exercise-table");
	
	var dataDivID = thisDiv.getElementsByClassName("js-data-id")[0].textContent.replace(/\u00A0/g, ' ').trim();
	var dataDiv = document.getElementById(dataDivID);
	
	var allTranslations = dataDiv.getElementsByClassName("js-lessons-exercise-translation");
	var allReferences = dataDiv.getElementsByClassName("js-lessons-exercise-reference");
	
	var whichExerciseItems = thisDiv.getElementsByClassName("js-exercise-items")[0].textContent.replace(/\u00A0/g, ' ').trim().split(/\s+/);
	var answerWords = thisDiv.getElementsByClassName("js-lessons-exercise-answer-words");

	var translations = [];
	var references = [];
	for (i=0; i < whichExerciseItems.length; i++){
	   translations.push(allTranslations[Number(whichExerciseItems[i].trim()) -1]);
	   references.push(allReferences[Number(whichExerciseItems[i].trim()) -1]);
	}
	var nTestItems = translations.length;
//console.log("hello from createLessonsEnglishExercise, translations:",translations," references:",references, ", ntestitems:",nTestItems);	
	
	//var alreadyDoneList = thisDiv.getElementsByClassName("js-already-done")[0].innerHTML.trim();
	var alreadyDoneList = thisDiv.getElementsByClassName("js-already-done")[0].innerHTML.trim();
//test("hello from createLessonsEnglishExercise, alreadydonelist=" + alreadyDoneList );
//console.log("hello from createLessonsEnglishExercise, alreadydonelist=", alreadyDoneList );

	//if (alreadyDoneList == "none") { var nAlreadyDone = 0;}
	//else                           { var nAlreadyDone = alreadyDoneList.split(/\s+/).length;}
	var nAlreadyDone = alreadyDoneList.split(/\s+/).length;
	
	if (nAlreadyDone == nTestItems) {
		// need to start again
		// inform user
	   var alreadyDoneMSG = "You have completed all the exercises. Now starting again";
       thisDiv.parentElement.getElementsByClassName("js-already-done-msg")[0].innerHTML  = alreadyDoneMSG;
	   // reset already done list
	   alreadyDoneList = "";
	   nAlreadyDone = 0;
	}	
  //  var startingAgainMsg = "";	

    var shuffleOrder = shuffleArray(createIntegerArray(0, nTestItems-1));
	if (nAlreadyDone == 0) {
		var r = 0;
	}
	else {
	//	var alreadyDone = true;
		for (i=0; i < shuffleOrder.length; i++){
		   if (!alreadyDoneList.includes(shuffleOrder[i])){
			//  alreadyDone = false;
			  var r = i;
			  break;
		   }
		} 
    //    if (!alreadyDone) { var r = i;}
    //    else { 
	//	  // starting again
	//	  // startingAgainMsg = "Well done! You've done all the exercises. Now starting again";
	//	   alreadyDoneList = "none";
	//	   var r = 0;
	//	}		
		   
	}
	
	alreadyDoneList = alreadyDoneList + " " + shuffleOrder[r];
	//if (alreadyDoneList == "none"){alreadyDoneList = shuffleOrder[r].toString();}
	//else {alreadyDoneList = alreadyDoneList + " " + shuffleOrder[r];}
     
 //   var nItems = 1;  
 //   for (r = 0; r < nItems; r++) {
	
	   var thisRow = document.createElement("tr");

//console.log("hello from createLessonsEnglishExercise, r=", r,",shuffleorder[r]=",shuffleOrder[r]);
// 1. Use textContent to drop HTML tags and normalize text entities.
// 2. Globally replace explicit non-breaking spaces (\u00A0) with standard spaces.
//var thisTranslation = translations[shuffleOrder[r]].textContent
//  .replace(/\u00A0/g, ' ') 
//  .trim()
//  .split(/\s+/);	
   
	  // var thisTranslation = translations[shuffleOrder[r]].innerHTML.trim().split(/\s+/); //split by one or more spaces;
	  // var thisReference = references[shuffleOrder[r]].innerHTML.trim();
	  // var thisAnswerWords = answerWords[shuffleOrder[r]].innerHTML.trim().split(/\s+/);

	   var thisTranslation = translations[shuffleOrder[r]].textContent.replace(/\u00A0/g, ' ').trim().split(/\s+/); //split by one or more spaces;
	   var thisReference = references[shuffleOrder[r]].textContent.trim();
	   var thisAnswerWords = answerWords[shuffleOrder[r]].textContent.replace(/\u00A0/g, ' ').trim().split(/\s+/);

	   var col1 = document.createElement("td");

 	   
	   var nWords = thisTranslation.length;
//console.log("hello from createLessonsEnglishExercise, nWords=", nWords );
	   
	   var para = document.createElement('p');
       para.classList.add("nomargin");
	   
       for (i = 0; i < nWords; i++) {
          var word = document.createTextNode(thisTranslation[i] + " ");
	      var span = document.createElement("span");
	      span.appendChild(word);
		  span.classList.add("clickable");
		  
	    // is this hebrew word an answer word?
		  var isAnswerWord = false;
		  for (j=0; j < thisAnswerWords.length; j++) {
			 if (thisAnswerWords[j]-1 ==  i){
				isAnswerWord = true;
             }			 
		  }	
		  
		  if (isAnswerWord) {
	        span.addEventListener("click", function(){
				lessonsEnglishExerciseAnswerEventListener(event, thisTable.id, alreadyDoneList, nTestItems);});
			span.classList.add("js-notchecked");
		  } else {
            span.addEventListener("click", function(){lessonsExerciseWrongAnswerEventListener(event, thisTable.id);});
          }			  
	      para.appendChild(span);
	   }
	   col1.appendChild(para);
	   
      // add text for how many words to find
       var para = document.createElement("para");
	   var nanswers = thisAnswerWords.length;
	   if (nanswers == 1){var nanswersText = document.createTextNode(" (" + nanswers + " word)");}
	   else {var nanswersText = document.createTextNode(" (" + nanswers + " words)");}
	   para.appendChild(nanswersText);
	   col1.appendChild(para);
	   
	   
	   var para = document.createElement('p');
	   para.innerHTML = thisReference;
       para.classList.add("biblical-reference");
       para.classList.add("nomargin");
	   col1.appendChild(para);
	   
	   thisRow.appendChild(col1);
	   
	   
	   // second column
	   //-------------
	   var col2 = document.createElement("td");
	 //  var para = document.createElement('p');
	 //  para.innerHTML = "Already done:" + Math.trunc(alreadyDoneList.split(/\s+/).length/nTestItems*100) + "%";
	 //  col2.appendChild(para);
	 //  var para = document.createElement('p');
	 //  para.innerHTML = startingAgainMsg;
	 //  col2.appendChild(para);
	   var para = document.createElement('p');
	   para.classList.add("tick");
	   para.classList.add("hidden");
	   col2.appendChild(para);
	   
	   thisRow.appendChild(col2);
	   

	   thisTable.appendChild(thisRow);

 //   }

    thisDiv.appendChild(thisTable);
	
}	

//