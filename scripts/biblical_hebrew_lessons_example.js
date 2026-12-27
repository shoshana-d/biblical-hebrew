
"use strict";
	  	 //thisP = thisP.split(/\s+/); split by one or more spaces
		 
		 // these functions defined in biblical_hebrew_soundclick_hideshow_utilities.js:
		 //   soundclickEventListener() 
	     //   crExtendedAudio(element)  
         //   crExtendedAudioElementsSpan(audioFileName)
         //   convertHebrewWordToArray(hebrewWord) 
         //   crSelectedArray(highlightsSpecs,thisHebrewConsonants.length) 
		 
		 // many constants also defined in biblical_hebrew_soundclick_hideshow_utilities.js
		 // for example, mspace, bet dash

// Replace innerHTML with textContent when splitting HTML strings
// 1. Use textContent to drop HTML tags and normalize text entities.
// 2. Globally replace explicit non-breaking spaces (\u00A0) with standard spaces.
//  var thisArray = HTML[i].textContent
//  .replace(/\u00A0/g, ' ') 
//  .trim()
//  .split(/\s+/);	


// code executed on load
//-----------------------------------------------------------------
document.addEventListener('DOMContentLoaded', function() {
    //-------------------------------------------------------------------
     // creating examples flexbox lists and tables used in lessona
	 // see examples-template.html
  var i;

   // use this when have a single hebrew word where one or more consonants need to be highlighted
   // usage: <span class="javascript-add-highlights">
   //               <span class="js-hebrew hidden">the hebrew word</span>
   //               <span class="js-highlight hidden">char #s to be highlighted, starting at 1, separated by space(s)</span>
   //        </span>
   var javascriptListClass = document.getElementsByClassName("javascript-add-highlights");
   for (i = 0; i < javascriptListClass.length; i++) {
 	  var thisSpan = javascriptListClass[i];
      highlightHTMLChars(thisSpan); 
   }
   
   // NOT SURE IF THIS IS USED ANYWHERE, a table, so probably doesnt wrap properly
    // use this when want to display only hebrew, ie no translations under hebrew words
	// optional audio for whole quote
	// no audio for individual words
   var javascriptListClass = document.getElementsByClassName("javascript-inline-quote");
   for (i = 0; i < javascriptListClass.length; i++) {
 	  var thisDiv = javascriptListClass[i];
      createJavascriptInlineQuote(thisDiv); 
   }
   
   
    // use this when want to display hebrew quote with (optional) translations under hebrew words
	// optional audio for whole quote
	// optional audio for individual words
	// optional specification of which words to highlight
	// optional specification of which consonant(s) in each word should be highlighted (numbering starting at 1)
	//                         - first item is the class to be applied to highlight each consonant
	// in Hebrew input, include single bet with space on either side if want a space left (for example, for [is] translation)
   var javascriptListClass = document.getElementsByClassName("javascript-example-rtl");
   for (i = 0; i < javascriptListClass.length; i++) {
 	  var thisDiv = javascriptListClass[i];
	  var thisBorder = false;
	  if (thisDiv.classList.contains("javascript-border")){ thisBorder=true;}
	//  var thisIndividualBorder = false;
	//  if (thisDiv.classList.contains("javascript-individual-border")){ thisIndividualBorder=true;}
     // createJavascriptExampleRTLLTRFlexbox(thisDiv, "RTL", border=thisBorder, individualBorder=thisIndividualBorder)

      //createJavascriptExampleRTLFlexbox(thisDiv,  thisBorder)
      thisDiv.appendChild(createJavascriptExampleRTLFlexbox(thisDiv,  thisBorder));
   }

  
    // use this when want to display hebrew quote with (optional) translations under hebrew words
	// in a table
	//   column 1 biblical reference
	//   column 2 translation
	//   column 3 hebrew
	//   column 4 audio synbol
	//  hebrew includes all options in createJavascriptExampleRTLFlexbox
	
	// <div class="javascript-example-rtl"> </div>   
  //<div class="hidden">
    // <p class="js-hebrew">וַיְהִ֗י אַחַר֙ הַדְּבָרִ֣ים הָאֵ֔לֶּה וְהָ֣אֱלֹהִ֔ים נִסָּ֖ה אֶת־אַבְרָהָ֑ם וַיֹּ֣אמֶר אֵלָ֔יו אַבְרָהָ֖ם וַיֹּ֥אמֶר הִנֵּֽנִי׃</p>	
    // <p class="js-translation">||||God|put to the test|Abraham|He said|to him|Abraham| and he answered|Here I am</p>	
	// <p class="js-emphasis">8 11</p>
  //   <p class="js-audio">tanakh/gen-22-01-db</p>	
 // </div>
  //var javascriptListClass = document.getElementsByClassName("javascript-example-rtl-table");
   var javascriptListClass = document.getElementsByClassName("javascript-tanakh-example-ref-left");
   for (i = 0; i < javascriptListClass.length; i++) {
 	  var thisDiv = javascriptListClass[i];
	  var thisBorder = false;
	  if (thisDiv.classList.contains("javascript-border")){ thisBorder=true;}
      createJavascriptTanakhExample(thisDiv,  thisBorder, true);
   }
 
    // use this when want to display hebrew quote with (optional) translations under hebrew words
	// in a table
	//   column 1 translation, with biblical reference underneath
	//   column 2 hebrew
	//   column 3 audio symbol
	//  hebrew includes all options in createJavascriptExampleRTLFlexbox
  //var javascriptListClass = document.getElementsByClassName("javascript-example-rtl-table");
   var javascriptListClass = document.getElementsByClassName("javascript-tanakh-example");
   for (i = 0; i < javascriptListClass.length; i++) {
 	  var thisDiv = javascriptListClass[i];
	  var thisBorder = false;
	  if (thisDiv.classList.contains("javascript-border")){ thisBorder=true;}
      createJavascriptTanakhExample(thisDiv,  thisBorder);
   }




    // use this when want to display individual hebrew 
	// not a quote, so display left to right
	// optional translations 
	//   - default is translation under hebrew word(s)
	//   - if class javascript-translation-right translation is on the same line as hebrew, to the right
	// optional audio for individual words
	// optional specification of which words to highlight
	// optional specification of which consonant(s) in each word should be highlighted (numbering starting at 1)
	//                         - first item is the class to be applied to highlight each consonant
	// optional specification of first word in list is to be flagged infrequent (all words after are also infrequent)
    // optional +/- button to toggle display of words after number of specified word in list
    // optional grouping of words so that they don't wrap separately
   var javascriptListClass = document.getElementsByClassName("javascript-example-ltr");
   for (i = 0; i < javascriptListClass.length; i++) {
 	  var thisDiv = javascriptListClass[i];
	  var border = false;
	  if (thisDiv.classList.contains("javascript-border")){ border=true;}
	  var individualBorder = false;
	  if (thisDiv.classList.contains("javascript-individual-border")){ individualBorder=true;}
	  var translationRight = false;
	  if (thisDiv.classList.contains("javascript-translation-right")){ translationRight=true;}
	  
// console.log("hello from documentAddEventListener, thiDivclasslist=",thisDiv.classList);
      createJavascriptExampleLTRFlexbox(thisDiv, border, individualBorder, translationRight)
   }

    // use this when want to include apparent RTL in another LTR flexbox
	// if too long, entire content appear under first div
	// note that content within the div will not wrap properly, so only suitable for short hebrew content
	// use this when want to display hebrew with (optional) translations under hebrew words
	// optional audio for whole quote
	// optional audio for individual words
	// in Hebrew input, include single bet with space on either side if want a space left (for example, for [is] translation)
   var javascriptListClass = document.getElementsByClassName("javascript-example-false-rtl");
   for (i = 0; i < javascriptListClass.length; i++) {
 	  var thisDiv = javascriptListClass[i];
	  var border = false;
	  if (thisDiv.classList.contains("javascript-border")){ border=true;}
      createJavascriptExampleFalseRTLFlexbox(thisDiv, border); 
   }
 
 
})



