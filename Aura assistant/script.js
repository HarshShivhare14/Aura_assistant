const btn = document.querySelector("#btn");
const content = document.querySelector("#content");
const voice = document.querySelector("#voice");

// 🔒 Authentication system
let isUnlocked = false;  
const voicePassword = "unlock aura";  // your passphrase

// Gemini API Configuration
const GEMINI_API_KEY = "AIzaSyDtssxlN9k1gdpxmHgKkHUL3re98OqEvIk";
const GEMINI_API_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${GEMINI_API_KEY}`;

// Function to query Gemini AI
async function queryGeminiAI(message) {
    try {
        const response = await fetch(GEMINI_API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                contents: [{
                    parts: [{
                        text: `You are AURA, a helpful voice assistant. Please provide a concise and friendly response to: "${message}". Keep your response under 100 words and make it conversational.`
                    }]
                }],
                generationConfig: {
                    temperature: 0.7,
                    topK: 40,
                    topP: 0.95,
                    maxOutputTokens: 150,
                }
            })
        });

        if (!response.ok) {
            throw new Error(`API request failed: ${response.status}`);
        }

        const data = await response.json();
        
        if (data.candidates && data.candidates[0] && data.candidates[0].content) {
            const aiResponse = data.candidates[0].content.parts[0].text;
            return aiResponse;
        } else {
            throw new Error('Invalid response structure');
        }
    } catch (error) {
        console.error('Gemini API Error:', error);
        return `I'm sorry, I couldn't process that request. Let me search for "${message}" instead.`;
    }
}

// to make assistance speak
function speak(text){
    let text_speak = new SpeechSynthesisUtterance(text);
    text_speak.rate = 1;
    text_speak.pitch = 1;
    text_speak.volume = 1;
    text_speak.lang = 'en-GB'; // or 'hi-GB' for Hindi
    window.speechSynthesis.speak(text_speak);
}

// to wish based on time
function wishMe(){
    let day = new Date();
    let hrs = day.getHours();
    
    if(hrs >= 3 && hrs < 12){
        speak("Good morning, please unlock me to continue.");
    }
    else if(hrs >= 12 && hrs < 18){
        speak("Good afternoon, please unlock me to continue.");
    }
    else{
        speak("Good evening, please unlock me to continue.");
    }
}

// on every load of the window it will call wishMe function
window.addEventListener('load', () => {
    wishMe();
})

// speech recognition setup
let speechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
let recognition = new speechRecognition();

recognition.onresult = (event) => {
    let currentIndex = event.resultIndex;
    let transcript = event.results[currentIndex][0].transcript;
    content.innerText = transcript;

    setTimeout(() => {
        content.innerText = 'Click here to talk to me';
    }, 3000);

    takeCommand(transcript.toLowerCase());
}

// start recognition on button click
btn.addEventListener("click", () => {
    recognition.start();
    btn.style.display = 'none';
    voice.style.display = 'block';
})

function takeCommand(message){
    btn.style.display = 'flex';
    voice.style.display = 'none';

    // 🔒 Lock/Unlock system
    if(!isUnlocked){
        if(message.includes(voicePassword)){  
            speak("Access granted. You are now unlocked.");
            isUnlocked = true;
        } else {
            speak("Sorry, I am locked. Say your voice password to continue.");
        }
        return; // stop here if still locked
    }

    // ✅ Normal assistant commands (only if unlocked)
    if(message.includes("hello")){
        speak("Hello sir, how can I help you?");
    }
    else if(message.includes("who are you") || message.includes("hu r u")){
        speak("I am a Virtual Assistant, created by Harsh shivhare.");
    }
    else if(message.includes("open youtube")){
        speak("Opening Youtube...");
        window.open("https://www.youtube.com/");
    }
    else if(message.includes("open instagram")){
        speak("Opening Instagram...");
        window.open("https://www.instagram.com/");
    }
    else if(message.includes("open google")){
        speak("Opening Google...");
        window.open("https://www.google.com/");
    }
    else if(message.includes("open chatgpt")){
        speak("Opening ChatGPT...");
        window.open("https://chatgpt.com/");
    }
    else if(message.includes("open tryhackme")){
        speak("Opening TryHackMe...");
        window.open("https://tryhackme.com/");
    }
    else if(message.includes("open ctftime")){
        speak("Opening CTFtime...");
        window.open("https://ctftime.org/");
    }
    else if(message.includes("open calculator")){
        speak("Opening Calculator...");
        window.open("calculator://");
    }
    else if(message.includes("open whatsapp")){
        speak("Opening WhatsApp...");
        window.open("whatsapp://");
    }
    else if(message.includes("tell me time")){
        let time = new Date().toLocaleString(undefined, {hour:"numeric", minute:"numeric"});
        speak(time);
    }
    else if(message.includes("tell me date")){
        let date = new Date().toLocaleString(undefined, {day:"numeric", month:"short"});
        speak(date);
    }
    else if(message.includes("lock aura")){  
        speak("System locked again.");
        isUnlocked = false;
    }
    
//------------------------------------------------------------------------------------------>>>>>>>
    
    // Social Media Commands
    else if(message.includes("open facebook")){
        speak("Opening Facebook...");
        window.open("https://www.facebook.com/", "_blank");
    }
    else if(message.includes("open twitter")){
        speak("Opening Twitter...");
        window.open("https://twitter.com/", "_blank");
    }
    else if(message.includes("open linkedin")){
        speak("Opening LinkedIn...");
        window.open("https://www.linkedin.com/", "_blank");
    }
    else if(message.includes("open telegram")){
        speak("Opening Telegram Web...");
        window.open("https://web.telegram.org/", "_blank");
    }
    else if(message.includes("open discord")){
        speak("Opening Discord...");
        window.open("https://discord.com/app", "_blank");
    }
    else if(message.includes("open reddit")){
        speak("Opening Reddit...");
        window.open("https://www.reddit.com/", "_blank");
    }

    // Entertainment Commands
    else if(message.includes("open netflix")){
        speak("Opening Netflix...");
        window.open("https://www.netflix.com/", "_blank");
    }
    else if(message.includes("open spotify")){
        speak("Opening Spotify...");
        window.open("https://open.spotify.com/", "_blank");
    }
    else if(message.includes("open amazon prime")){
        speak("Opening Amazon Prime Video...");
        window.open("https://www.primevideo.com/", "_blank");
    }
    else if(message.includes("open disney plus")){
        speak("Opening Disney Plus...");
        window.open("https://www.disneyplus.com/", "_blank");
    }
    else if(message.includes("open twitch")){
        speak("Opening Twitch...");
        window.open("https://www.twitch.tv/", "_blank");
    }

    // Education & Learning Commands
    else if(message.includes("open coursera")){
        speak("Opening Coursera...");
        window.open("https://www.coursera.org/", "_blank");
    }
    else if(message.includes("open udemy")){
        speak("Opening Udemy...");
        window.open("https://www.udemy.com/", "_blank");
    }
    else if(message.includes("open khan academy")){
        speak("Opening Khan Academy...");
        window.open("https://www.khanacademy.org/", "_blank");
    }
    else if(message.includes("open edx")){
        speak("Opening edX...");
        window.open("https://www.edx.org/", "_blank");
    }
    else if(message.includes("open wikipedia")){
        speak("Opening Wikipedia...");
        window.open("https://www.wikipedia.org/", "_blank");
    }

    // Development & Tech Commands
    else if(message.includes("open github")){
        speak("Opening GitHub...");
        window.open("https://github.com/", "_blank");
    }
    else if(message.includes("open stackoverflow")){
        speak("Opening Stack Overflow...");
        window.open("https://stackoverflow.com/", "_blank");
    }
    else if(message.includes("open codepen")){
        speak("Opening CodePen...");
        window.open("https://codepen.io/", "_blank");
    }
    else if(message.includes("open replit")){
        speak("Opening Replit...");
        window.open("https://replit.com/", "_blank");
    }
    else if(message.includes("open claude")){
        speak("Opening Claude AI...");
        window.open("https://claude.ai/", "_blank");
    }

    // Cybersecurity Commands
    else if(message.includes("open hackthebox")){
        speak("Opening Hack The Box...");
        window.open("https://www.hackthebox.com/", "_blank");
    }
    else if(message.includes("open vulnhub")){
        speak("Opening VulnHub...");
        window.open("https://www.vulnhub.com/", "_blank");
    }
    else if(message.includes("open portswigger")){
        speak("Opening PortSwigger Web Security Academy...");
        window.open("https://portswigger.net/web-security", "_blank");
    }

    // E-commerce Commands
    else if(message.includes("open amazon")){
        speak("Opening Amazon...");
        window.open("https://www.amazon.com/", "_blank");
    }
    else if(message.includes("open flipkart")){
        speak("Opening Flipkart...");
        window.open("https://www.flipkart.com/", "_blank");
    }
    else if(message.includes("open ebay")){
        speak("Opening eBay...");
        window.open("https://www.ebay.com/", "_blank");
    }

    // Email Commands
    else if(message.includes("open gmail")){
        speak("Opening Gmail...");
        window.open("https://mail.google.com/", "_blank");
    }
    else if(message.includes("open yahoo mail")){
        speak("Opening Yahoo Mail...");
        window.open("https://mail.yahoo.com/", "_blank");
    }

    // Cloud Storage Commands
    else if(message.includes("open google drive")){
        speak("Opening Google Drive...");
        window.open("https://drive.google.com/", "_blank");
    }
    else if(message.includes("open dropbox")){
        speak("Opening Dropbox...");
        window.open("https://www.dropbox.com/", "_blank");
    }
    else if(message.includes("open onedrive")){
        speak("Opening OneDrive...");
        window.open("https://onedrive.live.com/", "_blank");
    }

    // Maps & Travel Commands
    else if(message.includes("open google maps")){
        speak("Opening Google Maps...");
        window.open("https://maps.google.com/", "_blank");
    }
    else if(message.includes("open booking")){
        speak("Opening Booking.com...");
        window.open("https://www.booking.com/", "_blank");
    }
    else if(message.includes("open airbnb")){
        speak("Opening Airbnb...");
        window.open("https://www.airbnb.com/", "_blank");
    }

    //----------------------------------------------------------------------------------->>>
    //100 studies realted commands
    // 🎓 Study & Academic Tools
    else if(message.includes("open notes sharing")){
        speak("Opening Notes Sharing Platform...");
        window.open("https://onenote.com/");
    }
    else if(message.includes("open assignment submission")){
        speak("Opening Assignment Submission System...");
        window.open("https://classroom.google.com/");
    }
    else if(message.includes("open timetable")){
        speak("Opening Timetable Manager...");
        window.open("https://calendar.google.com/");
    }
    else if(message.includes("open virtual lab")){
        speak("Opening Virtual Lab...");
        window.open("https://www.vlab.co.in/");
    }
    else if(message.includes("open attendance system")){
        speak("Opening Attendance Manager...");
        window.open("https://myattendance.com/");
    }
    else if(message.includes("open e library")){
        speak("Opening E-Library...");
        window.open("https://archive.org/");
    }
    else if(message.includes("open quiz generator")){
        speak("Opening Quiz Generator...");
        window.open("https://kahoot.com/");
    }
    else if(message.includes("open plagiarism checker")){
        speak("Opening Plagiarism Checker...");
        window.open("https://www.grammarly.com/plagiarism-checker");
    }
    else if(message.includes("open flashcards")){
        speak("Opening Flashcards App...");
        window.open("https://quizlet.com/");
    }
    else if(message.includes("open gpa calculator")){
        speak("Opening GPA Calculator...");
        window.open("https://gpacalculator.net/");
    }

    // 💻 Coding & Developer Tools
    else if(message.includes("open code editor")){
        speak("Opening Online Code Editor...");
        window.open("https://replit.com/");
    }
    else if(message.includes("open compiler")){
        speak("Opening Online Compiler...");
        window.open("https://www.onlinegdb.com/");
    }
    else if(message.includes("open github analyzer")){
        speak("Opening GitHub Analyzer...");
        window.open("https://gitlogs.com/");
    }
    else if(message.includes("open api tester")){
        speak("Opening API Testing Tool...");
        window.open("https://www.postman.com/");
    }
    else if(message.includes("open coding contest")){
        speak("Opening Coding Contest Platform...");
        window.open("https://codeforces.com/");
    }
    else if(message.includes("open debugger")){
        speak("Opening Debugger Tool...");
        window.open("https://pythontutor.com/");
    }
    else if(message.includes("open regex tester")){
        speak("Opening Regex Tester...");
        window.open("https://regex101.com/");
    }
    else if(message.includes("open json formatter")){
        speak("Opening JSON Formatter...");
        window.open("https://jsonformatter.org/");
    }
    else if(message.includes("open dsa visualizer")){
        speak("Opening Data Structures Visualizer...");
        window.open("https://visualgo.net/");
    }
    else if(message.includes("open sql simulator")){
        speak("Opening SQL Simulator...");
        window.open("https://sqliteonline.com/");
    }

    // 📊 Productivity & Project Management
    else if(message.includes("open kanban board")){
        speak("Opening Kanban Board...");
        window.open("https://trello.com/");
    }
    else if(message.includes("open task tracker")){
        speak("Opening Task Tracker...");
        window.open("https://todoist.com/");
    }
    else if(message.includes("open whiteboard")){
        speak("Opening Whiteboard...");
        window.open("https://miro.com/");
    }
    else if(message.includes("open research tracker")){
        speak("Opening Research Tracker...");
        window.open("https://notion.so/");
    }
    else if(message.includes("open habit tracker")){
        speak("Opening Habit Tracker...");
        window.open("https://habitica.com/");
    }

    // 🤖 AI/ML Integrated Apps
    else if(message.includes("open ai chatbot")){
        speak("Opening AI Chatbot...");
        window.open("https://chat.openai.com/");
    }
    else if(message.includes("open handwriting to text")){
        speak("Opening Handwriting Converter...");
        window.open("https://www.onlineocr.net/");
    }
    else if(message.includes("open resume analyzer")){
        speak("Opening Resume Analyzer...");
        window.open("https://resumeworded.com/");
    }
    else if(message.includes("open bug predictor")){
        speak("Opening Bug Prediction Tool...");
        window.open("https://sonarqube.org/");
    }
    else if(message.includes("open question generator")){
        speak("Opening Question Generator...");
        window.open("https://quillionz.com/");
    }

    // 🔒 Cybersecurity & Networking
    else if(message.includes("open password manager")){
        speak("Opening Password Manager...");
        window.open("https://lastpass.com/");
    }
    else if(message.includes("open encrypted chat")){
        speak("Opening Encrypted Chat...");
        window.open("https://signal.org/");
    }
    else if(message.includes("open vulnerability scanner")){
        speak("Opening Vulnerability Scanner...");
        window.open("https://www.openvas.org/");
    }
    else if(message.includes("open cryptography")){
        speak("Opening Cryptography Playground...");
        window.open("https://cryptii.com/");
    }

    // 📱 College Social & Utility
    else if(message.includes("open event manager")){
        speak("Opening College Event Manager...");
        window.open("https://eventbrite.com/");
    }
    else if(message.includes("open hostel manager")){
        speak("Opening Hostel Management...");
        window.open("https://hostelmanagement.com/");
    }
    else if(message.includes("open marketplace")){
        speak("Opening College Marketplace...");
        window.open("https://olx.in/");
    }
    else if(message.includes("open placement portal")){
        speak("Opening Placement Portal...");
        window.open("https://internshala.com/");
    }
    else if(message.includes("open alumni network")){
        speak("Opening Alumni Network...");
        window.open("https://linkedin.com/");
    }

    // 📈 Data Science & Visualization
    else if(message.includes("open dashboard")){
        speak("Opening Dashboard...");
        window.open("https://tableau.com/");
    }
    else if(message.includes("open web scraper")){
        speak("Opening Web Scraper...");
        window.open("https://apify.com/");
    }
    else if(message.includes("open weather data")){
        speak("Opening Weather Data...");
        window.open("https://openweathermap.org/");
    }
    else if(message.includes("open covid tracker")){
        speak("Opening COVID Tracker...");
        window.open("https://www.worldometers.info/coronavirus/");
    }

    // 🎮 Fun + Coding Practice
    else if(message.includes("open puzzle game")){
        speak("Opening Puzzle Game...");
        window.open("https://www.puzzle-english.com/");
    }
    else if(message.includes("open typing test")){
        speak("Opening Typing Speed Test...");
        window.open("https://10fastfingers.com/");
    }
    else if(message.includes("open hackathon")){
        speak("Opening Hackathon Platform...");
        window.open("https://devpost.com/");
    }
    else if(message.includes("open sudoku")){
        speak("Opening Sudoku Solver...");
        window.open("https://sudoku.com/");
    }
    else if(message.includes("open code golf")){
        speak("Opening Code Golf Challenge...");
        window.open("https://code.golf/");
    }

    //----------------------------------------------------------------------------->>>
    //ALL payments related commands
    // 💳 Payment Apps
    else if(message.includes("open paytm")){
        speak("Opening Paytm...");
        window.open("https://paytm.com/");
    }
    else if(message.includes("open phonepe")){
        speak("Opening PhonePe...");
        window.open("https://www.phonepe.com/");
    }
    else if(message.includes("open google pay")){
        speak("Opening Google Pay...");
        window.open("https://pay.google.com/");
    }
    else if(message.includes("open amazon pay")){
        speak("Opening Amazon Pay...");
        window.open("https://www.amazon.in/amazonpay");
    }
    else if(message.includes("open paypal")){
        speak("Opening PayPal...");
        window.open("https://www.paypal.com/");
    }
    else if(message.includes("open stripe")){
        speak("Opening Stripe...");
        window.open("https://stripe.com/");
    }
    else if(message.includes("open razorpay")){
        speak("Opening Razorpay...");
        window.open("https://razorpay.com/");
    }
    else if(message.includes("open phonepe business")){
        speak("Opening PhonePe Business...");
        window.open("https://business.phonepe.com/");
    }
    else if(message.includes("open gpay business")){
        speak("Opening Google Pay Business...");
        window.open("https://pay.google.com/business/");
    }
    else if(message.includes("open cashfree")){
        speak("Opening Cashfree Payments...");
        window.open("https://cashfree.com/");
    }
    else if(message.includes("open mobikwik")){
        speak("Opening MobiKwik...");
        window.open("https://www.mobikwik.com/");
    }
    else if(message.includes("open freecharge")){
        speak("Opening FreeCharge...");
        window.open("https://www.freecharge.in/");
    }
    else if(message.includes("open skrill")){
        speak("Opening Skrill...");
        window.open("https://www.skrill.com/");
    }
    else if(message.includes("open wise")){
        speak("Opening Wise...");
        window.open("https://wise.com/");
    }
    else if(message.includes("open bhim")){
        speak("Opening BHIM UPI...");
        window.open("https://www.bhimupi.org.in/");
    }

    // ----------------------------------------------------------------->
    //-------------camera and photo related commands
    // 📸 Camera & Photo/Video Apps
    else if(message.includes("open camera")){
        speak("Opening Camera...");
        window.open("https://webcamera.io/");
    }
    else if(message.includes("open selfie camera")){
        speak("Opening Selfie Camera...");
        window.open("https://www.pixect.com/");
    }
    else if(message.includes("open webcam test")){
        speak("Opening Webcam Test...");
        window.open("https://webcamtests.com/");
    }
    else if(message.includes("open photo booth")){
        speak("Opening Online Photo Booth...");
        window.open("https://www.cameroid.com/");
    }
    else if(message.includes("open snapshot")){
        speak("Opening Snapshot Camera...");
        window.open("https://snapshotcamera.org/");
    }
    else if(message.includes("open insta camera")){
        speak("Opening Instagram Camera...");
        window.open("https://www.instagram.com/");
    }
    else if(message.includes("open snapchat")){
        speak("Opening Snapchat...");
        window.open("https://web.snapchat.com/");
    }
    else if(message.includes("open zoom camera")){
        speak("Opening Zoom Camera...");
        window.open("https://zoom.us/");
    }
    else if(message.includes("open google meet camera")){
        speak("Opening Google Meet...");
        window.open("https://meet.google.com/");
    }
    else if(message.includes("open ms teams camera")){
        speak("Opening Microsoft Teams...");
        window.open("https://teams.microsoft.com/");
    }
    else if(message.includes("open facetime")){
        speak("Opening FaceTime...");
        window.open("https://facetime.apple.com/");
    }
    else if(message.includes("open video recorder")){
        speak("Opening Online Video Recorder...");
        window.open("https://www.webcamera.io/video-recorder");
    }
    else if(message.includes("open photo editor")){
        speak("Opening Photo Editor...");
        window.open("https://pixlr.com/");
    }
    else if(message.includes("open canva")){
        speak("Opening Canva...");
        window.open("https://www.canva.com/");
    }
    else if(message.includes("open fotor")){
        speak("Opening Fotor...");
        window.open("https://www.fotor.com/");
    }
    else if(message.includes("open photoshop")){
        speak("Opening Photoshop Web...");
        window.open("https://www.adobe.com/express/");
    }
    else if(message.includes("open lightroom")){
        speak("Opening Lightroom...");
        window.open("https://lightroom.adobe.com/");
    }

    // ------------------------------------------------------------------------------------->
    //-------------news related commands
    // 📰 News Apps & Websites
    else if(message.includes("open bbc news")){
        speak("Opening BBC News...");
        window.open("https://www.bbc.com/news");
    }
    else if(message.includes("open cnn news")){
        speak("Opening CNN News...");
        window.open("https://edition.cnn.com/");
    }
    else if(message.includes("open al jazeera")){
        speak("Opening Al Jazeera...");
        window.open("https://www.aljazeera.com/");
    }
    else if(message.includes("open the guardian")){
        speak("Opening The Guardian...");
        window.open("https://www.theguardian.com/international");
    }
    else if(message.includes("open new york times")){
        speak("Opening The New York Times...");
        window.open("https://www.nytimes.com/");
    }
    else if(message.includes("open washington post")){
        speak("Opening The Washington Post...");
        window.open("https://www.washingtonpost.com/");
    }
    else if(message.includes("open reuters")){
        speak("Opening Reuters...");
        window.open("https://www.reuters.com/");
    }
    else if(message.includes("open bloomberg")){
        speak("Opening Bloomberg...");
        window.open("https://www.bloomberg.com/");
    }
    else if(message.includes("open forbes")){
        speak("Opening Forbes...");
        window.open("https://www.forbes.com/");
    }
    else if(message.includes("open business insider")){
        speak("Opening Business Insider...");
        window.open("https://www.businessinsider.com/");
    }
    else if(message.includes("open india today")){
        speak("Opening India Today...");
        window.open("https://www.indiatoday.in/");
    }
    else if(message.includes("open ndtv news")){
        speak("Opening NDTV News...");
        window.open("https://www.ndtv.com/");
    }
    else if(message.includes("open times of india")){
        speak("Opening Times of India...");
        window.open("https://timesofindia.indiatimes.com/");
    }
    else if(message.includes("open hindustan times")){
        speak("Opening Hindustan Times...");
        window.open("https://www.hindustantimes.com/");
    }
    else if(message.includes("open indian express")){
        speak("Opening The Indian Express...");
        window.open("https://indianexpress.com/");
    }
    else if(message.includes("open the hindu")){
        speak("Opening The Hindu...");
        window.open("https://www.thehindu.com/");
    }
    else if(message.includes("open moneycontrol")){
        speak("Opening MoneyControl News...");
        window.open("https://www.moneycontrol.com/");
    }
    else if(message.includes("open techcrunch")){
        speak("Opening TechCrunch...");
        window.open("https://techcrunch.com/");
    }
    else if(message.includes("open wired")){
        speak("Opening Wired News...");
        window.open("https://www.wired.com/");
    }
    else if(message.includes("open hacker news")){
        speak("Opening Hacker News...");
        window.open("https://news.ycombinator.com/");
    }

    // ------------------------------------------------------------------------------------------->>
    // --------------------->>>coading platform------------------------->>
    else if(message.includes("open leetcode")){
        speak("Opening LeetCode...");
        window.open("https://leetcode.com/");
    }
    else if(message.includes("open geeksforgeeks")){
        speak("Opening GeeksforGeeks...");
        window.open("https://www.geeksforgeeks.org/");
    }
    else if(message.includes("open hackerrank")){
        speak("Opening HackerRank...");
        window.open("https://www.hackerrank.com/");
    }
    else if(message.includes("open codechef")){
        speak("Opening CodeChef...");
        window.open("https://www.codechef.com/");
    }
    else if(message.includes("open interviewbit")){
        speak("Opening InterviewBit...");
        window.open("https://www.interviewbit.com/");
    }
    else if(message.includes("open exercism")){
        speak("Opening Exercism...");
        window.open("https://exercism.org/", "_blank");
    }
    else if(message.includes("open spoj")){
        speak("Opening SPOJ...");
        window.open("https://www.spoj.com/", "_blank");
    }
    else if(message.includes("open kaggle")){
        speak("Opening Kaggle...");
        window.open("https://www.kaggle.com/", "_blank");
    }

    //------------------------------------------------------------------------------------------>>>>>
    //--------------------coading tutorial related commands----------------->>
    // 📚 Coding Tutorial Platforms
    else if(message.includes("open w3schools")){
        speak("Opening W3Schools...");
        window.open("https://www.w3schools.com/", "_blank");
    }
    else if(message.includes("open tutorialspoint")){
        speak("Opening TutorialsPoint...");
        window.open("https://www.tutorialspoint.com/", "_blank");
    }
    else if(message.includes("open javatpoint")){
        speak("Opening JavaTpoint...");
        window.open("https://www.javatpoint.com/", "_blank");
    }
    else if(message.includes("open freecodecamp")){
        speak("Opening freeCodeCamp...");
        window.open("https://www.freecodecamp.org/", "_blank");
    }
    else if(message.includes("open programiz")){
        speak("Opening Programiz...");
        window.open("https://www.programiz.com/", "_blank");
    }
    else if(message.includes("open codecademy")){
        speak("Opening Codecademy...");
        window.open("https://www.codecademy.com/", "_blank");
    }
    else if(message.includes("open sololearn")){
        speak("Opening SoloLearn...");
        window.open("https://www.sololearn.com/", "_blank");
    }
    else if(message.includes("open codewithharry")){
        speak("Opening CodeWithHarry...");
        window.open("https://www.codewithharry.com/", "_blank");
    }
    else if(message.includes("open great learning")){
        speak("Opening Great Learning...");
        window.open("https://www.mygreatlearning.com/", "_blank");
    }
    else if(message.includes("open simplilearn")){
        speak("Opening Simplilearn...");
        window.open("https://www.simplilearn.com/", "_blank");
    }
    else if(message.includes("open coding ninjas")){
        speak("Opening Coding Ninjas...");
        window.open("https://www.codingninjas.com/", "_blank");
    }
    else if(message.includes("open scaler")){
        speak("Opening Scaler Academy...");
        window.open("https://www.scaler.com/", "_blank");
    }
    else if(message.includes("open codeacademy") || message.includes("open code academy")){
        speak("Opening Codecademy...");
        window.open("https://www.codecademy.com/", "_blank");
    }
    // ------------------------------------------------------------------------------>
    //-------------government related commands------------------>
    // National exam bodies & recruitment
else if(message.includes("open upsc")){
    speak("Opening UPSC...");
    window.open("https://www.upsc.gov.in/", "_blank");
}
else if(message.includes("open ssc")){
    speak("Opening SSC...");
    window.open("https://ssc.nic.in/", "_blank");
}
else if(message.includes("open nta")){
    speak("Opening NTA...");
    window.open("https://www.nta.ac.in/", "_blank");
}
else if(message.includes("open ibps")){
    speak("Opening IBPS...");
    window.open("https://www.ibps.in/", "_blank");
}
else if(message.includes("open sbi careers") || message.includes("open sbi")){
    speak("Opening SBI careers...");
    window.open("https://www.sbi.co.in/web/careers", "_blank");
}
else if(message.includes("open rbi")){
    speak("Opening Reserve Bank of India...");
    window.open("https://www.rbi.org.in/", "_blank");
}
else if(message.includes("open railway recruitment") || message.includes("open rrb")){
    speak("Opening Railway Recruitment...");
    window.open("https://www.indianrailways.gov.in/", "_blank");
}
else if(message.includes("open staff selection") || message.includes("open ssc result")){
    speak("Opening SSC result page...");
    window.open("https://ssc.nic.in/", "_blank");
}

// Bank & insurance recruitment portals
else if(message.includes("open ibps result") || message.includes("open ibps careers")){
    speak("Opening IBPS...");
    window.open("https://www.ibps.in/", "_blank");
}
else if(message.includes("open nabard")){
    speak("Opening NABARD...");
    window.open("https://www.nabard.org/", "_blank");
}
else if(message.includes("open rbi recruitment")){
    speak("Opening RBI recruitment...");
    window.open("https://www.rbi.org.in/", "_blank");
}

// National/state public service commissions (examples)
else if(message.includes("open tnpsc")){
    speak("Opening TNPSC...");
    window.open("https://www.tnpsc.gov.in/", "_blank");
}
else if(message.includes("open mpsc")){
    speak("Opening MPSC...");
    window.open("https://mpsc.gov.in/", "_blank");
}
else if(message.includes("open kpsc")){
    speak("Opening KPSC...");
    window.open("https://kpsc.kar.nic.in/", "_blank");
}
else if(message.includes("open uppsc")){
    speak("Opening UPPSC...");
    window.open("http://uppsc.up.nic.in/", "_blank");
}
else if(message.includes("open apssc") || message.includes("open appsc") || message.includes("open apsc")){
    speak("Opening APPSC...");
    window.open("https://psc.ap.gov.in/", "_blank");
}
else if(message.includes("open bpsc")){
    speak("Opening BPSC...");
    window.open("http://www.bpsc.bih.nic.in/", "_blank");
}

// Teaching / NET / university exams
else if(message.includes("open ugc net") || message.includes("open ugcnet")){
    speak("Opening UGC NET / NTA...");
    window.open("https://www.ugcnet.nta.nic.in/", "_blank");
}
else if(message.includes("open cbse") || message.includes("open cbse exam")){
    speak("Opening CBSE...");
    window.open("https://www.cbse.gov.in/", "_blank");
}

// Common government-job portals & result trackers
else if(message.includes("open sarkari result") || message.includes("open sarkariresult")){
    speak("Opening Sarkari Result...");
    window.open("https://www.sarkariresult.com/", "_blank");
}
else if(message.includes("open employment news")){
    speak("Opening Employment News...");
    window.open("https://www.employmentnews.gov.in/", "_blank");
}
else if(message.includes("open national career service") || message.includes("open ncs")){
    speak("Opening National Career Service...");
    window.open("https://www.ncs.gov.in/", "_blank");
}

// Popular exam-prep platforms / apps
else if(message.includes("open unacademy")){
    speak("Opening Unacademy...");
    window.open("https://unacademy.com/", "_blank");
}
else if(message.includes("open byjus") || message.includes("open byjus exam prep")){
    speak("Opening BYJU'S Exam Prep...");
    window.open("https://byjus.com/", "_blank");
}
else if(message.includes("open adda247")){
    speak("Opening Adda247...");
    window.open("https://www.adda247.com/", "_blank");
}
else if(message.includes("open testbook")){
    speak("Opening Testbook...");
    window.open("https://testbook.com/", "_blank");
}
else if(message.includes("open oliveboard")){
    speak("Opening Oliveboard...");
    window.open("https://www.oliveboard.in/", "_blank");
}
else if(message.includes("open gradeup") || message.includes("open exam prep")){
    speak("Opening Gradeup / BYJU'S Exam Prep...");
    window.open("https://byjus.com/gradeup/", "_blank");
}
else if(message.includes("open career power") || message.includes("open careerpower")){
    speak("Opening Career Power...");
    window.open("https://careerpower.in/", "_blank");
}
else if(message.includes("open jagran josh") || message.includes("open jagranjosh")){
    speak("Opening Jagran Josh...");
    window.open("https://www.jagranjosh.com/", "_blank");
}
else if(message.includes("open indiabix")){
    speak("Opening IndiaBIX...");
    window.open("https://www.indiabix.com/", "_blank");
}

// State-level recruitment / teacher / defence examples
else if(message.includes("open dsssb")){
    speak("Opening DSSSB...");
    window.open("https://dsssb.delhi.gov.in/", "_blank");
}
else if(message.includes("open ssc je") || message.includes("open ssc je exam")){
    speak("Opening SSC JE pages...");
    window.open("https://ssc.nic.in/", "_blank");
}
else if(message.includes("open nda") || message.includes("open upsc nda")){
    speak("Opening NDA / UPSC...");
    window.open("https://www.upsc.gov.in/", "_blank");
}
else if(message.includes("open indian navy recruitment") || message.includes("open navy recruitment")){
    speak("Opening Indian Navy...");
    window.open("https://www.joinindiannavy.gov.in/", "_blank");
}
else if(message.includes("open join army") || message.includes("open indian army recruitment")){
    speak("Opening Indian Army recruitment...");
    window.open("https://www.joinindianarmy.nic.in/", "_blank");
}

// GATE
else if(message.includes("open gate") || message.includes("open iit gate")){
    speak("Opening GATE official website...");
    window.open("https://gate.iitkgp.ac.in/", "_blank");
}

// NTA main site
else if(message.includes("open nta") || message.includes("open national testing agency")){
    speak("Opening NTA...");
    window.open("https://www.nta.ac.in/", "_blank");
}

// NEET (through NTA)
else if(message.includes("open neet") || message.includes("open nta neet")){
    speak("Opening NEET official portal...");
    window.open("https://neet.nta.nic.in/", "_blank");
}
// ------------------------------------------------------------------------------->

    // 🤖 GEMINI AI FALLBACK - This handles all unrecognized commands
    else {
        // No predefined command matched - use Gemini AI to respond intelligently
        queryGeminiAI(message).then(aiResponse => {
            speak(aiResponse);
        }).catch(error => {
            console.error('Gemini API Error:', error);
            // If AI fails, fall back to Google search
            speak(`Let me search for "${message}" on Google for you.`);
            window.open(`https://www.google.com/search?q=${encodeURIComponent(message)}`, "_blank");
        });
    }
}