/*
 * VIDEO INTERACTION CONFIG
 * Timestamps and answers are taken from the supplied DOCX.
 * To connect Google Sheets, paste the deployed Apps Script /exec URL below.
 */
const GAS_WEB_APP_URL = 'https://script.google.com/macros/s/AKfycbxlu0EFX-K5otxF9vkyhhg7tC_B7E5SpcsCeooPgSu6SYM4Fe7mNEUxf39yiVA69Cub/exec';

const QUESTIONS = [
  { number: 1, time: 81, answer: 'D', text: 'Các nguyên tố trong bảng tuần hoàn được sắp xếp theo chiều:', options: { A: 'tăng dần của khối lượng nguyên tử', B: 'tăng dần của lớp electron', C: 'tăng dần của số lớp vỏ nguyên tử', D: 'tăng dần của điện tích hạt nhân' } },
  { number: 3, time: 143, answer: 'B', text: 'Số thứ tự của chu kì cho biết thông tin nào:', options: { A: 'Nguyên tử khối', B: 'Số lớp electron', C: 'Số electron hoá trị', D: 'Điện tích hạt nhân' } },
  { number: 4, time: 201, answer: 'A', text: 'Trong 1 chu kì theo chiều tăng dần của điện tích hạt nhân, bán kính nguyên tử biến đổi như thế nào?', options: { A: 'giảm dần', B: 'không đổi', C: 'tăng dần', D: 'giảm rồi tăng' } },
  { number: 5, time: 223, answer: 'C', text: 'Trong 1 nhóm A theo chiều tăng dần của điện tích hạt nhân, tính kim loại biến đổi như thế nào?', options: { A: 'giảm dần', B: 'không đổi', C: 'tăng dần', D: 'giảm rồi tăng' } },
  { number: 6, time: 256, answer: 'C', text: 'Trong các nguyên tố sau: Na, Mg, Al, P, Cl. Nguyên tố có tính phi kim mạnh nhất là?', options: { A: 'Na', B: 'Al', C: 'Cl', D: 'P' } },
  { number: 7, time: 327, answer: 'B', text: 'Thông tin nào của nguyên tử sau đây không biến đổi tuần hoàn:', options: { A: 'độ âm điện', B: 'nguyên tử khối', C: 'tính phi kim', D: 'tính acid của hợp chất' } },
  { number: 8, time: 359, answer: 'A', text: 'Nguyên nhân của sự biến đổi tuần hoàn tính chất của các nguyên tố là:', options: { A: 'sự biến đổi tuần hoàn về cấu hình electron lớp ngoài cùng', B: 'sự lặp lại về điện tích hạt nhân', C: 'sự giống nhau về số lớp electron', D: 'sự giống nhau về số hạt neutron' } }
];

const $ = (id) => document.getElementById(id);
const studentPanel = $('studentPanel');
const lessonPanel = $('lessonPanel');
const completionPanel = $('completionPanel');
const video = $('lessonVideo');
const overlay = $('questionOverlay');
const correctAudio = $('correctAudio');
const wrongAudio = $('wrongAudio');
let student = { name: '', className: '' };
let currentIndex = 0;
let activeQuestion = false;
let audioLock = false;
let programmaticSeek = false;
let lastAllowedTime = 0;
let wrongAttempts = 0;
let elapsedSeconds = 0;
let timerHandle = null;
let startedAt = null;
let submitted = false;
let completed = false;