//---------------------------------------------------------------------

   // use this when have a single hebrew word where one or more consonants need to be highlighted
   // usage: <span class="javascript-add-highlights">
   //               <span class="js-hebrew hidden">the hebrew word</span>
   //               <span class="js-highlight hidden">char #s to be highlighted, starting at 1, separated by space(s)</span>
   //        </span>
function highlightHTMLChars(thisSpan){
	
   var hebrewSpan = thisSpan.getElementsByClassName("js-hebrew")[0];
   var hebrewWord = hebrewSpan.textContent.replace(/\u00A0/g, ' ').trim();
   
   var highlightsSpan = thisSpan.getElementsByClassName("js-highlights")[0];
   var highlightsSpecs = highlightsSpan.textContent.replace(/\u00A0/g, ' ').trim();

   var hebrewClassSpec = "hebrew25";
   var hebrewClassSpan = thisSpan.getElementsByClassName("js-hebrew-class");
   if (hebrewClassSpan.length > 0){
      var hebrewClassSpec = hebrewClassSpan[0].textContent.replace(/\u00A0/g, ' ').trim();
   }

   var highlightedCharClass = "highlighted-char";
   
   thisSpan.appendChild(createSpanWordWithHighlightedChars (
	             hebrewWord, 
				 highlightsSpecs, 
				 highlightedCharClass,
				 hebrewClassSpec));

}


     // use this when want to display only hebrew, ie no translations under hebrew words
	// optional audio for whole quote
	// no audio for individual words
	// this is a table 
	
	// not sure if this is used anywhere, probably doesn't wrap preoperly??

function createJavascriptInlineQuote(thisDiv){
   const hebrewClass = "hebrew25-wrap";
   
   var dataDiv = thisDiv.nextElementSibling;

   var hebrewPara = dataDiv.getElementsByClassName("js-hebrew")[0];
   var audioPara = dataDiv.getElementsByClassName("js-audio");
   
   var hebrewText = hebrewPara.innerHTML;
	
   var thisTable = document.createElement("table");
	
   var thisRow = document.createElement("tr");	
   thisRow.classList.add("main-color");
   
   var thisCol = document.createElement("td");	 
   thisCol.classList.add(hebrewClass);
   thisCol.appendChild(document.createTextNode(hebrewText));
   thisRow.appendChild(thisCol);

   if (audioPara.length > 0 ){
      var audioText = audioPara[0].innerHTML.trim();
      var thisCol = document.createElement("td");
      thisCol.style.verticalAlign = "top";
	  thisCol.style.textAlign = "center";
	  
    //  addExtendedAudioElements(thisCol, audioText)
      thisCol.appendChild(crExtendedAudioElementsSpan(audioText));
   
      thisRow.appendChild(thisCol);  
   }
   thisTable.appendChild(thisRow);
 
   thisDiv.appendChild(thisTable);
	
}	


	 // utility functions
	 //------------------
function createSpanWordWithHighlightedChars (
                          hebrewWord, 
						  highlightsSpecs,
						  highlightedCharClass = "highlighted-char", 
						  hebrewClass = "hebrew25"){
	// creates a span element with span children
	
	var j;
	
          // these 2 functions are in biblical_hebrew_soundclick_hideshow_utilities.js  
    var thisHebrewConsonants = convertHebrewWordToArray(hebrewWord);
    var thisHebrewHighlight = crSelectedArray(highlightsSpecs,thisHebrewConsonants.length);
	 
	var parentSpan = document.createElement("span"); 
	
    var currentSpan = false;
    for (j=0; j < thisHebrewConsonants.length; j++){
	   if (thisHebrewHighlight[j]){
	      if (currentSpan) {parentSpan.appendChild(thisSpan);}
          var thisSpan = document.createElement("span"); 
          thisSpan.classList.add(hebrewClass);
          thisSpan.classList.add(highlightedCharClass);
          thisSpan.appendChild(document.createTextNode(thisHebrewConsonants[j]));
          parentSpan.appendChild(thisSpan);
          currentSpan = false;
       } else {
           if (!(currentSpan)){
              var thisSpan = document.createElement("span"); 
              thisSpan.classList.add(hebrewClass);
	            //  thisSpan.classList.add("vocab-word-color");
		      var currentSpan = true;
	       }   
           thisSpan.appendChild(document.createTextNode(thisHebrewConsonants[j]));
       }
       if (currentSpan) {parentSpan.appendChild(thisSpan);}
	}

   return parentSpan;	
	
}	


function getThisIndividualAudio(anyIndividualAudio, audios, thisWordIndex){
     var thisIndividualAudio = [];
	 if (anyIndividualAudio){var thisIndividualAudio = audios[thisWordIndex].trim(); }
	 
	 return thisIndividualAudio;
}

function createAudioSpan(thisIndividualAudio){
    var thisSpan = document.createElement("span");   
    thisSpan.classList.add("hidden");
    thisSpan.appendChild(document.createTextNode(thisIndividualAudio));
	
	return thisSpan;
}

function createBlankDiv(hebrewClass="hebrew25"){
   var cellDiv = document.createElement("div");
   var thisSpan = document.createElement("span"); 
   thisSpan.appendChild(document.createTextNode(mspace));
   thisSpan.classList.add(hebrewClass);
   cellDiv.appendChild(thisSpan);
  
   return cellDiv;
}	

//-----------------------------------------------------------------------------------------------

    // use this when want to display hebrew with (optional) translations under hebrew words
	
	// now (26/9/2026) separate version for RTL (which returns flexbox instead of appending to calling div)
	
	// LTR for individual words reading left to right

	// optional audio for individual words
	// optional directory for all individual words audio (otherwise have to specify directory for each word)
	// optional specification of which words to highlight
	//          - optional first item is class to be applied to highlight a word (default class is "green-outline")
	// optional specification of which consonant(s) in each word should be highlighted (numbering starting at 1)
	//          - optional first item is the class to be applied to highlight each consonant (default class is "highlighted-char")
	// optional specification of number of first word in list to be flagged infrequent (all words after are also infrequent)
	//     - optional first item is the class to be applied, default class is  "reference-table-infrequent2"
    // optional +/- button to toggle display of words after number of specified word in list
    // optional grouping of Hebrew words which should wrap together
	// optional translation to the right of hebrew instead of under hebrew
	
	// in HTML, all specifications of word number start at 1, not zero
	
