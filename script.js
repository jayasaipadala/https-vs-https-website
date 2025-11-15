document.addEventListener("DOMContentLoaded", () => {
  const lessonContent = {
    lesson1: {
      title: "Lesson 1: What Are HTTP and HTTPS?",
      text:
        "HTTP (HyperText Transfer Protocol) is the basic protocol used to transfer web pages. " +
        "HTTPS is HTTP with an extra security layer (TLS) that encrypts the traffic between browser and server."
    },
    lesson2: {
      title: "Lesson 2: How HTTP Works",
      text:
        "With HTTP, data is sent in plain text over the network. It uses a request/response model " +
        "where the browser sends a request and the server responds. Anyone on the same network can potentially see the traffic."
    },
    lesson3: {
      title: "Lesson 3: How HTTPS Works",
      text:
        "HTTPS wraps HTTP inside TLS/SSL. The browser and server perform a handshake to agree on keys, " +
        "then use encryption to protect data in transit so others cannot easily read or modify it."
    },
    lesson4: {
      title: "Lesson 4: Encryption, Integrity & Authentication",
      text:
        "HTTPS provides three key properties: encryption (hides data), integrity (prevents undetected changes), " +
        "and authentication (helps confirm you are talking to the real website, not an impostor)."
    },
    lesson5: {
      title: "Lesson 5: Certificates & Certificate Authorities",
      text:
        "Websites using HTTPS present a digital certificate. Certificate Authorities (CAs) sign these certificates " +
        "to vouch that the certificate belongs to a specific domain name."
    },
    lesson6: {
      title: "Lesson 6: Browser Padlock & Mixed Content",
      text:
        "Browsers show a padlock icon when a page is loaded securely over HTTPS. Mixed content occurs when an HTTPS page " +
        "loads some resources (like images or scripts) over HTTP, which can weaken security."
    },
    lesson7: {
      title: "Lesson 7: Attacks on HTTP",
      text:
        "Because HTTP is unencrypted, attackers can sniff traffic, inject malicious content, or perform man-in-the-middle attacks, " +
        "especially on open Wi-Fi or compromised networks."
    },
    lesson8: {
      title: "Lesson 8: Limits of HTTPS",
      text:
        "HTTPS protects data in transit, but it does not make a website inherently trustworthy. It does not stop phishing, " +
        "malicious downloads, or bad content on a legitimate site."
    },
    lesson9: {
      title: "Lesson 9: Moving a Site to HTTPS",
      text:
        "Migrating a site to HTTPS usually involves obtaining a certificate, updating server settings, redirecting HTTP to HTTPS, " +
        "and fixing mixed content issues."
    },
    lesson10: {
      title: "Lesson 10: Everyday Best Practices",
      text:
        "As a user, you should prefer HTTPS sites, check the padlock, avoid entering sensitive data on HTTP pages, " +
        "and be cautious even when a site is using HTTPS."
    }
  };

  const quizzes = {
    lesson1: [
      {
        question: "What does the 'S' in HTTPS stand for?",
        options: ["Secure", "Server", "Session", "Standard"],
        correctIndex: 0
      },
      {
        question: "Which statement is true?",
        options: [
          "HTTP always encrypts traffic.",
          "HTTPS adds a security layer on top of HTTP.",
          "HTTPS and HTTP are identical.",
          "HTTPS is only used for images."
        ],
        correctIndex: 1
      }
    ],
    lesson2: [
      {
        question: "How does HTTP send data over the network?",
        options: [
          "Encrypted with a secret key",
          "Compressed but not encrypted",
          "In plain text",
          "Only as images"
        ],
        correctIndex: 2
      },
      {
        question: "HTTP communication is based on:",
        options: [
          "Peer-to-peer sharing",
          "Request and response between client and server",
          "Only server push",
          "Broadcast messaging"
        ],
        correctIndex: 1
      }
    ],
    lesson3: [
      {
        question: "HTTPS mainly relies on which technology for security?",
        options: ["FTP", "TLS/SSL", "SSH", "SMTP"],
        correctIndex: 1
      },
      {
        question: "What is one result of the HTTPS handshake?",
        options: [
          "The browser deletes all cookies.",
          "The browser and server agree on encryption keys.",
          "The user is logged out.",
          "The server restarts."
        ],
        correctIndex: 1
      }
    ],
    lesson4: [
      {
        question: "Which of these is NOT one of the three main properties of HTTPS?",
        options: ["Encryption", "Integrity", "Authentication", "Advertising"],
        correctIndex: 3
      },
      {
        question: "Integrity in HTTPS means:",
        options: [
          "Data cannot be changed without detection.",
          "Data is always compressed.",
          "Data is backed up daily.",
          "Data is stored in the cloud."
        ],
        correctIndex: 0
      }
    ],
    lesson5: [
      {
        question: "What is the main role of a Certificate Authority (CA)?",
        options: [
          "To host websites",
          "To sign certificates and vouch for identities",
          "To block malware",
          "To manage user passwords"
        ],
        correctIndex: 1
      },
      {
        question: "A website certificate is used to:",
        options: [
          "Encrypt user passwords in the database",
          "Prove the website's identity to the browser",
          "Speed up image loading",
          "Store website logs"
        ],
        correctIndex: 1
      }
    ],
    lesson6: [
      {
        question: "What does the padlock icon in the browser usually indicate?",
        options: [
          "The site has no cookies",
          "The page is loaded over HTTPS",
          "The site is government-approved",
          "The user is logged in"
        ],
        correctIndex: 1
      },
      {
        question: "Mixed content happens when:",
        options: [
          "An HTTP page loads HTTPS images",
          "An HTTPS page loads some resources over HTTP",
          "Two sites share the same certificate",
          "A site uses too many images"
        ],
        correctIndex: 1
      }
    ],
    lesson7: [
      {
        question: "Which attack is easier on plain HTTP?",
        options: [
          "Sniffing network traffic",
          "Encrypting user passwords",
          "Blocking ads",
          "Compressing images"
        ],
        correctIndex: 0
      },
      {
        question: "An attacker who secretly sits between you and a website is performing:",
        options: [
          "Denial-of-service",
          "Man-in-the-middle",
          "Phishing only",
          "Brute-force hashing"
        ],
        correctIndex: 1
      }
    ],
    lesson8: [
      {
        question: "Which of these is NOT automatically prevented by HTTPS?",
        options: [
          "Network eavesdropping",
          "Phishing pages designed to look like real sites",
          "Tampering with traffic in transit",
          "Reading data in clear text on the wire"
        ],
        correctIndex: 1
      },
      {
        question: "HTTPS mainly protects:",
        options: [
          "The content on your hard drive",
          "Data while it travels between browser and server",
          "Your email password at rest",
          "Your operating system files"
        ],
        correctIndex: 1
      }
    ],
    lesson9: [
      {
        question: "One typical step when moving a site to HTTPS is:",
        options: [
          "Removing all images",
          "Obtaining and installing a certificate",
          "Blocking all users",
          "Disabling the web server"
        ],
        correctIndex: 1
      },
      {
        question: "After enabling HTTPS, many sites:",
        options: [
          "Redirect HTTP traffic to HTTPS",
          "Block HTTPS traffic",
          "Force users to use HTTP only",
          "Turn off cookies"
        ],
        correctIndex: 0
      }
    ],
    lesson10: [
      {
        question: "As a user, you should avoid entering passwords on:",
        options: [
          "Pages using HTTPS only",
          "Pages using HTTP only",
          "Pages with a padlock",
          "Pages using strong encryption"
        ],
        correctIndex: 1
      },
      {
        question: "Which habit is a good everyday practice?",
        options: [
          "Ignoring browser security warnings",
          "Checking for HTTPS before sending sensitive data",
          "Sharing passwords over public Wi-Fi",
          "Using the same password everywhere"
        ],
        correctIndex: 1
      }
    ]
  };

  let currentLessonKey = null;

  const startLearningBtn = document.getElementById("start-learning");
  const lessonButtons = document.querySelectorAll(".lesson-btn");
  const lessonTitleEl = document.getElementById("lesson-title");
  const lessonTextEl = document.getElementById("lesson-text");
  const quizTitleEl = document.getElementById("quiz-title");
  const quizFormEl = document.getElementById("quiz-form");
  const quizResultEl = document.getElementById("quiz-result");
  const submitQuizBtn = document.getElementById("submit-quiz");
  const retryQuizBtn = document.getElementById("retry-quiz");

  if (startLearningBtn) {
    startLearningBtn.addEventListener("click", () => {
      document.getElementById("lessons").scrollIntoView({ behavior: "smooth" });
    });
  }

  lessonButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const lessonKey = btn.getAttribute("data-lesson");
      loadLesson(lessonKey);
      loadQuiz(lessonKey);
      document.getElementById("quiz").scrollIntoView({ behavior: "smooth" });
    });
  });

  function loadLesson(lessonKey) {
    const lesson = lessonContent[lessonKey];
    if (!lesson) return;
    currentLessonKey = lessonKey;
    lessonTitleEl.textContent = lesson.title;
    lessonTextEl.textContent = lesson.text;
  }

  function loadQuiz(lessonKey) {
    const questions = quizzes[lessonKey];
    quizFormEl.innerHTML = "";
    quizResultEl.textContent = "";

    if (!questions) {
      quizTitleEl.textContent = "No quiz for this lesson yet.";
      submitQuizBtn.disabled = true;
      retryQuizBtn.disabled = true;
      return;
    }

    quizTitleEl.textContent = "Quiz for " + lessonContent[lessonKey].title;

    questions.forEach((q, qIndex) => {
      const block = document.createElement("div");
      block.className = "question-block";

      const title = document.createElement("h4");
      title.textContent = `Q${qIndex + 1}. ${q.question}`;
      block.appendChild(title);

      q.options.forEach((opt, optIndex) => {
        const id = `q${qIndex}_opt${optIndex}`;
        const label = document.createElement("label");
        label.className = "option-label";
        label.setAttribute("for", id);

        const input = document.createElement("input");
        input.type = "radio";
        input.name = `question_${qIndex}`;
        input.value = optIndex;
        input.id = id;

        label.appendChild(input);
        label.appendChild(document.createTextNode(" " + opt));
        block.appendChild(label);
      });

      quizFormEl.appendChild(block);
    });

    submitQuizBtn.disabled = false;
    retryQuizBtn.disabled = false;
  }

  submitQuizBtn.addEventListener("click", (event) => {
    event.preventDefault();
    if (!currentLessonKey) return;

    const questions = quizzes[currentLessonKey];
    if (!questions) return;

    let score = 0;
    let answeredCount = 0;

    questions.forEach((q, qIndex) => {
      const chosen = document.querySelector(
        `input[name="question_${qIndex}"]:checked`
      );
      if (chosen) {
        answeredCount++;
        const chosenIndex = parseInt(chosen.value, 10);
        if (chosenIndex === q.correctIndex) {
          score++;
        }
      }
    });

    if (answeredCount < questions.length) {
      quizResultEl.textContent =
        "Please answer all questions before submitting.";
      quizResultEl.style.color = "red";
      return;
    }

    quizResultEl.style.color = "#1f3c88";
    const total = questions.length;
    const percent = Math.round((score / total) * 100);

    let message = "";
    if (percent === 100) {
      message = "Perfect! You're a secure web pro. 🔒";
    } else if (percent >= 70) {
      message = "Great job! You understand the basics well. ✅";
    } else if (percent >= 40) {
      message = "Not bad, but review the lesson and try again. 🙂";
    } else {
      message = "Good effort! Re-read the lesson and give it another shot. 💪";
    }

    quizResultEl.textContent = `You scored ${score}/${total} (${percent}%). ${message}`;
  });

  retryQuizBtn.addEventListener("click", (event) => {
    event.preventDefault();
    if (!currentLessonKey) return;
    loadQuiz(currentLessonKey);
  });
});