function formatTime(seconds) {
  const m = Math.floor(seconds / 60).toString().padStart(2, '0');
  const s = Math.floor(seconds % 60).toString().padStart(2, '0');
  return `${m}:${s}`;
}
function updateStats() {
  $('correctCount').textContent = currentIndex;
  $('wrongCount').textContent = wrongAttempts;
  $('elapsedTime').textContent = formatTime(elapsedSeconds);
  const percent = Math.round((currentIndex / QUESTIONS.length) * 100);
  $('progressText').textContent = `${currentIndex}/${QUESTIONS.length} câu đã hoàn thành`;
  $('progressPercent').textContent = `${percent}%`;
  $('progressFill').style.width = `${percent}%`;
  [...$('milestones').children].forEach((node, i) => node.classList.toggle('done', i < currentIndex));
}
function buildMilestones() {
  $('milestones').innerHTML = QUESTIONS.map(() => '<span class="milestone"></span>').join('');
  updateStats();
}
function setVideoTime(seconds) {
  programmaticSeek = true;
  video.currentTime = seconds;
  lastAllowedTime = seconds;
  setTimeout(() => { programmaticSeek = false; }, 250);
}
function showQuestion() {
  if (currentIndex >= QUESTIONS.length || activeQuestion || completed) return;
  const q = QUESTIONS[currentIndex];
  activeQuestion = true;
  video.pause();
  $('questionCounter').textContent = `CÂU ${q.number} / ${QUESTIONS.length}`;
  $('questionText').textContent = q.text;
  $('feedback').textContent = 'Chọn một đáp án để tiếp tục video.';
  $('feedback').className = 'feedback';
  $('answerList').innerHTML = '';
  Object.entries(q.options).forEach(([letter, label]) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'answer-btn';
    btn.innerHTML = `<span class="letter">${letter}</span><span></span>`;
    btn.querySelector('span:last-child').textContent = label;
    btn.addEventListener('click', () => chooseAnswer(letter, btn));
    $('answerList').appendChild(btn);
  });
  overlay.hidden = false;
}
async function playFeedbackAudio(audio) {
  audioLock = true;
  try {
    audio.currentTime = 0;
    await audio.play();
    await new Promise(resolve => {
      const done = () => { audio.removeEventListener('ended', done); audio.removeEventListener('error', done); resolve(); };
      audio.addEventListener('ended', done, { once: true });
      audio.addEventListener('error', done, { once: true });
    });
  } catch (err) {
    // Some mobile browsers require a user gesture; the answer click is that gesture.
    console.warn('Không phát được âm thanh phản hồi:', err);
  }
  audioLock = false;
}
async function chooseAnswer(letter, button) {
  if (!activeQuestion || audioLock) return;
  const q = QUESTIONS[currentIndex];
  [...$('answerList').querySelectorAll('button')].forEach(b => b.disabled = true);
  if (letter === q.answer) {
    button.classList.add('correct');
    $('feedback').textContent = 'Chính xác! Bạn được tiếp tục bài học.';
    $('feedback').className = 'feedback good';
    await playFeedbackAudio(correctAudio);
    overlay.hidden = true;
    activeQuestion = false;
    currentIndex += 1;
    updateStats();
    if (currentIndex >= QUESTIONS.length) {
      finishLesson();
    } else {
      video.play().catch(() => {
        $('startVideoBtn').textContent = '▶ Tiếp tục bài giảng';
      });
    }
  } else {
    wrongAttempts += 1;
    button.classList.add('wrong');
    $('feedback').textContent = 'Chưa chính xác. Hãy nghe phản hồi và xem lại 10 giây kiến thức nhé!';
    $('feedback').className = 'feedback bad';
    updateStats();
    await playFeedbackAudio(wrongAudio);
    // Keep the question unresolved. Rewind 10 seconds, replay, and show it again at the same marker.
    setVideoTime(Math.max(0, q.time - 10));
    activeQuestion = false;
    overlay.hidden = true;
    video.play().catch(() => {
      $('feedback').textContent = 'Nhấn “Phát bài giảng” để xem lại đoạn kiến thức.';
    });
  }
}
function startClock() {
  if (timerHandle) return;
  startedAt = Date.now() - elapsedSeconds * 1000;
  timerHandle = setInterval(() => {
    elapsedSeconds = Math.floor((Date.now() - startedAt) / 1000);
    updateStats();
  }, 1000);
}
function stopClock() {
  if (timerHandle) clearInterval(timerHandle);
  timerHandle = null;
}
function startLesson() {
  $('videoCover').hidden = true;
  startClock();
  video.play().then(() => {
    $('startVideoBtn').textContent = '▶ Đang phát bài giảng';
  }).catch(() => {
    $('startVideoBtn').textContent = '▶ Chạm để phát bài giảng';
  });
}
function finishLesson() {
  completed = true;
  video.pause();
  stopClock();
  lessonPanel.hidden = true;
  completionPanel.hidden = false;
  $('completionSummary').textContent = `${student.name} (${student.className}) đã hoàn thành ${QUESTIONS.length}/${QUESTIONS.length} câu, có ${wrongAttempts} lượt trả lời sai. Tổng thời gian học: ${formatTime(elapsedSeconds)}.`;
  sendResult();
}
function sendResult() {
  if (submitted) return;
  submitted = true;
  const status = $('sendStatus');
  const payload = {
    studentName: student.name,
    className: student.className,
    lesson: 'Giải mã Bảng tuần hoàn',
    completedQuestions: currentIndex,
    totalQuestions: QUESTIONS.length,
    wrongAttempts,
    studySeconds: elapsedSeconds,
    studyTime: formatTime(elapsedSeconds),
    completedAt: new Date().toISOString(),
    userAgent: navigator.userAgent
  };
  if (!GAS_WEB_APP_URL || GAS_WEB_APP_URL.includes('PASTE_YOUR')) {
    status.textContent = 'Chưa kết nối Google Sheets. Giáo viên cần dán URL Apps Script vào app.js.';
    return;
  }
  fetch(GAS_WEB_APP_URL, { method: 'POST', mode: 'no-cors', body: JSON.stringify(payload) })
    .then(() => { status.textContent = 'Đã gửi yêu cầu lưu kết quả về Google Sheets.'; })
    .catch(() => { status.textContent = 'Chưa gửi được kết quả. Kiểm tra URL Apps Script và kết nối mạng.'; submitted = false; });
}