function createJavascriptExampleLTRFlexbox(
                           thisDiv, 
						   border=true, 
						   individualBorder=false,
						   translationRight=false){
// console.log("hello from createJavascriptExampleRTLLTRFlexbox, individualBorder=",individualBorder);
   var i;
   var j;
   var groupi;
   
  // const LTR = "LTR";
  // const RTL = "RTL";
   
   const hebrewClass = "hebrew25";
   
 //  if (direction != LTR && direction != RTL) {return;}
   
   // defined in soundclick-hideshow-utilities
  // const bet = "\u05D1";
  // const mspace = "\u2003"; 
   
   const flexboxBorderClass = "dotted-border";

 //  var emphasisedWordClass = "emphasised-word";
   var emphasisedWordClass = "green-outline";
   var highlightedCharClass = "highlighted-char";
   var infrequentWordClass = "reference-table-infrequent2";
   
   var dataDiv = thisDiv.nextElementSibling;

     //  LTR, each hebrew word is in a separate paragraph, specified in required LTR order   
      var hebrewDiv = dataDiv.getElementsByClassName("js-hebrew")[0];
      var hebrewParas = hebrewDiv.children;
	  var hebrewWords = [];
      for (i=0; i < hebrewParas.length; i++){
	     hebrewWords[i] = hebrewParas[i].innerHTML.trim();
      }	 
//test("hello from createJavascriptExampleRTLLTRFlexbox, hebrewWords=" + hebrewWords);

   var nHebrewWords = hebrewWords.length;
   
   var individualAudioPara = dataDiv.getElementsByClassName("js-audio-individual");
   var individualAudioDirPara = dataDiv.getElementsByClassName("js-audio-individual-dir");
   var translationPara = dataDiv.getElementsByClassName("js-translation-individual");
   var emphasisPara = dataDiv.getElementsByClassName("js-emphasis");
   var highlightPara = dataDiv.getElementsByClassName("js-highlight");
   // only if direction = RTL
   //var audioPara = dataDiv.getElementsByClassName("js-audio");
   // only if direction = LTR
   var firstInfrequentPara = dataDiv.getElementsByClassName("js-first-infrequent");
   var togglePara = dataDiv.getElementsByClassName("js-toggle-after");
   var groupsPara = dataDiv.getElementsByClassName("js-groups");
   
   var anyIndividualAudio = false;
   var audios = [];
   if (individualAudioPara.length > 0){
	   anyIndividualAudio = true;
	   var audios = individualAudioPara[0].innerHTML.split(globalDivider1);
	   for (i=0; i < audios.length; i++) { audios[i] = audios[i].trim();}
	   if (individualAudioDirPara.length > 0){
		   var individualAudioDir = individualAudioDirPara[0].innerHTML.trim();
		   for (i=0; i < audios.length; i++){
			   if (audios[i].length > 0){  audios[i] = individualAudioDir + "/" + audios[i]; }
		   }	   
	   }	   
   }

   var anyTranslations = false;
   var translations = [];
   if (translationPara.length > 0){
	   anyTranslations = true;
	   var translations = translationPara[0].innerHTML.split(globalDivider1);
   }
    
   var anyEmphasis = false;
   var wordEmphasised = [];
   if (emphasisPara.length > 0){
	   anyEmphasis = true;
	   // list of hebrew words to be emphasised (numbers separated by spaces)is in 
	   // a single para, with optional name of class to be used in first position
	   var emphasisSpecs = emphasisPara[0].innerHTML.trim().split(/\s+/);
	   // check whether first item is class name
	   if (emphasisSpecs[0].length > 2 ){
//test("hello from createJavascriptExampleRTLLTRFlexbox, emphasisSpecs[0].length=" + emphasisSpecs[0].length + ",nHebrewWords="+nHebrewWords );
	      emphasisedWordClass = emphasisSpecs[0].trim(); //extract name of class to use for emphasising 
		  emphasisSpecs.shift(); // remove first item
	   }	   
       for (i=0; i < hebrewWords.length; i++){
		  wordEmphasised[i] = false;
          for (j=0; j < emphasisSpecs.length; j++){
       		 if (Number(emphasisSpecs[j] - 1) == i){wordEmphasised[i] = true;}
		  }
	   }	   
   }
   
   var anyHighlights = false;
   var highlightsSpecs = [];
   if (highlightPara.length > 0){
	   anyHighlights = true;
	   // create array
	   // for each hebrew word, list of consonant number(s) starting from 1 to be highlighted
	   // - empty if no highlighted consonants for that word
	   var highlightsSpecs = highlightPara[0].innerHTML.trim().split(globalDivider1);
	   // check whether first item is class name
	   if (highlightsSpecs.length >  nHebrewWords){
	      highlightedCharClass = highlightsSpecs[0].trim(); // extract name of class to use for highlighting 
		  highlightsSpecs.shift(); // remove first item
	   }	   
   }
console.log("hello from lessons-example, highlightedcharclass=",highlightedCharClass);   
   // only if direction = LTR
   // single number, first hebrew word in list to be flagged as infrequent
   //     all subsequent words in list also flagged infrequent
   // optional class name at beginning
   var firstInfrequent = hebrewWords.length + 1;
   if (firstInfrequentPara.length > 0){
	   var firstInfrequentSpecs = firstInfrequentPara[0].innerHTML.trim().split(/\s+/);
	   if (firstInfrequentSpecs[0].length > 2){
          infrequentWordClass = firstInfrequentSpecs[0];
		  firstInfrequent = Number(firstInfrequentSpecs[1]) -1; // cos numbering spec starts at 1
	   } else {	   
		  firstInfrequent = Number(firstInfrequentSpecs[0]) -1;
       }
   }
   // only if direction = LTR
   // single number, insert +/- button after this word number in list
   //     all subsequent words toggled hidden/displayed when button clicked
   var toggle = false;
   var toggleAfterNumber = hebrewWords.length + 1;
   if (togglePara.length > 0 ){
	   toggle = true;
	   var toggleAfterNumber = Number(togglePara[0].innerHTML.trim());
   }   
   
   // only if direction LTR
   // specifies how hebrew words are to be grouped to avoid splitting when wrapping
   // (not recommended to combine with above options, but if you do, 
   //     need to specify group number, not word number, for  button
   if (groupsPara.length > 0 ){
	   // groups specified
	   var anyGroups = true;
	   var groupsArray = groupsPara[0].innerHTML.trim().split(globalDivider1);
	   var nGroups = groupsArray.length;
   }
   else {
	   // no groups specified, so all "groups" have a single item
       var anyGroups = false;
	   var nGroups = nHebrewWords;
   }	   

   
   //-------- create the list-------------------

   var flexDiv = document.createElement("div");
 
   flexDiv.classList.add("flex-container-ltr");
   flexDiv.classList.add("flex-container-examples");
   if (border) {flexDiv.classList.add(flexboxBorderClass);}
   
  // for (i=0; i < nHebrewWords; i++){
   for (groupi=0; groupi < nGroups; groupi++){
	  
	  // insert +/- button?
	  // toggleAfterNumber is group number, not word number (they are the same if no groupings)
      if (toggle){
         if (toggleAfterNumber == i){
            var cellDiv = document.createElement("div");
            var thisSpan = document.createElement("span");
            thisSpan.classList.add("clickable");			
            thisSpan.classList.add("button-plus");
            thisSpan.addEventListener("click", showHideJsToggleParentParentEventListener);
            cellDiv.appendChild(thisSpan);			 
	        flexDiv.appendChild(cellDiv);
		 }	 
      }		  
	   
	  var nWordsThisGroup = 1;
	  if (anyGroups){
		  var thisGroup = groupsArray[groupi];
	      var thisGroupWordNumbers = thisGroup.trim().split(/\s+/);
		  nWordsThisGroup = thisGroupWordNumbers.length;
	  }	  
//console.log("hello from createJavascriptExampleRTLLTRFlexbox, anyGroups=",anyGroups, ", nWords Thisgroup=",nWordsThisGroup);
	  
	  // do we need the more complicated flexbox structure?
	  //--------------------------------------------------
	  if ((!anyGroups) || (anyGroups && nWordsThisGroup==1)){

		// no
		//---

		  if (!anyGroups) { var thisWordIndex = groupi;}
		  else            { var thisWordIndex = Number(thisGroupWordNumbers[0]) - 1; }
		 
		  var thisIndividualAudio = getThisIndividualAudio(anyIndividualAudio, audios, thisWordIndex);

          var hebrewWord = hebrewWords[thisWordIndex].trim().replaceAll(globalDivider1," ");
         // deal with possiblity of  >1 word for example adonai elohim
		 // - only needed in RTL where input is a single paragraph, words are separated programatically at spaces
		 // - in LTR, input of individual words in separate paras, so can have several >1 word if necessary

       //   if (hebrewWord == bet ) {
		//	 // create a blank div for spacing (only specified if RTL)
		//	 var thisCellDiv = createBlankDiv();
		//  }
       //   else {		 
             var thisCellDiv = createExampleDiv(
                                groupi,	   
                                thisWordIndex,
	                            hebrewWord,
	                            thisIndividualAudio, 
	                            translations,
                                translationRight,								
	                            wordEmphasised,
	                            highlightsSpecs, 
	                            firstInfrequent, 
	                            toggleAfterNumber,
                                emphasisedWordClass, 
	                            highlightedCharClass,
                                infrequentWordClass 
								);
		//  }						
//console.log("hello from createJavascriptExampleRTLLTRFlexbox, individualBorder=",individualBorder);
		  if (individualBorder) {thisCellDiv.classList.add(flexboxBorderClass);}						
          flexDiv.appendChild(thisCellDiv);

	      if (thisIndividualAudio.length > 0){
			flexDiv.appendChild(createAudioSpan(thisIndividualAudio));
	      }

	  } // no groups
	  
	  else {
		  // yes, need more complicated structure cos this group has more than 1 item
		 // -------------------------------------------------------------------------
         var flexDiv2 = document.createElement("div");
 
         flexDiv2.classList.add("flex-container-ltr");  // only works for LTR lists
         flexDiv2.classList.add("flex-container-examples");
         if (individualBorder) {flexDiv2.classList.add(flexboxBorderClass);}
         for (i=0; i < nWordsThisGroup; i++){
		    var thisWordIndex = Number(thisGroupWordNumbers[i]) - 1;
//console.log("hello from createJavascriptExampleRTLLTRFlexbox, thisIndividualAudioTF=",thisIndividualAudioTF);
            var hebrewWord = hebrewWords[thisWordIndex].trim().replaceAll(globalDivider1," ");
					 
		    var thisIndividualAudio = getThisIndividualAudio(anyIndividualAudio, audios, thisWordIndex);

            flexDiv2.appendChild( 
		        createExampleDiv(
                                groupi,	   
                                thisWordIndex,
	                            hebrewWord,
	                            thisIndividualAudio, 
	                            translations, 
                                translationRight,								
	                            wordEmphasised,
	                            highlightsSpecs, 
	                            firstInfrequent, 
	                            toggleAfterNumber,
                                emphasisedWordClass, 
	                            highlightedCharClass,
                                infrequentWordClass 
								)
				);

	        if (thisIndividualAudio.length > 0){
			   flexDiv2.appendChild(createAudioSpan(thisIndividualAudio));
	        }
		  
		 } //for each word in group 
		 
		 flexDiv.appendChild(flexDiv2);
		 
		 // add a blank div for spacing 
		 flexDiv.appendChild(createBlankDiv());
		  
	  } // end of else group with more than one item
	  
   } // end of for loop 
   
   thisDiv.appendChild(flexDiv);
}


