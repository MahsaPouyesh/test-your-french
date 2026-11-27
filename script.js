/* TEST YOUR FRENCH — Mental Health Edition
   Flow: home → level → topics → reading → questions → result.
   Content lives in content.js. Progress is saved in this browser only. */

(function () {
  const content = window.TYF;
  if (!content) return;

  const levels = content.levels;
  const topics = content.topics;
  const STORAGE_KEY = "tyf-mental-health-progress";
  const KEYS = ["A", "B", "C", "D"];

  const app = document.getElementById("app");
  const pill = document.getElementById("level-pill");

  const state = {
    view: "home",
    level: null,
    topicId: null,
    questionIndex: 0,
    selected: null,
    checked: false,
    answers: [],
    activeTerm: null
  };

  function escapeHtml(value) {
    return String(value)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;");
  }

  function loadProgress() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
      return saved && typeof saved === "object" ? saved : {};
    } catch (error) {
      return {};
    }
  }

  function saveProgress(progress) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch (error) {
      /* The game still works if storage is blocked. Scores simply will not persist. */
    }
  }

  let progress = loadProgress();

  function findLevel(id) {
    return levels.find(function (level) {
      return level.id === id;
    });
  }

  function findTopic(id) {
    return topics.find(function (topic) {
      return topic.id === id;
    });
  }

  function currentTopic() {
    return findTopic(state.topicId);
  }

  function currentPassage() {
    const topic = currentTopic();
    if (!topic || !state.level) return null;
    return topic.passages[state.level] || null;
  }

  function recordFor(levelId, topicId) {
    const levelProgress = progress[levelId] || {};
    return levelProgress[topicId] || null;
  }

  function completedCount(levelId) {
    const levelProgress = progress[levelId] || {};
    return topics.filter(function (topic) {
      return levelProgress[topic.id] && levelProgress[topic.id].done;
    }).length;
  }

  function resetQuiz() {
    state.questionIndex = 0;
    state.selected = null;
    state.checked = false;
    state.answers = [];
    state.activeTerm = null;
  }

  function go(view) {
    state.view = view;
    if (view !== "reading") state.activeTerm = null;
    render();
  }

  function icon(name) {
    const paths = {
      wave: '<polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>',
      gauge: '<path d="M12 13l4-4"/><path d="M4 19a8 8 0 1 1 16 0"/>',
      phone: '<rect x="7" y="2" width="10" height="20" rx="2"/><line x1="11" y1="18" x2="13" y2="18"/>',
      person: '<path d="M20 21a8 8 0 0 0-16 0"/><circle cx="12" cy="8" r="4"/>',
      moon: '<path d="M21 14.5A8.5 8.5 0 1 1 9.5 3a7 7 0 0 0 11.5 11.5z"/>',
      users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>'
    };
    return '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">' + (paths[name] || "") + "</svg>";
  }

  function signal(count) {
    const bars = [1, 2, 3, 4].map(function (step) {
      return '<i class="' + (step <= count ? "on" : "") + '"></i>';
    }).join("");
    return '<span class="signal" aria-hidden="true">' + bars + "</span>";
  }

  function isWordChar(character) {
    return /[0-9A-Za-zÀ-ÿ'’]/u.test(character);
  }

  function escapeRegExp(value) {
    return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }

  function markVocabulary(text, vocabulary, activeTerm) {
    let html = escapeHtml(text);
    const items = vocabulary.slice().sort(function (a, b) {
      return b.term.length - a.term.length;
    });

    items.forEach(function (item) {
      const token = escapeHtml(item.term);
      const pattern = new RegExp(escapeRegExp(token), "g");
      html = html.replace(pattern, function (match, offset, source) {
        const before = source.slice(0, offset);
        if (before.lastIndexOf("<") > before.lastIndexOf(">")) return match;
        const previous = source[offset - 1] || "";
        const next = source[offset + match.length] || "";
        if (isWordChar(previous) || isWordChar(next)) return match;
        const hot = activeTerm === item.term ? " is-hot" : "";
        return '<mark class="' + hot.trim() + '" data-term="' + escapeHtml(item.term) + '">' + match + "</mark>";
      });
    });

    return html;
  }

  function passageHtml(passage) {
    return passage.text.split(/\n\n+/).map(function (paragraph) {
      return "<p>" + markVocabulary(paragraph, passage.vocabulary, state.activeTerm) + "</p>";
    }).join("");
  }

  function resultMessage(score, total) {
    const ratio = total === 0 ? 0 : score / total;
    if (ratio === 1) {
      return {
        title: "Clear understanding",
        text: "You followed the passage closely. The French and the idea both landed."
      };
    }
    if (ratio >= 0.67) {
      return {
        title: "Solid reading",
        text: "You caught the main idea. Look again at the question you missed, and keep the vocabulary."
      };
    }
    return {
      title: "Worth another pass",
      text: "The passage still has something to give. Reread it slowly, then try the questions again."
    };
  }

  function renderHome() {
    const cards = levels.map(function (level) {
      return (
        '<button type="button" class="level-card" data-action="preview-level" data-level="' + level.id + '">' +
          signal(level.signal) +
          '<span class="lvl">' + level.id + "</span>" +
          "<h3>" + escapeHtml(level.name) + "</h3>" +
          "<p>" + escapeHtml(level.home) + "</p>" +
        "</button>"
      );
    }).join("");

    return (
      '<section class="hero">' +
        '<div>' +
          '<p class="eyebrow">Mental health edition</p>' +
          '<h1>Learn French.<span>Understand Yourself.</span></h1>' +
          '<p class="lede">Improve your French while exploring mental health, emotions and well-being.</p>' +
          '<button type="button" class="btn btn-primary" data-action="open-levels">Start learning</button>' +
        "</div>" +
        '<div class="hero-art" aria-hidden="true">' +
          '<div class="orb orb-a"></div>' +
          '<div class="orb orb-b"></div>' +
          '<article class="specimen">' +
            '<div class="specimen-top"><span>A quiet line</span><span>FR</span></div>' +
            "<blockquote>Je respire. Je nomme l’émotion. Je continue.</blockquote>" +
            '<p class="specimen-en">I breathe. I name the emotion. I continue.</p>' +
            '<div class="specimen-foot"><span class="dots"><i class="on"></i><i></i><i></i><i></i><i></i><i></i></span><span>Six topics</span></div>' +
          "</article>" +
        "</div>" +
      "</section>" +
      '<section>' +
        '<div class="section-head">' +
          "<h2>Choose where you are</h2>" +
          "<p>Four levels. The same six topics, written so the French matches you.</p>" +
        "</div>" +
        '<div class="level-grid">' + cards + "</div>" +
      "</section>" +
      '<section class="atlas">' +
        '<div class="section-head">' +
          "<h2>The shape of this edition</h2>" +
          "<p>One reading path, held quietly across the dashboard.</p>" +
        "</div>" +
        '<div class="atlas-grid">' +
          '<article class="atlas-item"><span class="atlas-kicker">06</span><h3>Learning topics</h3><p>Anxiety, stress, social media, self-esteem, sleep, and social support.</p></article>' +
          '<article class="atlas-item"><span class="atlas-kicker">A1–B2</span><h3>Language levels</h3><p>Every topic exists in four versions. The meaning stays. The French changes with you.</p></article>' +
          '<article class="atlas-item"><span class="atlas-kicker">Lire</span><h3>French learning experience</h3><p>You read a short text, meet the words that matter, then answer questions and see why.</p></article>' +
        "</div>" +
      "</section>"
    );
  }

  function renderLevels() {
    const cards = levels.map(function (level) {
      const selected = state.level === level.id;
      return (
        '<button type="button" class="level-choice' + (selected ? " is-selected" : "") + '" data-action="select-level" data-level="' + level.id + '" aria-pressed="' + selected + '">' +
          signal(level.signal) +
          '<span class="lvl">' + level.id + "</span>" +
          "<h3>" + escapeHtml(level.name) + "</h3>" +
          "<p>" + escapeHtml(level.detail) + "</p>" +
        "</button>"
      );
    }).join("");

    return (
      '<button type="button" class="back" data-action="home">← Back to dashboard</button>' +
      '<p class="eyebrow">Step 1</p>' +
      '<h2 class="page-title">Choose your French level</h2>' +
      '<p class="page-intro">The level sets the length of the text, the vocabulary, and the questions. You can change it later.</p>' +
      '<div class="choice-list">' + cards + "</div>" +
      '<div class="dock"><button type="button" class="btn btn-primary" data-action="confirm-level"' + (state.level ? "" : " disabled") + ">Continue</button></div>"
    );
  }

  function renderTopics() {
    const level = findLevel(state.level);
    const done = completedCount(state.level);
    const cards = topics.map(function (topic) {
      const passage = topic.passages[state.level];
      const record = recordFor(state.level, topic.id);
      const status = record && record.done
        ? "Completed · " + record.best + "/" + record.total
        : "Not started";
      return (
        '<button type="button" class="topic-card" data-action="open-topic" data-topic="' + topic.id + '">' +
          '<span class="topic-top">' +
            '<span class="icon-badge">' + icon(topic.icon) + "</span>" +
            '<span class="status' + (record && record.done ? " is-done" : "") + '">' + status + "</span>" +
          "</span>" +
          "<h3>" + escapeHtml(topic.title) + "</h3>" +
          '<p class="en">' + escapeHtml(topic.translation) + "</p>" +
          '<p class="desc">' + escapeHtml(topic.summary) + "</p>" +
          '<span class="meta">' + passage.minutes + " min read</span>" +
        "</button>"
      );
    }).join("");

    return (
      '<button type="button" class="back" data-action="levels">← Back to levels</button>' +
      '<p class="eyebrow">' + level.id + " · " + escapeHtml(level.name) + "</p>" +
      '<h2 class="page-title">Choose a topic</h2>' +
      '<p class="page-intro">Six texts about ordinary life and mental health. Each one is written for ' + level.id + ".</p>" +
      '<p class="progress-line">' + done + " of " + topics.length + " completed at this level.</p>" +
      '<div class="topic-grid" style="margin-top:22px">' + cards + "</div>"
    );
  }

  function renderReading() {
    const topic = currentTopic();
    const level = findLevel(state.level);
    const passage = currentPassage();
    const words = passage.vocabulary.map(function (item) {
      const hot = state.activeTerm === item.term;
      return (
        '<button type="button" class="vocab-item' + (hot ? " is-hot" : "") + '" data-action="vocab" data-term="' + escapeHtml(item.term) + '" aria-pressed="' + hot + '">' +
          "<strong>" + escapeHtml(item.term) + "</strong>" +
          "<span>" + escapeHtml(item.meaning) + "</span>" +
        "</button>"
      );
    }).join("");

    return (
      '<button type="button" class="back" data-action="topics">← All topics</button>' +
      '<header class="reading-head">' +
        '<span class="watermark">' + level.id + "</span>" +
        '<p class="eyebrow">' + escapeHtml(topic.translation) + "</p>" +
        '<h2 class="page-title">' + escapeHtml(topic.title) + "</h2>" +
        '<div class="meta-row">' +
          '<span class="chip">' + level.id + " · " + escapeHtml(level.name) + "</span>" +
          '<span class="chip">' + passage.minutes + " min read</span>" +
        "</div>" +
      "</header>" +
      '<div class="reading-layout">' +
        '<article class="passage-card">' +
          '<div class="passage" lang="fr">' + passageHtml(passage) + "</div>" +
        "</article>" +
        '<aside class="vocab-card">' +
          "<h2>Important vocabulary</h2>" +
          '<p class="vocab-note">Select a word to find it in the text.</p>' +
          '<div class="vocab-list">' + words + "</div>" +
        "</aside>" +
      "</div>" +
      '<div class="actions"><button type="button" class="btn btn-primary" data-action="start-quiz">Answer the questions</button></div>'
    );
  }

  function renderQuiz() {
    const topic = currentTopic();
    const passage = currentPassage();
    const questions = passage.questions;
    const question = questions[state.questionIndex];
    const last = state.questionIndex === questions.length - 1;
    const progressWidth = ((state.questionIndex + (state.checked ? 1 : 0)) / questions.length) * 100;

    const options = question.choices.map(function (choice, index) {
      let className = "option";
      if (!state.checked && state.selected === index) className += " is-selected";
      if (state.checked && index === question.correct) className += " is-correct";
      if (state.checked && index === state.selected && index !== question.correct) className += " is-wrong";
      return (
        '<button type="button" class="' + className + '" data-action="select" data-index="' + index + '"' + (state.checked ? " disabled" : "") + ">" +
          '<span class="key">' + KEYS[index] + "</span>" +
          "<span>" + escapeHtml(choice) + "</span>" +
        "</button>"
      );
    }).join("");

    let feedback = "";
    if (state.checked) {
      const correct = state.selected === question.correct;
      feedback =
        '<div class="feedback" role="status">' +
          '<p class="feedback-title">' + (correct ? "Yes — that is in the text." : "Not quite.") + "</p>" +
          '<p class="why">' + escapeHtml(question.why) + "</p>" +
        "</div>";
    }

    const nextLabel = last ? "See my result" : "Next question";
    const control = state.checked
      ? '<button type="button" class="btn btn-primary" data-action="next">' + nextLabel + "</button>"
      : '<button type="button" class="btn btn-primary" data-action="check"' + (state.selected === null ? " disabled" : "") + ">Check answer</button>";

    return (
      '<button type="button" class="back" data-action="reading">← Back to the text</button>' +
      '<p class="eyebrow">' + escapeHtml(topic.title) + " · Question " + (state.questionIndex + 1) + " of " + questions.length + "</p>" +
      '<div class="quiz-card">' +
        '<div class="meter" aria-hidden="true"><span style="width:' + progressWidth + '%"></span></div>' +
        '<h2 lang="fr">' + escapeHtml(question.prompt) + "</h2>" +
        '<div class="options">' + options + "</div>" +
        feedback +
        '<div class="actions">' + control + "</div>" +
      "</div>"
    );
  }

  function renderResults() {
    const topic = currentTopic();
    const passage = currentPassage();
    const total = state.answers.length;
    const score = state.answers.filter(function (answer) {
      return answer.correct;
    }).length;
    const message = resultMessage(score, total);
    const ratio = total === 0 ? 0 : score / total;
    const radius = 52;
    const circumference = 2 * Math.PI * radius;
    const offset = circumference * (1 - ratio);
    const record = recordFor(state.level, topic.id);

    const review = passage.questions.map(function (question, index) {
      const answer = state.answers[index];
      const picked = answer ? question.choices[answer.selected] : "";
      const right = question.choices[question.correct];
      const ok = answer && answer.correct;
      return (
        '<article class="review-item">' +
          '<span class="tag' + (ok ? "" : " is-off") + '">' + (ok ? "Understood" : "Revisit") + "</span>" +
          '<p lang="fr"><strong>' + escapeHtml(question.prompt) + "</strong></p>" +
          '<p>Your answer: ' + escapeHtml(picked || "—") + "</p>" +
          (ok ? "" : "<p>In the text: " + escapeHtml(right) + "</p>") +
          "<p>" + escapeHtml(question.why) + "</p>" +
        "</article>"
      );
    }).join("");

    return (
      '<button type="button" class="back" data-action="topics">← All topics</button>' +
      '<div class="result-card">' +
        '<div class="score-block">' +
          '<svg class="ring" viewBox="0 0 120 120" aria-hidden="true">' +
            '<circle class="track" cx="60" cy="60" r="52"></circle>' +
            '<circle class="value" cx="60" cy="60" r="52" stroke-dasharray="' + circumference.toFixed(2) + '" stroke-dashoffset="' + offset.toFixed(2) + '"></circle>' +
          "</svg>" +
          '<p class="score-num">' + score + " / " + total + "</p>" +
          "<h2>" + message.title + "</h2>" +
          '<p class="result-copy">' + message.text + " Best score on this text: " + (record ? record.best : score) + "/" + total + ".</p>" +
        "</div>" +
        '<div class="actions" style="justify-content:center">' +
          '<button type="button" class="btn btn-primary" data-action="retry">Try again</button>' +
          '<button type="button" class="btn btn-ghost" data-action="topics">Another topic</button>' +
          '<button type="button" class="btn btn-ghost" data-action="home">Dashboard</button>' +
        "</div>" +
      "</div>" +
      '<section class="review"><h3>What the text was saying</h3>' + review + "</section>"
    );
  }

  function render() {
    const views = {
      home: renderHome,
      levels: renderLevels,
      topics: renderTopics,
      reading: renderReading,
      quiz: renderQuiz,
      results: renderResults
    };

    const titles = {
      home: "Test Your French — Mental Health Edition",
      levels: "Choose a level — Test Your French",
      topics: "Topics — Test Your French",
      reading: "Reading — Test Your French",
      quiz: "Questions — Test Your French",
      results: "Your result — Test Your French"
    };

    app.innerHTML = '<div class="screen">' + views[state.view]() + "</div>";
    document.title = titles[state.view];

    if (state.level && state.view !== "home" && state.view !== "levels") {
      const level = findLevel(state.level);
      pill.hidden = false;
      pill.textContent = level.id + " · " + level.name;
    } else {
      pill.hidden = true;
    }

    window.scrollTo(0, 0);
  }

  function finishQuiz() {
    const passage = currentPassage();
    const total = state.answers.length;
    const score = state.answers.filter(function (answer) {
      return answer.correct;
    }).length;
    const previous = recordFor(state.level, state.topicId);
    const best = previous ? Math.max(previous.best, score) : score;

    if (!progress[state.level]) progress[state.level] = {};
    progress[state.level][state.topicId] = {
      done: true,
      best: best,
      last: score,
      total: total || passage.questions.length
    };
    saveProgress(progress);
    go("results");
  }

  function handle(action, element) {
    if (action === "home") {
      go("home");
      return;
    }

    if (action === "open-levels") {
      state.level = null;
      go("levels");
      return;
    }

    if (action === "preview-level") {
      if (!findLevel(element.dataset.level)) return;
      state.level = element.dataset.level;
      go("levels");
      return;
    }

    if (action === "select-level") {
      if (!findLevel(element.dataset.level)) return;
      state.level = element.dataset.level;
      render();
      return;
    }

    if (action === "levels") {
      go("levels");
      return;
    }

    if (action === "confirm-level") {
      if (!state.level) return;
      go("topics");
      return;
    }

    if (action === "topics") {
      if (!state.level) {
        go("levels");
        return;
      }
      go("topics");
      return;
    }

    if (action === "open-topic") {
      if (!findTopic(element.dataset.topic)) return;
      state.topicId = element.dataset.topic;
      state.activeTerm = null;
      go("reading");
      return;
    }

    if (action === "reading") {
      go("reading");
      return;
    }

    if (action === "vocab") {
      const term = element.dataset.term;
      state.activeTerm = state.activeTerm === term ? null : term;
      document.querySelectorAll("[data-term]").forEach(function (node) {
        const on = node.dataset.term === state.activeTerm;
        node.classList.toggle("is-hot", on);
        if (node.tagName === "BUTTON") node.setAttribute("aria-pressed", String(on));
      });
      return;
    }

    if (action === "start-quiz" || action === "retry") {
      resetQuiz();
      go("quiz");
      return;
    }

    if (action === "select") {
      if (state.checked) return;
      state.selected = Number(element.dataset.index);
      document.querySelectorAll(".option").forEach(function (option, index) {
        const on = index === state.selected;
        option.classList.toggle("is-selected", on);
        option.setAttribute("aria-pressed", String(on));
      });
      const check = document.querySelector("[data-action='check']");
      if (check) check.disabled = false;
      return;
    }

    if (action === "check") {
      if (state.selected === null || state.checked) return;
      const question = currentPassage().questions[state.questionIndex];
      state.checked = true;
      state.answers.push({
        selected: state.selected,
        correct: state.selected === question.correct
      });
      render();
      return;
    }

    if (action === "next") {
      const total = currentPassage().questions.length;
      if (state.questionIndex < total - 1) {
        state.questionIndex += 1;
        state.selected = null;
        state.checked = false;
        render();
        return;
      }
      finishQuiz();
    }
  }

  document.addEventListener("click", function (event) {
    const element = event.target.closest("[data-action]");
    if (!element || element.disabled) return;
    handle(element.dataset.action, element);
  });

  render();
})();