$('studentForm').addEventListener('submit', (event) => {
  event.preventDefault();
  const name = $('studentName').value.trim();
  const className = $('studentClass').value.trim();
  if (!name || !className) { $('formError').textContent = 'Vui lòng nhập đầy đủ họ tên và lớp.'; return; }
  student = { name, className };
  $('studentChip').textContent = `${name} · ${className}`;
  studentPanel.hidden = true;
  lessonPanel.hidden = false;
  buildMilestones();
});
$('startVideoBtn').addEventListener('click', startLesson);
$('replayBtn').addEventListener('click', () => window.location.reload());

video.addEventListener('timeupdate', () => {
  if (video.paused || activeQuestion || audioLock || completed) return;
  const q = QUESTIONS[currentIndex];
  if (q && video.currentTime >= q.time) {
    setVideoTime(q.time);
    showQuestion();
  } else {
    lastAllowedTime = video.currentTime;
  }
});
video.addEventListener('seeking', () => {
  if (programmaticSeek) return;
  // Disallow user scrubbing/seeking, including keyboard-assisted seeks.
  if (Math.abs(video.currentTime - lastAllowedTime) > 1.25) setVideoTime(lastAllowedTime);
});
video.addEventListener('ended', () => {
  if (currentIndex < QUESTIONS.length && !activeQuestion) {
    const q = QUESTIONS[currentIndex];
    setVideoTime(q.time);
    showQuestion();
  }
});
video.addEventListener('play', () => { $('videoCover').hidden = true; });
video.addEventListener('pause', () => {
  if (!activeQuestion && !completed && currentIndex < QUESTIONS.length && !audioLock) {
    $('startVideoBtn').textContent = '▶ Tiếp tục bài giảng';
  }
});
// No native controls are exposed, so students cannot use the timeline to skip questions.
video.controls = false;
video.addEventListener('contextmenu', e => e.preventDefault());

// Mobile browsers may suspend playback when the page is backgrounded; preserve the current checkpoint.
document.addEventListener('visibilitychange', () => {
  if (document.hidden && !activeQuestion) video.pause();
});