function createExampleDiv(
       groupIndex,	   
       wordIndex,
	   hebrewWord,
	   thisAudio, 
	   translations, 
       translationRight,								
	   wordEmphasised,
	   highlightsSpecs, 
	   firstInfrequent, 
	   toggleAfterNumber,
       emphasisedWordClass, 
	   highlightedCharClass,
       infrequentWordClass,
	   hebrewClass = "hebrew25"){
  var i;
  
  var cellDiv = document.createElement("div");
 
//console.log("hello from createExampleDiv, hebrewWords=",hebrewWords,", wordIndex=",wordIndex);
	
  if (thisAudio.length > 0){
	cellDiv.classList.add("soundclick");
    cellDiv.addEventListener("click", soundclickEventListener);
  }	

  if (wordEmphasised.length > 0){
   	if (wordEmphasised[wordIndex]) {cellDiv.classList.add(emphasisedWordClass);}
  }	 

  if (wordIndex >= firstInfrequent ) {cellDiv.classList.add(infrequentWordClass);}	
		 
  if (groupIndex >= toggleAfterNumber ) {
	cellDiv.classList.add("js-toggle");
	cellDiv.classList.add("hidden");
  }	  

  var highlightsThisWord = false;
  if (highlightsSpecs.length > 0){
	if (highlightsSpecs[wordIndex] != ""){	
		highlightsThisWord = true;
	}
  }


  if (!highlightsThisWord){
     var thisSpan = document.createElement("span"); 
   //  thisSpan.classList.add("hebrew30");
     thisSpan.classList.add(hebrewClass);
     thisSpan.appendChild(document.createTextNode(hebrewWord));
     cellDiv.appendChild(thisSpan);
  } else {	
    var thisSpan = createSpanWordWithHighlightedChars (
	             hebrewWord, 
				 highlightsSpecs[wordIndex], 
				 highlightedCharClass,
				 hebrewClass);
    cellDiv.appendChild(thisSpan);
  }	

  if (translations.length > 0) {
	  
	 if (translationRight ){
		 // translation to right of hebrew, no <br> at commas
        var thisSpan = document.createElement("span");
	    thisSpan.innerHTML = nspace + translations[wordIndex].trim();
	    cellDiv.appendChild(thisSpan);
     }
     else {	 
        var thisPara = document.createElement("p");
	    // insert <br> before commas if any
	    var translationsSections = translations[wordIndex].trim().split(",");	
	    var thisSpan = document.createElement("span");
	    thisSpan.innerHTML = translationsSections[0];
	    thisPara.appendChild(thisSpan);
	 
	    if (translationsSections.length > 1){
	      for (i=1; i < translationsSections.length; i++){
			thisPara.innerHTML += ",";
	        thisPara.appendChild(document.createElement("br"));
            var thisSpan = document.createElement("span");
	        thisSpan.innerHTML = translationsSections[i];
	        thisPara.appendChild(thisSpan);
		  }
	    }
	   
	    cellDiv.appendChild(thisPara);
	 }	
  }	

  return cellDiv;
}



    // use this when want to display hebrew with (optional) translations under hebrew words
	
	// now (26/9/2026) separate version for RTL, returns flexbox instead of appending it to calling div
	
	// RTL for Tanakh quotes

    // use this when want to display hebrew quote with (optional) translations under hebrew words
	// optional audio for whole quote
	// optional audio for individual words
	// optional directory for all individual words audio (otherwise have to specify directory for each word)
	// optional specification of which words to highlight
	//          - optional first item is class to be applied to highlight a word (default class is "green-outline")
	// optional specification of which consonant(s) in each word should be highlighted (numbering starting at 1)
	//          - optional first item is the class to be applied to highlight each consonant (default class is "highlighted-char")
	// in Hebrew HTML, include single bet with space on either side if want a space left (for example, for [is] translation)
	// in Hebrew HTML, insert | (no spaces) between words which should be treated as a single unit

	// in HTML, all specifications of word number start at 1, not zero

