/* =====================================================================
   CONTENT FILE: edit this file to change what the website says.
   แก้เนื้อหาเว็บที่ไฟล์นี้ไฟล์เดียว (ไม่ต้องแตะ index.html หรือ style.css)

   Rules: keep the quotes "..." around text and the commas between items.
   ข้อควรระวัง: ข้อความต้องอยู่ใน "..." และคั่นแต่ละรายการด้วย ,
   ===================================================================== */

window.SITE = {
  name: "Tunggun Suanploy",
  role: "Computer Engineering and Digital Technology (CEDT) student, Chulalongkorn University",
  location: "Bangkok, Thailand",
  photo: "images/profile.jpg",   // profile photo (delete this line to hide it)
  email: "tunggun.suanploy@gmail.com",
  github: "https://github.com/Tunggun",
  // Add more links here later, e.g. { label: "LinkedIn", url: "https://..." }
  links: [],

  intro: [
    "Hi, I'm Tung. I got into programming by making games in Roblox, where I found out how much I enjoy writing code that builds things. Hackathons made it clear: what I love most is taking a new idea and developing it until it actually works.",
    "I'm a first-year Computer Engineering and Digital Technology (CEDT) student at Chulalongkorn University, with projects across AI, IoT and robotics. I led Whiseer AEYE, a device that reads books aloud and answers questions by voice, because I saw that few people were building innovations for visually impaired readers. It reached the national final of NSC 2025. I'm now a student participant in True Alpha Co-Build, a humanoid robotics program by True Corporation.",
    "Outside class, I'm usually hunting for the next idea to build for a case competition or hackathon. This summer I'm open to internships in different roles, because I want to find out which kind of work fits me best."
  ],

  experience: [
    {
      title: "Student Participant",
      org: "True Alpha Co-Build (True Corporation)",
      date: "Sep 2026 – Present",
      sub: "Humanoid robotics program, Unitree G1",
      points: [
        "Selected to join a hands-on program developing a fixed-station humanoid service robot for retail",
        "Studied robot simulation with NVIDIA Isaac Sim and Isaac Lab",
        "Working on upper-body reinforcement learning and Thai language interaction (NLP)"
      ],
      // Photos/videos under this item. type is "image" or "video".
      media: [
        { type: "image", src: "images/cobuild-launch.jpg", alt: "Program participants with Unitree G1 robots at the Co-Build launch ceremony", caption: "Co-Build launch ceremony" },
        { type: "video", src: "images/cobuild-g1.mp4", poster: "images/cobuild-g1-poster.jpg", alt: "Unitree G1 humanoid robot moving its arms in the lab", caption: "Unitree G1 in the lab" }
      ]
    }
  ],

  projects: [
    {
      name: "Whiseer AEYE",
      tagline: "AI reading assistant for the visually impaired",
      year: "2025",
      role: "Project leader",
      image: "images/whiseer-aeye.jpg",
      imageAlt: "Whiseer AEYE device: a reading tray with an overhead camera arm, ring light, buttons and speaker",
      video: "https://drive.google.com/file/d/1QyyqTWWOgykRl_x0Klw9cCFYTDr9rblk/view?usp=sharing",
      tech: ["Python", "Raspberry Pi 5", "OCR", "TTS", "STT", "LLM"],
      points: [
        "A device that turns text and images from books into speech, with real-time voice Q&A"
      ],
      awards: [
        "1st Runner-Up, Education Track, CEDT Innovation Summit 2025 Hackathon",
        "National Finalist, National Software Contest (NSC) 2025"
      ],
      media: [
        { type: "image", src: "images/whiseer-stage.jpg", alt: "The Whiseer AEYE team presenting on stage", caption: "Presenting Whiseer AEYE on stage" }
      ]
    },
    {
      name: "Smart Closed-System Aquaculture Management via Smartphone",
      tagline: "IoT system for managing aquaculture from a smartphone",
      year: "2025",
      role: "Team project",
      clip: "images/aquaculture-clip.mp4",   // short looping video at the top of the card (no sound)
      clipPoster: "images/aquaculture-clip-poster.jpg",
      imageAlt: "The aquaculture system's control boxes with LCD screens and a keypad",
      tech: ["ESP32", "C/C++", "Blynk"],
      points: [],
      awards: [
        "Gold Medal and Popular Vote, I-New Gen Award 2025 (NRCT)"
      ],
      media: [
        { type: "image", src: "images/inewgen-booth.jpg", tall: true, alt: "Holding the gold medal and Popular Vote award at the project booth", caption: "At the I-New Gen Award 2025 booth" }
      ]
    }
  ],

  // Other competitions
  achievements: [
    { what: "Bronze Medal (3rd Runner-Up), Mission Challenge", where: "WRG Thailand Championship 2024", note: "Designed my own robot, built with Arduino" },
    { what: "Participant", where: "TPA Robo Rescue 2024", note: "Autonomous robot, Autodesk Fusion 360, 3D printing" },
    { what: "Participant", where: "Maker Robotics Challenge 2024", note: "PID line-following robot" },
    { what: "Gold Medal, Robotics Competition", where: "70th and 71st Student Arts and Crafts Festival", note: "Educational service area level" }
  ],

  education: [
    { school: "Chulalongkorn University", program: "Bachelor of Engineering, Computer Engineering and Digital Technology (CEDT)", date: "2026 – Present", note: "1st-year student" },
    { school: "Phothisamphan Phitthayakhan School", program: "Science-Math and Technology program", date: "2020 – 2026", note: "GPAX 4.00" }
  ],

  skills: [
    { group: "Programming", items: ["C/C++", "Python"] },
    { group: "CS fundamentals", items: ["Data Structures & Algorithms"] },
    { group: "Tools", items: ["Linux (Ubuntu)", "Git"] },
    { group: "Embedded & IoT", items: ["Arduino", "ESP32", "Raspberry Pi 5", "Blynk"] },
    { group: "Design & prototyping", items: ["Autodesk Fusion 360", "3D printing"] },
    { group: "Languages", items: ["Thai (native)", "English (CEFR B1, Speexx, 2025)"] }
  ]
};
