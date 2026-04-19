// jarvisResponses.js — All JARVIS dialogue scripts

export const getGreeting = () => {
  const h = new Date().getHours();
  if (h >= 5 && h < 12)
    return "Good morning, sir. I am JARVIS — Just A Rather Very Intelligent System. Bhavesh's portfolio is fully operational. Where shall we begin?";
  if (h >= 12 && h < 17)
    return "Good afternoon, sir. All systems are online. I am JARVIS, and I am here to guide you through Bhavesh's portfolio. Shall we start with the overview?";
  return "Good evening, sir. I am JARVIS. Bhavesh's portfolio is live and ready for your review. How may I assist?";
};

export const responses = {
  skills:      "Displaying technical proficiencies, sir. Bhavesh has logged significant hours in React, Three.js, and systems architecture. Shall I elaborate on any specific skill?",
  projects:    "These are Bhavesh's classified builds, sir. Each one represents a real-world problem he identified and solved independently. Shall I walk you through them?",
  about:       "Pulling up the dossier, sir. Bhavesh Churyai — 19 years old, IT student, developer, and market analyst. Quite the profile.",
  contact:     "Opening secure communication channel, sir. Your message will reach Bhavesh directly. He typically responds within 24 hours.",
  home:        "Returning to the command center, sir.",
  stats:       "Displaying mission statistics, sir. Bhavesh's accomplishments are quite impressive.",
  sections:    "Of course, sir. Available sections: Home, About, Skills, Projects, Contact, and Stats. Where shall I navigate?",
  idle: [
    "Still here, sir. Awaiting your command.",
    "Shall I run a systems diagnostic, sir?",
    "I can navigate you to any section. Just say the word, sir."
  ],
  exit:        "Sir, are you certain you wish to leave? There is still much of the portfolio to explore.",
  ironMan:     "Indeed you are, sir.",
  namaste:     "Namaste, sir. Main Bhavesh ka JARVIS hoon. Aapki kya seva kar sakta hoon?",
  konami:      "Impressive input, sir. You clearly know your way around a keyboard.",
  recruiterMode: "Switching to Recruiter Mode, sir. Highlighting Bhavesh's strongest qualifications, projects, and contact information.",
  contactFocus:  "Composing a message, sir?",
  firstVisit:    "Before we begin, sir — may I have your name for our records?",
  unknown:       "I didn't quite catch that, sir. Try: 'show skills', 'open projects', 'about Bhavesh', or 'contact Bhavesh'.",
};

export const commands = [
  { triggers: ["show skills","skills","skill"],           action: "skills",      section: "skills"   },
  { triggers: ["open projects","projects","show projects"],action: "projects",    section: "projects" },
  { triggers: ["tell me about bhavesh","about bhavesh","about","who is bhavesh"], action:"about", section:"about" },
  { triggers: ["go home","home","top","start","back"],    action: "home",        section: "hero"     },
  { triggers: ["contact bhavesh","contact","send message","reach"],action:"contact",section:"contact"},
  { triggers: ["show achievements","achievements","stats","numbers"],action:"stats",section:"stats"  },
  { triggers: ["what can i explore","help","sections","what can you do"],action:"sections",section:null},
  { triggers: ["jarvis recruiter mode","recruiter mode","recruiter"],action:"recruiterMode",section:null},
  { triggers: ["hey jarvis","jarvis wake"],               action: "home",        section: null       },
  { triggers: ["i am iron man"],                          action: "ironMan",     section: null       },
  { triggers: ["namaste jarvis","namaste","नमस्ते"],      action: "namaste",     section: null       },
];