function createJavascriptExampleRTLFlexbox(
                           thisDiv, 
						   border=true,
						   includeAudio=true){
// console.log("hello from createJavascriptExampleRTLLTRFlexbox, individualBorder=",individualBorder);
   var i;
   var j;
  // var groupi;
   
  // const LTR = "LTR";
  // const RTL = "RTL";
   
   const hebrewClass = "hebrew25";
   
 //  if (direction != LTR && direction != RTL) {return;}
   
   // defined in soundclick-hideshow-utilities
  // const bet = "\u05D1";
  // const mspace = "\u2003"; 
   
   var flexboxBorderClass = "dotted-border";

 //  var emphasisedWordClass = "emphasised-word";
   var emphasisedWordClass = "green-outline";
   var highlightedCharClass = "highlighted-char";
   var infrequentWordClass = "reference-table-infrequent2";
   
   var dataDiv = thisDiv.nextElementSibling;

   var hebrewPara = dataDiv.getElementsByClassName("js-hebrew")[0];
   var hebrewWords = hebrewPara.innerHTML.trim().split(/\s+/); //split by one or more spaces

   var nHebrewWords = hebrewWords.length;
   
   var individualAudioPara = dataDiv.getElementsByClassName("js-audio-individual");
   var individualAudioDirPara = dataDiv.getElementsByClassName("js-audio-individual-dir");
   var translationPara = dataDiv.getElementsByClassName("js-translation-individual");
   var emphasisPara = dataDiv.getElementsByClassName("js-emphasis");
   var highlightPara = dataDiv.getElementsByClassName("js-highlight");
   // only if direction = RTL
   var audioPara = dataDiv.getElementsByClassName("js-audio");
   // only if direction = LTR
  // var firstInfrequentPara = dataDiv.getElementsByClassName("js-first-infrequent");
  // var togglePara = dataDiv.getElementsByClassName("js-toggle-after");
  // var groupsPara = dataDiv.getElementsByClassName("js-groups");
   
   var anyIndividualAudio = false;
   var audios = [];
   if (individualAudioPara.length > 0){
	 var individualAudioHTML = individualAudioPara[0].innerHTML;
	 if (individualAudioHTML.trim().length > 0){
	   anyIndividualAudio = true;
	   var audios = individualAudioHTML.split(globalDivider1);
	   for (i=0; i < audios.length; i++) { audios[i] = audios[i].trim();}
	   if (individualAudioDirPara.length > 0){
		   var individualAudioDir = individualAudioDirPara[0].innerHTML.trim();
		   for (i=0; i < audios.length; i++){
			   if (audios[i].length > 0){  audios[i] = individualAudioDir + "/" + audios[i]; }
		   }	   
	   }
	 }	   
   }

   var anyTranslations = false;
   var translations = [];
   if (translationPara.length > 0){
	 var translationHTML =   translationPara[0].innerHTML;
	 if (translationHTML.trim().length > 0){
	   anyTranslations = true;
	   var translations = translationHTML.split(globalDivider1);
     }
   }
    
   var anyEmphasis = false;
   var wordEmphasised = [];
   if (emphasisPara.length > 0){
	 var wordEmphasisedHTML =   emphasisPara[0].innerHTML;
	 if (wordEmphasisedHTML.trim().length > 0){
	   anyEmphasis = true;
	   // list of hebrew words to be emphasised (numbers separated by spaces)is in 
	   // a single para, with optional name of class to be used in first position
	   var emphasisSpecs = wordEmphasisedHTML.trim().split(/\s+/);
	   // check whether first item is class name
	   if (emphasisSpecs[0].length > 2 ){
//test("hello from createJavascriptExampleRTLLTRFlexbox, emphasisSpecs[0].length=" + emphasisSpecs[0].length + ",nHebrewWords="+nHebrewWords );
	      emphasisedWordClass = emphasisSpecs[0].trim(); //extract name of class to use for emphasising 
		  emphasisSpecs.shift(); // remove first item
	   }	   
       for (i=0; i < hebrewWords.length; i++){
		  wordEmphasised[i] = false;
          for (j=0; j < emphasisSpecs.length; j++){
       		 if (Number(emphasisSpecs[j] - 1) == i){wordEmphasised[i] = true;}
		  }
	   }	   
	 }
   }
   
   var anyHighlights = false;
   var highlightsSpecs = [];
   if (highlightPara.length > 0){
	 var highlightHTML =   highlightPara[0].innerHTML;
	 if (highlightHTML.trim().length > 0){
	   anyHighlights = true;
	   // create array
	   // for each hebrew word, list of consonant number(s) starting from 1 to be highlighted
	   // - empty if no highlighted consonants for that word
	   var highlightsSpecs = highlightHTML.trim().split(globalDivider1);
	   // check whether first item is class name
	   if (highlightsSpecs.length >  nHebrewWords){
	      highlightedCharClass = highlightsSpecs[0].trim(); // extract name of class to use for highlighting 
		  highlightsSpecs.shift(); // remove first item
	   }	   
     }    
   }
   

   
   //-------- create the list-------------------

   var flexDiv = document.createElement("div");
 
   flexDiv.classList.add("flex-container-rtl");

  // flexDiv.classList.add("flex-container-examples");
   flexDiv.classList.add("flex-container-tanakh-examples");
   if (border) {flexDiv.classList.add(flexboxBorderClass);}

   // only if direction = RTL
   // this is the audio for the whole verse
   //   if calling this function from createTable, includeAudio is false, otherwise true
   if (includeAudio){
   if (audioPara.length > 0){
      var audioText = audioPara[0].innerHTML;
      var cellDiv = document.createElement("div");
	  
   //   addExtendedAudioElements(cellDiv, audioText)
      cellDiv.appendChild(crExtendedAudioElementsSpan(audioText));
   
      flexDiv.appendChild(cellDiv);  
   }
   }   
   
   for (i=0; i < nHebrewWords; i++){
  // for (groupi=0; groupi < nGroups; groupi++){
	  
	   
//	  var nWordsThisGroup = 1;
//	  if (anyGroups){
//		  var thisGroup = groupsArray[groupi];
//	      var thisGroupWordNumbers = thisGroup.trim().split(/\s+/);
//		  nWordsThisGroup = thisGroupWordNumbers.length;
//	  }	  
//console.log("hello from createJavascriptExampleRTLLTRFlexbox, anyGroups=",anyGroups, ", nWords Thisgroup=",nWordsThisGroup);
	  
	  // do we need the more complicated flexbox structure?
	  //--------------------------------------------------
	//  if ((!anyGroups) || (anyGroups && nWordsThisGroup==1)){

		// no
		//---

	//	  if (!anyGroups) { var thisWordIndex = groupi;}
	//	  else            { var thisWordIndex = Number(thisGroupWordNumbers[0]) - 1; }
		 
	//	  var thisIndividualAudio = getThisIndividualAudio(anyIndividualAudio, audios, thisWordIndex);
		  var thisIndividualAudio = getThisIndividualAudio(anyIndividualAudio, audios, i);

         // deal with possiblity of  >1 word for example adonai elohim
		 // - only needed in RTL where input is a single paragraph, words are separated programatically at spaces
		 // - in LTR, input of individual words in separate paras, so can have several >1 word if necessary
     //     var hebrewWord = hebrewWords[thisWordIndex].trim().replaceAll(globalDivider1," ");
          var hebrewWord = hebrewWords[i].trim().replaceAll(globalDivider1," ");

          if (hebrewWord == bet ) {
			 // create a blank div for spacing (only specified if RTL)
			 var thisCellDiv = createBlankDiv();
		  }
          else {		 
             var thisCellDiv = createExampleDivRTL(
                                i,
	                            hebrewWord,
	                            thisIndividualAudio, 
	                            translations,
	                            wordEmphasised,
	                            highlightsSpecs, 
                                emphasisedWordClass, 
	                            highlightedCharClass,
                                infrequentWordClass 
								);
		  }						
//console.log("hello from createJavascriptExampleRTLLTRFlexbox, individualBorder=",individualBorder);
//		  if (individualBorder) {thisCellDiv.classList.add(flexboxBorderClass);}						
          flexDiv.appendChild(thisCellDiv);

	      if (thisIndividualAudio.length > 0){
			flexDiv.appendChild(createAudioSpan(thisIndividualAudio));
	      }
 	  
	  
   } // end of for loop 
   
  // thisDiv.appendChild(flexDiv);
   return flexDiv;
}


