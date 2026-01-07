const audioPlayer = document.getElementById("audioPlayer");
const audioSource = document.getElementById("audioSource");
const audioNumber = document.getElementById("audioNumber");
const audioScript = document.getElementById("audioScript");
const scriptDetails = document.getElementById("scriptDetails");

const prevAudioBtn = document.getElementById("prevAudioBtn");
const nextAudioBtn = document.getElementById("nextAudioBtn");

const sentenceEl = document.getElementById("sentence");
const counterEl = document.getElementById("counter");

const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const speakBtn = document.getElementById("speakBtn");

const rateControl = document.getElementById("rateControl");
const rateValue = document.getElementById("rateValue");

const audioFiles = [  
    {
        src: "hobbies_belong_to.mp3",
        script: "hobbies_belong_to."
    },
    {
        src: "what are you interested in.mp3",
        script: "What are you interested in?"
    },
    {
        src: "soccer.mp3",
        script: "socce."
   },
   {
        src: "good at.mp3",
        script: "good at."
   },

];

let currentAudioIndex = 0;

function updateAudio( autoPlay = false) {
    const audio = audioFiles[currentAudioIndex];
    audioSource.src = audio.src;
    audioPlayer.load();
    audioScript.innerText = audio.script;
    audioNumber.innerText =
        (currentAudioIndex + 1) + " / " + audioFiles.length;
    prevAudioBtn.disabled = currentAudioIndex === 0;
    nextAudioBtn.disabled = currentAudioIndex === audioFiles.length - 1;
    if(autoPlay){
        audioPlayer.play();
    }
}

prevAudioBtn.onclick = () => {
    if (currentAudioIndex > 0) {
        currentAudioIndex--;
        scriptDetails.open = false;
        updateAudio(true);
    }
};
nextAudioBtn.onclick = () => {
    if (currentAudioIndex < audioFiles.length - 1) {
        currentAudioIndex++;
        scriptDetails.open = false;
        updateAudio(true);
    }
};

const sentences = [
    "Hobbies means.",
    "Activities - you do them becuase you like them.",   
    "Belong to means.",
    "to be a member of a group." ,
    "Club means.",
    " a group of people - they meet and do things together.",
    "Interested in means.",
    "Enjoying an activity or a topic.",
    "Collect means.",
    "To get and keep many things because you like them.",
    "Good at means.",
    "Can do something well.",
    "Hobby means.",
    "an activity - you do it becuase you like it.",    
    "Team means.",
    "A group of people - they play a sport or a game together.",    
];
let currentIndex = 0;
let speechRate = 1;

function updateSentence() {
    sentenceEl.innerText = sentences[currentIndex];
    counterEl.innerText =
        (currentIndex + 1) + " of " + sentences.length;
    prevBtn.disabled = currentIndex === 0;
    nextBtn.disabled = currentIndex === sentences.length - 1;
}

prevBtn.onclick = () => {
    if (currentIndex > 0) {
        currentIndex--;
        updateSentence();
        speakCurrentSentence();
    }
};

nextBtn.onclick = () => {
    if (currentIndex < sentences.length - 1) {
        currentIndex++;
        updateSentence();
        speakCurrentSentence();
    }
};
speakBtn.onclick =speakCurrentSentence;
//speakBtn.onclick = () => {
   // window.speechSynthesis.cancel();
   // const utterance = new SpeechSynthesisUtterance(sentences[currentIndex]);
   // utterance.rate = speechRate;
  //  window.speechSynthesis.speak(utterance);
//};

rateControl.oninput = () => {
    speechRate = parseFloat(rateControl.value);
    rateValue.innerText = speechRate;
};
function speakCurrentSentence() {
    // Stop any speech in progress .  // Stop audio if playing
    audioPlayer.pause();
    window.speechSynthesis.cancel();
    // Create utterance
    const utterance = new SpeechSynthesisUtterance(sentences[currentIndex]);
    utterance.rate = speechRate;
    // Speak
    window.speechSynthesis.speak(utterance);
};
updateSentence();
updateAudio();