function createExampleDivRTL(
       wordIndex,
	   hebrewWord,
	   thisAudio, 
	   translations, 
	   wordEmphasised,
	   highlightsSpecs, 
       emphasisedWordClass, 
	   highlightedCharClass,
       infrequentWordClass,
	   hebrewClass = "hebrew25"){
  var i;
  
  var cellDiv = document.createElement("div");
 
//console.log("hello from createExampleDiv, hebrewWords=",hebrewWords,", wordIndex=",wordIndex);
	
  if (thisAudio.length > 0){
	cellDiv.classList.add("soundclick");
    cellDiv.addEventListener("click", soundclickEventListener);
  }	

  if (wordEmphasised.length > 0){
   	if (wordEmphasised[wordIndex]) {cellDiv.classList.add(emphasisedWordClass);}
  }	 

//  if (wordIndex >= firstInfrequent ) {cellDiv.classList.add(infrequentWordClass);}	
		 
 // if (groupIndex >= toggleAfterNumber ) {
//	cellDiv.classList.add("js-toggle");
//	cellDiv.classList.add("hidden");
 // }	  

  var highlightsThisWord = false;
  if (highlightsSpecs.length > 0){
	if (highlightsSpecs[wordIndex] != ""){	
		highlightsThisWord = true;
	}
  }


  if (!highlightsThisWord){
     var thisSpan = document.createElement("span"); 
   //  thisSpan.classList.add("hebrew30");
     thisSpan.classList.add(hebrewClass);
     thisSpan.appendChild(document.createTextNode(hebrewWord));
     cellDiv.appendChild(thisSpan);
  } else {	
    var thisSpan = createSpanWordWithHighlightedChars (
	             hebrewWord, 
				 highlightsSpecs[wordIndex], 
				 highlightedCharClass,
				 hebrewClass);
    cellDiv.appendChild(thisSpan);
  }	

  if (translations.length > 0) {
	  
//	 if (translationRight ){
//		 // translation to right of hebrew, no <br> at commas
//        var thisSpan = document.createElement("span");
//	    thisSpan.innerHTML = nspace + translations[wordIndex].trim();
//	    cellDiv.appendChild(thisSpan);
//     }
 //    else {	 
        var thisPara = document.createElement("p");
	    // insert <br> before commas if any
	    var translationsSections = translations[wordIndex].trim().split(",");	
	    var thisSpan = document.createElement("span");
	    thisSpan.innerHTML = translationsSections[0];
	    thisPara.appendChild(thisSpan);
	 
	    if (translationsSections.length > 1){
	      for (i=1; i < translationsSections.length; i++){
			thisPara.innerHTML += ",";
	        thisPara.appendChild(document.createElement("br"));
            var thisSpan = document.createElement("span");
	        thisSpan.innerHTML = translationsSections[i];
	        thisPara.appendChild(thisSpan);
		  }
	    }
	   
	    cellDiv.appendChild(thisPara);
	 }	
 // }	

  return cellDiv;
}




   // Example organised into a table, same format as in exercises
   //  col1 is English translation with biblical reference underneath
   //  col2 is Hebrew quote rtl
   //         created by calling createJavascriptExampleRTLFlexbox
   //  col3 is clickable audio symbol
   //
   //  alternative 4 column version when refLeft = true
   //  col1 is biblical reference 
   //  col2 is English translation 
   //  col3 is Hebrew quote rtl
   //         created by calling createJavascriptExampleRTLFlexbox
   //  col4 is clickable audio symbol
   
   
function createJavascriptTanakhExample(thisDiv, border=true, refLeft=false){
	var i;

//<div class="javascript-tanakh-example"> </div>
//  <div class="hidden">
//     <p class="js-translation">Then |Moses and Aaron| went and assembled all the elders of the Israelites. </p>
//	   <p class="js-biblical-reference">Exodus 4:29</p>
//     <p class="js-hebrew">וַיֵּ֥לֶךְ מֹשֶׁ֖ה|וְאַהֲרֹ֑ן וַיַּ֣אַסְפ֔וּ אֶת־כׇּל־זִקְנֵ֖י בְּנֵ֥י|יִשְׂרָאֵֽל׃ </p>	
//	   <p class="js-emphasis">2 </p>
//	   <p class="js-highlight"> | 4|  |  | </p>
//     <p class="js-audio">tanakh/ex-04-29-db</p>	
//  </div>


   var dataDiv = thisDiv.nextElementSibling;
   
   var translation = dataDiv.getElementsByClassName("js-translation")[0];
   var reference = dataDiv.getElementsByClassName("js-biblical-reference")[0];
   var audioPara = dataDiv.getElementsByClassName("js-audio");
 
   var thisTable = document.createElement("table");
   if (refLeft){thisTable.classList.add("tanakh-example-table-ref-left");}
   else        {thisTable.classList.add("tanakh-example-table");}
    
   var thisRow = document.createElement("tr");
   
   if (refLeft){
	  // column 1  biblical reference
      //-----------------------------	  
      var col1 = document.createElement("td");
	  
      var span = document.createElement('span');
      span.innerHTML = reference.innerHTML;
      span.classList.add("biblical-reference");
      col1.appendChild(span);
	   
      thisRow.appendChild(col1);
	 
 	  // column 2  translation
      //-----------------------------	  
     var col2 = document.createElement("td");

     var sections = translation.innerHTML.trim().split(globalDivider1);
     for (i = 0; i < sections.length; i++) {
       var text0 = document.createTextNode(sections[i]);
       var span0 = document.createElement("span");
	    // put a border round every second block
		// these are the emphasised words
       span0.appendChild(text0);
      //span0.innerHTML = text0;
	  // if (i % 2 == 1) {span0.classList.add("emphasised-word"); }
	   if (i % 2 == 1) {span0.classList.add("green-outline"); }

	   col2.appendChild(span0);
     }
	 
     thisRow.appendChild(col2);

   }
   else {
	   
 	  // column 1  translation
      //-----------------------------	  
     var col1 = document.createElement("td");

     var sections = translation.innerHTML.trim().split(globalDivider1);
     for (i = 0; i < sections.length; i++) {
       var text0 = document.createTextNode(sections[i]);
       var span0 = document.createElement("span");
	    // put a border round every second block
		// these are the emphasised words
       span0.appendChild(text0);
      //span0.innerHTML = text0;
	  // if (i % 2 == 1) {span0.classList.add("emphasised-word"); }
	   if (i % 2 == 1) {span0.classList.add("green-outline"); }

	   col1.appendChild(span0);
     }
	   
	  // column 1  biblical reference
      //-----------------------------	  
      var br = document.createElement("br");
      col1.appendChild(br);   
      var span = document.createElement('span');
      span.innerHTML = reference.innerHTML;
      span.classList.add("biblical-reference");
     col1.appendChild(span);
	   
     thisRow.appendChild(col1);
   }	 

 	  // column 2/3  hebrew (excluding clickable audio symbol)
      //---------------------------------------------------	  
   var col23 = document.createElement("td");

   col23.appendChild(createJavascriptExampleRTLFlexbox(thisDiv,  border, false));
	   
   thisRow.appendChild(col23);
   
 	  // column 3/4  clickable audio symbol
      //----------------------------------	  
   if (audioPara.length > 0){
     var col34 = document.createElement("td");
     var audioText = audioPara[0].innerHTML.trim();
     col34.appendChild(crExtendedAudioElementsSpan(audioText));
     thisRow.appendChild(col34);
  }

	
   thisTable.appendChild(thisRow);	
   thisDiv.appendChild(thisTable);
}


    // In grammar section in Before we Start in Lessons page
	// onClick button which highlights words with specified part of speech in following text
function highlightPartOfSpeech(divId,partOfSpeech){
   var i;
   

   var thisDiv = document.getElementById(divId);
   
   // clicking a button toggles highlighting the part of speech
   // - if this part of speech is already highlighted, remove highlighting
   // - if this part of speech is not already highlighted, remove any highlighting of other part of speech
   //    and add highlighting to this part of speech

   //var colorClass = partOfSpeech + "-color";
   var newHighlightClass = "highlight-" + partOfSpeech;
//console.log("Hello from lessons_example, newhighlightClass=",newHighlightClass);
   var newJsClass = "js-" + partOfSpeech;
   var newHeading = partOfSpeech.charAt(0).toUpperCase() + partOfSpeech.slice(1) + "s";

  // var emphasisedWordClass = "emphasised-word";
  // var emphasisedWordClass = "green-outline";
  // var emphasisedWordClass = colorClass;
   
   // get name of currently highlighted part of speech (if any)
   var headingPara = thisDiv.getElementsByClassName("js-whichpart")[0];
   var currentHeading = headingPara.innerHTML.trim();
//console.log("Hello from lessons_example, currentHeading=",currentHeading);
   if (currentHeading.length > 0){
      // there is already a part of speech selected, so remove highlighting
	  // have to loop backwards cos getElementsByClassName returns live list
      var currentHighlightClass = "highlight-" +  currentHeading.charAt(0).toLowerCase() + currentHeading.slice(1,-1)	  
//console.log("Hello from lessons_example, currentHighlightClass=",currentHighlightClass);
      var currentHighlightSpans = thisDiv.getElementsByClassName(currentHighlightClass);
//console.log("Hello from lessons_example,ncurrenthighlightspans=",currentHighlightSpans.length);
      for ( i = currentHighlightSpans.length - 1; i>=0; i--){
	      currentHighlightSpans[i].classList.remove(currentHighlightClass);
	  } 
   }
   
   if (currentHeading == newHeading){
      // this part of speech is already higlighted
	  // user has clicked again, so remove highlighting (done above) and reset heading to blank
      headingPara.innerHTML = "";
	  
   } else {
	 // add highlight to selected part of speech words   
      var thisPartSpans = thisDiv.getElementsByClassName(newJsClass);
//console.log("Hello from lessons_example, nthispartspans=",thisPartSpans.length);
      for (i=0; i < thisPartSpans.length; i++){
	      thisPartSpans[i].classList.add(newHighlightClass);
	  } 
	 // reset heading  
      headingPara.innerHTML = newHeading;
	  headingPara.classList.add(newHighlightClass);
   }	   
   
   // check whether this part of speech is already highlighted
//   var alreadyHighlighted = false;  
//   var thisPartSpans = thisDiv.getElementsByClassName(jsClass);
//   var thisPartFirstSpan = thisPartSpans[0];
 //  if (thisPartFirstSpan.classList.contains(emphasisedWordClass)){ alreadyHighlighted=true;}
   
//   if (alreadyHighlighted) {
	   // remove highlighting for this part of speech
 //      for (i=0; i < thisPartSpans.length; i++){
//	      thisPartSpans[i].classList.remove(emphasisedWordClass);
//	   } 
	   // reset heading
//	   heading = "";
//   }
//   else {
       // not already highlighted, but another part of speech may be highlighted, so first remove any highlighting
//       var partsAlreadyHighlighted = thisDiv.getElementsByClassName(emphasisedWordClass);
	   
          // Loop backwards to safely handle the live collection
//       for (i = partsAlreadyHighlighted.length - 1; i >= 0; i--) {
// 	      partsAlreadyHighlighted[i].classList.remove(emphasisedWordClass);
//       }
 
       // now add highlighting to this part of speech
//       for (i=0; i < thisPartSpans.length; i++){
//	      thisPartSpans[i].classList.add(emphasisedWordClass);
//	   } 
	   
//   }

   // reset heading 
//   var headingPara = thisDiv.getElementsByClassName("js-whichpart")[0];
//   for (i=0; i < colorClasses.length; i++){
//      headingPara.classList.remove(colorClasses[i] );
//   }	  
//   headingPara.innerHTML = heading;
//   if (heading == ""){
//	   headingPara.classList.remove(emphasisedWordClass );
//   }
//   else    { 
//       headingPara.classList.add(emphasisedWordClass );
//       headingPara.classList.add(colorClass);
//    }

}



//-----------------------------------------------------------------------------------------------
// not sure that this is needed any more - where is it used??
    // use this when want to include apparent RTL in another LTR flexbox
	// if too long, entire content appear under first div
	// note that content within the div will not wrap properly, so only suitable for short hebrew content
	// use this when want to display hebrew with (optional) translations under hebrew words
	// optional audio for whole quote
	// optional audio for individual words
	// in Hebrew input, include single bet with space on either side if want a space left (for example, for [is] translation)

    // doesn't have word or character highlighting
function createJavascriptExampleFalseRTLFlexbox(thisDiv, border=true){
   var i;
   var j;
   const bet = "\u05D1";
   const mspace = "\u2003"; 
   
   const hebrewClass = "hebrew25";
	
   var dataDiv = thisDiv.nextElementSibling;

   var hebrewPara = dataDiv.getElementsByClassName("js-hebrew")[0];
   var audioPara = dataDiv.getElementsByClassName("js-audio");
   var individualAudioPara = dataDiv.getElementsByClassName("js-audio-individual");
   var translationPara = dataDiv.getElementsByClassName("js-translation-individual");
   var emphasisPara = dataDiv.getElementsByClassName("js-emphasis");
   if (audioPara.length > 0){
      var audioText = audioPara[0].innerHTML;
      var cellDiv = document.createElement("div");
	  
    //  addExtendedAudioElements(cellDiv, audioText);
	  cellDiv.appendChild(crExtendedAudioElementsSpan(audioText));

//test("hello from createJavascriptExampleRTLFlexbox");   
	  
 //     var thisSpan = document.createElement("span");   
 //    thisSpan.classList.add("start-audio");
 //     thisSpan.classList.add("soundclick");
//      thisSpan.addEventListener("click", soundclickEventListener);
//      cellDiv.appendChild(thisSpan);
   
//      var thisSpan = document.createElement("span");   
//      thisSpan.classList.add("hidden");
//      thisSpan.appendChild(document.createTextNode(audioText));
//      cellDiv.appendChild(thisSpan);
   
      //flexDiv.appendChild(cellDiv);  
   }	   
   
   var hebrewWords = hebrewPara.innerHTML.trim().split(/\s+/); //split by one or more spaces

   var anyTranslations = false;
   if (translationPara.length > 0){
	   anyTranslations = true;
	   var translations = translationPara[0].innerHTML.split(globalDivider1);
   }
   
   var anyIndividualAudio = false;
   if (individualAudioPara.length > 0){
	   anyIndividualAudio = true;
	   var audios = individualAudioPara[0].innerHTML.split(globalDivider1);
   }
    
   var anyEmphasis = false;
   if (emphasisPara.length > 0){
	   anyEmphasis = true;
	   var emphasisSpecs = emphasisPara[0].innerHTML.trim().split(/\s+/);
	   var wordEmphasised = [];
       for (i=0; i < hebrewWords.length; i++){
		  wordEmphasised[i] = false;
          for (j=0; j < emphasisSpecs.length; j++){
       		 if (Number(emphasisSpecs[j] - 1) == i){wordEmphasised[i] = true;}
		  }
	   }	   
   }
  

   var flexDiv = document.createElement("div");
 
   flexDiv.classList.add("flex-container-ltr");
   flexDiv.classList.add("flex-container-examples");
   if (border) {flexDiv.classList.add("dotted-border");}
   //for (i=0; i < hebrewWords.length; i++){
   for (i=hebrewWords.length-1; i >=0 ; i--){
//test("hello from createJavascriptExampleFlexbox,i=" + i);   
      var cellDiv = document.createElement("div");
      var thisSpan = document.createElement("span"); 
	  thisSpan.classList.add(hebrewClass);
	//  thisSpan.classList.add("vocab-word-color");
	  if (anyEmphasis){
		 // if (wordEmphasised[i]) {thisSpan.classList.add("emphasised-word");}
		  if (wordEmphasised[i]) {thisSpan.classList.add("green-outline");}
	  }	  
	  if (anyIndividualAudio) {
		  thisSpan.classList.add("soundclick");
          thisSpan.addEventListener("click", soundclickEventListener);
	  }
	  
	  if (hebrewWords[i] == bet ) {
         thisSpan.appendChild(document.createTextNode(mspace));
      } else {	
         thisSpan.appendChild(document.createTextNode(hebrewWords[i]));
	  }	 
      cellDiv.appendChild(thisSpan);
	  
	  if (anyIndividualAudio){
         var thisSpan = document.createElement("span");   
         thisSpan.classList.add("hidden");
         thisSpan.appendChild(document.createTextNode(audios[i]));
         cellDiv.appendChild(thisSpan);
	  }	  
	  
	  if (anyTranslations) {
		  var thisPara = document.createElement("p");
		  thisPara.appendChild(document.createTextNode(translations[i]));
		  cellDiv.appendChild(thisPara);
	  }	  
	  
	  flexDiv.appendChild(cellDiv);
   }
   

   if (audioPara.length > 0){
      var audioText = audioPara[0].innerHTML;
      var cellDiv = document.createElement("div");
	  
     // addExtendedAudioElements(cellDiv, audioText)
      cellDiv.appendChild(crExtendedAudioElementsSpan(audioText));
  
      flexDiv.appendChild(cellDiv);  
   }
   
   thisDiv.appendChild(flexDiv);

}


// end