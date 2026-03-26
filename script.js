const STORAGE_KEYS = {
  users: "physio-users",
  session: "physio-session",
  progress: "physio-progress",
  appointments: "physio-appointments-global",
  legacyAppointments: "physio-appointments",
  theme: "physio-theme"
};

const EXERCISES = [
  { id: "neck-1", bodyArea: "Neck pain", name: "Chin Tucks", instructions: "Sit tall, gently pull your chin straight back, and keep your eyes level.", durationOrReps: "2 sets of 10 reps", safetyNote: "Stop if dizziness or radiating arm pain appears." },
  { id: "neck-2", bodyArea: "Neck pain", name: "Upper Trap Stretch", instructions: "Tilt one ear toward the shoulder and hold the stretch without forcing it.", durationOrReps: "20 seconds each side x 3", safetyNote: "Use gentle pressure only." },
  { id: "neck-3", bodyArea: "Neck pain", name: "Neck Rotation", instructions: "Turn your head gently to one side, pause, then return to center with slow breathing.", durationOrReps: "2 sets of 8 reps each side", safetyNote: "Avoid fast turns or pushing through sharp pain." },
  { id: "neck-4", bodyArea: "Neck pain", name: "Shoulder Blade Squeeze", instructions: "Sit tall and draw your shoulder blades back and down without shrugging.", durationOrReps: "2 sets of 12 reps", safetyNote: "Keep the neck relaxed while squeezing." },
  { id: "back-1", bodyArea: "Back pain", name: "Cat-Cow Mobility", instructions: "Move slowly between rounding and extending the spine while breathing steadily.", durationOrReps: "2 sets of 8 reps", safetyNote: "Stay in a pain-free range." },
  { id: "back-2", bodyArea: "Back pain", name: "Pelvic Tilts", instructions: "Lie on your back, flatten the lower back gently into the floor, then release.", durationOrReps: "2 sets of 12 reps", safetyNote: "Avoid holding your breath." },
  { id: "back-3", bodyArea: "Back pain", name: "Child's Pose Reach", instructions: "Sit back toward your heels and reach your hands forward to lengthen the spine gently.", durationOrReps: "20 seconds x 3", safetyNote: "Do not force the hips backward if it causes pain." },
  { id: "back-4", bodyArea: "Back pain", name: "Bird Dog", instructions: "From hands and knees, extend one arm and the opposite leg while keeping the trunk steady.", durationOrReps: "2 sets of 8 reps each side", safetyNote: "Keep the back flat and move slowly." },
  { id: "knee-1", bodyArea: "Knee pain", name: "Straight Leg Raises", instructions: "Keep the knee straight and lift the leg slowly while tightening the thigh.", durationOrReps: "2 sets of 10 reps each side", safetyNote: "Stop if pain increases in the kneecap." },
  { id: "knee-2", bodyArea: "Knee pain", name: "Seated Knee Extensions", instructions: "From a chair, extend the knee until the leg is straight, then lower slowly.", durationOrReps: "2 sets of 12 reps", safetyNote: "Use controlled motion, not momentum." },
  { id: "knee-3", bodyArea: "Knee pain", name: "Mini Sit-to-Stand", instructions: "Rise partway from a chair using both legs evenly, then sit back down with control.", durationOrReps: "2 sets of 10 reps", safetyNote: "Use a higher chair if deep bending hurts." },
  { id: "knee-4", bodyArea: "Knee pain", name: "Hamstring Stretch", instructions: "Place one heel forward, hinge at the hips, and feel a stretch behind the thigh.", durationOrReps: "20 seconds each side x 3", safetyNote: "Keep the spine long and avoid bouncing." },
  { id: "shoulder-1", bodyArea: "Shoulder pain", name: "Wall Slides", instructions: "Stand against a wall and slide the arms upward while keeping shoulders relaxed.", durationOrReps: "2 sets of 10 reps", safetyNote: "Stop before pinching pain starts." },
  { id: "shoulder-2", bodyArea: "Shoulder pain", name: "Pendulum Swings", instructions: "Lean forward and let the arm swing in small circles with relaxed movement.", durationOrReps: "30 seconds each direction", safetyNote: "Movement should feel loose, not forced." },
  { id: "shoulder-3", bodyArea: "Shoulder pain", name: "Towel External Rotation", instructions: "Keep the elbow tucked near the body and rotate the forearm outward using a towel for support.", durationOrReps: "2 sets of 10 reps", safetyNote: "Stay within a comfortable range." },
  { id: "shoulder-4", bodyArea: "Shoulder pain", name: "Cross-Body Stretch", instructions: "Bring one arm across your chest and support it gently with the other arm.", durationOrReps: "20 seconds each side x 3", safetyNote: "Avoid pressing into sharp pain." },
  { id: "posture-1", bodyArea: "Posture / stiffness", name: "Thoracic Extension", instructions: "Place hands behind your head and gently lift the chest upward while seated.", durationOrReps: "2 sets of 8 reps", safetyNote: "Avoid over-arching the lower back." },
  { id: "posture-2", bodyArea: "Posture / stiffness", name: "Doorway Chest Stretch", instructions: "Rest forearms on a doorway and step forward until you feel a chest stretch.", durationOrReps: "20 seconds x 3", safetyNote: "Keep the neck relaxed and shoulders down." },
  { id: "posture-3", bodyArea: "Posture / stiffness", name: "Wall Posture Hold", instructions: "Stand with your head, upper back, and hips near a wall and hold neutral alignment.", durationOrReps: "30 seconds x 3", safetyNote: "Do not force the lower back flat." },
  { id: "posture-4", bodyArea: "Posture / stiffness", name: "Seated March with Tall Spine", instructions: "Sit upright and lift one knee at a time while keeping your chest open.", durationOrReps: "2 sets of 20 alternating reps", safetyNote: "Avoid leaning back during the march." },
  { id: "hip-1", bodyArea: "Hip pain", name: "Glute Bridge", instructions: "Lie on your back with knees bent and lift the hips slowly while squeezing the glutes.", durationOrReps: "2 sets of 12 reps", safetyNote: "Stop if the movement causes back pinching." },
  { id: "hip-2", bodyArea: "Hip pain", name: "Figure Four Stretch", instructions: "Cross one ankle over the opposite knee and gently pull the leg toward you.", durationOrReps: "20 seconds each side x 3", safetyNote: "Keep the stretch mild and steady." },
  { id: "hip-3", bodyArea: "Hip pain", name: "Side Leg Raise", instructions: "Lie on your side and lift the top leg upward with toes facing forward.", durationOrReps: "2 sets of 10 reps each side", safetyNote: "Do not roll the body backward." },
  { id: "hip-4", bodyArea: "Hip pain", name: "Standing Hip Circles", instructions: "Hold a support and move one knee in controlled circles to loosen the joint.", durationOrReps: "10 circles each direction", safetyNote: "Keep the movement slow and smooth." },
  { id: "ankle-1", bodyArea: "Ankle pain", name: "Ankle Pumps", instructions: "Point the toes away and then pull them back toward you in a steady rhythm.", durationOrReps: "2 sets of 15 reps", safetyNote: "Keep the movement gentle after recent injury." },
  { id: "ankle-2", bodyArea: "Ankle pain", name: "Ankle Circles", instructions: "Lift the foot and rotate the ankle through small circles in both directions.", durationOrReps: "10 circles each direction", safetyNote: "Avoid large circles if swelling is high." },
  { id: "ankle-3", bodyArea: "Ankle pain", name: "Calf Stretch", instructions: "Place your hands on a wall and step one foot back until you feel a calf stretch.", durationOrReps: "20 seconds each side x 3", safetyNote: "Keep the heel grounded." },
  { id: "ankle-4", bodyArea: "Ankle pain", name: "Towel Scrunches", instructions: "Use your toes to scrunch a towel toward you while seated.", durationOrReps: "2 sets of 12 reps", safetyNote: "Stop if toe cramps become painful." },
  { id: "wrist-1", bodyArea: "Wrist pain", name: "Wrist Flexor Stretch", instructions: "Extend one arm with palm up and gently pull the fingers back with the other hand.", durationOrReps: "20 seconds each side x 3", safetyNote: "Use light pressure only." },
  { id: "wrist-2", bodyArea: "Wrist pain", name: "Wrist Extensor Stretch", instructions: "Extend one arm with palm down and gently bend the wrist with the opposite hand.", durationOrReps: "20 seconds each side x 3", safetyNote: "Stop if tingling worsens." },
  { id: "wrist-3", bodyArea: "Wrist pain", name: "Prayer Stretch", instructions: "Press the palms together and lower the hands until a stretch is felt in the wrists.", durationOrReps: "20 seconds x 3", safetyNote: "Do not force the elbows outward." },
  { id: "wrist-4", bodyArea: "Wrist pain", name: "Fist Open-Close", instructions: "Make a gentle fist and then spread the fingers wide to improve mobility.", durationOrReps: "2 sets of 15 reps", safetyNote: "Keep the motion relaxed and easy." },
  { id: "elbow-1", bodyArea: "Elbow pain", name: "Elbow Flexion-Extension", instructions: "Bend and straighten the elbow slowly through a comfortable range.", durationOrReps: "2 sets of 12 reps", safetyNote: "Avoid locking the elbow forcefully." },
  { id: "elbow-2", bodyArea: "Elbow pain", name: "Forearm Rotation", instructions: "Keep the elbow by your side and rotate the palm up and down slowly.", durationOrReps: "2 sets of 10 reps", safetyNote: "Move only in a pain-tolerable range." },
  { id: "elbow-3", bodyArea: "Elbow pain", name: "Towel Grip Squeeze", instructions: "Hold a rolled towel and squeeze gently for a few seconds, then release.", durationOrReps: "10 squeezes of 5 seconds", safetyNote: "Use only mild effort." },
  { id: "elbow-4", bodyArea: "Elbow pain", name: "Triceps Stretch", instructions: "Raise one arm overhead and bend the elbow while supporting it with the other hand.", durationOrReps: "20 seconds each side x 3", safetyNote: "Avoid pulling aggressively." },
  { id: "sciatica-1", bodyArea: "Sciatica", name: "Sciatic Nerve Glide", instructions: "Sit tall, extend one knee gently, then relax while moving slowly with the breath.", durationOrReps: "2 sets of 8 reps each side", safetyNote: "Stop if symptoms shoot farther down the leg." },
  { id: "sciatica-2", bodyArea: "Sciatica", name: "Knee-to-Chest", instructions: "Lie on your back and bring one knee toward the chest while keeping the other leg relaxed.", durationOrReps: "20 seconds each side x 3", safetyNote: "Keep the low back relaxed." },
  { id: "sciatica-3", bodyArea: "Sciatica", name: "Piriformis Stretch", instructions: "Cross one ankle over the opposite knee and gently draw the legs toward the body.", durationOrReps: "20 seconds each side x 3", safetyNote: "Ease off if numbness increases." },
  { id: "sciatica-4", bodyArea: "Sciatica", name: "Prone Press-Up", instructions: "Lie on your stomach and press up gently through the arms while the hips stay down.", durationOrReps: "2 sets of 8 reps", safetyNote: "Only go as high as comfortable in the back." }
];

const state = {
  authMode: "login",
  isAuthOpen: false,
  currentUser: null,
  progressEntries: [],
  appointments: [],
  allAppointments: []
};

const elements = {
  landingView: document.getElementById("landing-view"),
  authView: document.getElementById("auth-view"),
  dashboardView: document.getElementById("dashboard-view"),
  openAuthButton: document.getElementById("open-auth-button"),
  themeToggle: document.getElementById("theme-toggle"),
  heroLoginButton: document.getElementById("hero-login-button"),
  heroSignupButton: document.getElementById("hero-signup-button"),
  closeAuthButton: document.getElementById("close-auth-button"),
  authTitle: document.getElementById("auth-title"),
  authSubtitle: document.getElementById("auth-subtitle"),
  authSwitchCopy: document.getElementById("auth-switch-copy"),
  authSwitchButton: document.getElementById("auth-switch-button"),
  authFeedback: document.getElementById("auth-feedback"),
  loginForm: document.getElementById("login-form"),
  signupForm: document.getElementById("signup-form"),
  loginRole: document.getElementById("login-role"),
  doctorNameField: document.getElementById("doctor-name-field"),
  doctorNameInput: document.getElementById("doctor-name-input"),
  dashboardKicker: document.getElementById("dashboard-kicker"),
  welcomeHeading: document.getElementById("welcome-heading"),
  todayDate: document.getElementById("today-date"),
  logoutButton: document.getElementById("logout-button"),
  tabButtons: Array.from(document.querySelectorAll(".tab-button")),
  panels: Array.from(document.querySelectorAll("[data-panel]")),
  progressForm: document.getElementById("progress-form"),
  appointmentForm: document.getElementById("appointment-form"),
  progressFeedback: document.getElementById("progress-feedback"),
  appointmentFeedback: document.getElementById("appointment-feedback"),
  appointmentHourSelect: document.getElementById("appointment-hour-select"),
  appointmentMinuteSelect: document.getElementById("appointment-minute-select"),
  appointmentMeridiemSelect: document.getElementById("appointment-meridiem-select"),
  progressList: document.getElementById("progress-list"),
  recentProgressList: document.getElementById("recent-progress-list"),
  upcomingAppointmentsList: document.getElementById("upcoming-appointments-list"),
  appointmentsUpcoming: document.getElementById("appointments-upcoming"),
  appointmentsCompleted: document.getElementById("appointments-completed"),
  exerciseFilter: document.getElementById("exercise-filter"),
  exerciseList: document.getElementById("exercise-list"),
  metricProgressCount: document.getElementById("metric-progress-count"),
  metricAveragePain: document.getElementById("metric-average-pain"),
  metricUpcomingCount: document.getElementById("metric-upcoming-count"),
  metricLastUpdate: document.getElementById("metric-last-update"),
  adminAppointmentsList: document.getElementById("admin-appointments-list"),
  adminStatusFilter: document.getElementById("admin-status-filter"),
  metricAdminTotal: document.getElementById("metric-admin-total"),
  metricAdminUpcoming: document.getElementById("metric-admin-upcoming"),
  metricAdminCustomers: document.getElementById("metric-admin-customers")
};

document.addEventListener("DOMContentLoaded", init);

function init() {
  applyTheme(readStorage(STORAGE_KEYS.theme, "light"));
  seedDefaultUsers();
  migrateLegacyAppointments();
  hydrateSession();
  bindEvents();
  toggleDoctorNameField();
  setTodayDate();
  populateTimeSelectors();
  renderExercises(elements.exerciseFilter.value);
  renderApp();
}

function bindEvents() {
  elements.openAuthButton.addEventListener("click", () => openAuth("login"));
  elements.themeToggle.addEventListener("click", toggleTheme);
  elements.heroLoginButton.addEventListener("click", () => openAuth("login"));
  elements.heroSignupButton.addEventListener("click", () => openAuth("signup"));
  elements.closeAuthButton.addEventListener("click", closeAuth);
  elements.authSwitchButton.addEventListener("click", toggleAuthMode);
  elements.loginRole.addEventListener("change", toggleDoctorNameField);
  elements.loginForm.addEventListener("submit", handleLogin);
  elements.signupForm.addEventListener("submit", handleSignup);
  elements.logoutButton.addEventListener("click", logout);
  elements.progressForm.addEventListener("submit", handleProgressSave);
  elements.appointmentForm.addEventListener("submit", handleAppointmentSave);
  elements.exerciseFilter.addEventListener("change", handleExerciseFilterChange);
  elements.adminStatusFilter.addEventListener("change", renderAdminAppointments);
  elements.tabButtons.forEach((button) => button.addEventListener("click", () => setActiveSection(button.dataset.section)));
}

function toggleDoctorNameField() {
  const isDoctor = elements.loginRole.value === "admin";
  elements.doctorNameField.classList.toggle("hidden", !isDoctor);
  elements.doctorNameInput.required = isDoctor;
  if (!isDoctor) {
    elements.doctorNameInput.value = "";
  }
}

function handleExerciseFilterChange(event) {
  renderExercises(event.target.value);
}

function toggleTheme() {
  const nextTheme = document.body.classList.contains("dark-theme") ? "light" : "dark";
  applyTheme(nextTheme);
  writeStorage(STORAGE_KEYS.theme, nextTheme);
}

function applyTheme(theme) {
  const isDark = theme === "dark";
  document.body.classList.toggle("dark-theme", isDark);
  elements.themeToggle.textContent = isDark ? "Light Mode" : "Dark Mode";
}

function seedDefaultUsers() {
  const users = readStorage(STORAGE_KEYS.users, []);
  const defaults = [
    { name: "Demo User", email: "demo@physio.com", password: "demo123", role: "patient" },
    { name: "Dr. Meera", email: "doctor@physio.com", password: "admin123", role: "admin" }
  ];
  let changed = false;
  defaults.forEach((item) => {
    const existing = users.find((user) => user.email.toLowerCase() === item.email.toLowerCase());
    if (!existing) {
      users.push(item);
      changed = true;
    } else if (!existing.role) {
      existing.role = item.role;
      changed = true;
    }
  });
  if (changed) writeStorage(STORAGE_KEYS.users, users);
}

function migrateLegacyAppointments() {
  const legacy = readStorage(STORAGE_KEYS.legacyAppointments, null);
  const globalAppointments = readStorage(STORAGE_KEYS.appointments, []);
  if (!legacy || Array.isArray(legacy)) return;
  let changed = false;
  Object.entries(legacy).forEach(([email, appointments]) => {
    appointments.forEach((appointment) => {
      if (globalAppointments.some((item) => item.id === appointment.id)) return;
      globalAppointments.push({
        id: appointment.id || createId(),
        patientEmail: email,
        patientName: findUserName(email),
        date: appointment.date,
        time: appointment.time || "09:00",
        titleOrTherapist: appointment.titleOrTherapist || "Therapy Session",
        sessionType: appointment.sessionType || "Physio session",
        problemArea: appointment.problemArea || "Not specified",
        notes: appointment.notes || "",
        status: appointment.status || "Upcoming",
        createdAt: appointment.createdAt || new Date().toISOString()
      });
      changed = true;
    });
  });
  if (changed) writeStorage(STORAGE_KEYS.appointments, globalAppointments);
}

function hydrateSession() {
  const session = readStorage(STORAGE_KEYS.session, null);
  state.allAppointments = readStorage(STORAGE_KEYS.appointments, []);
  if (!session) return resetUserState();
  state.currentUser = session;
  state.progressEntries = getUserScopedData(STORAGE_KEYS.progress);
  state.appointments = getAppointmentsForCurrentUser();
}

function toggleAuthMode() {
  state.authMode = state.authMode === "login" ? "signup" : "login";
  state.isAuthOpen = true;
  clearFeedback();
  renderAuthMode();
}

function openAuth(mode = "login") {
  state.authMode = mode;
  state.isAuthOpen = true;
  clearFeedback();
  renderApp();
}

function closeAuth() {
  state.isAuthOpen = false;
  clearFeedback();
  renderApp();
}

function renderAuthMode() {
  const isLogin = state.authMode === "login";
  elements.loginForm.classList.toggle("hidden", !isLogin);
  elements.signupForm.classList.toggle("hidden", isLogin);
  elements.authTitle.textContent = isLogin ? "Login to your recovery dashboard" : "Create your recovery account";
  elements.authSubtitle.textContent = isLogin
    ? "Use your patient or doctor account to continue tracking therapy sessions and care plans."
    : "Start saving your recovery logs, therapy sessions, and exercise guidance in one secure space.";
  elements.authSwitchCopy.textContent = isLogin ? "New customer?" : "Already have an account?";
  elements.authSwitchButton.textContent = isLogin ? "Create an account" : "Login instead";
}

function handleLogin(event) {
  event.preventDefault();
  clearFeedback();
  const formData = new FormData(event.currentTarget);
  const role = String(formData.get("role"));
  const doctorDisplayName = String(formData.get("doctorDisplayName") || "").trim();
  const email = String(formData.get("email")).trim().toLowerCase();
  const password = String(formData.get("password")).trim();
  const users = readStorage(STORAGE_KEYS.users, []);
  const matchedUser = users.find((user) => user.email.toLowerCase() === email && user.password === password && (user.role || "patient") === role);
  if (!email || !password) return setFeedback(elements.authFeedback, "Please enter both email and password.");
  if (role === "admin" && !doctorDisplayName) return setFeedback(elements.authFeedback, "Please enter the doctor name.");
  if (!matchedUser) return setFeedback(elements.authFeedback, "Invalid login. Check the selected role or create a patient account.");
  completeLogin(role === "admin" ? { ...matchedUser, name: doctorDisplayName } : matchedUser);
  event.currentTarget.reset();
  toggleDoctorNameField();
}

function handleSignup(event) {
  event.preventDefault();
  clearFeedback();
  const formData = new FormData(event.currentTarget);
  const name = String(formData.get("name")).trim();
  const email = String(formData.get("email")).trim().toLowerCase();
  const password = String(formData.get("password")).trim();
  const confirmPassword = String(formData.get("confirmPassword")).trim();
  const users = readStorage(STORAGE_KEYS.users, []);
  if (!name || !email || !password || !confirmPassword) return setFeedback(elements.authFeedback, "Please complete every signup field.");
  if (password.length < 6) return setFeedback(elements.authFeedback, "Use a password with at least 6 characters.");
  if (password !== confirmPassword) return setFeedback(elements.authFeedback, "Passwords do not match.");
  if (users.some((user) => user.email.toLowerCase() === email)) return setFeedback(elements.authFeedback, "An account with this email already exists. Please login instead.");
  const newUser = { name, email, password, role: "patient" };
  users.push(newUser);
  writeStorage(STORAGE_KEYS.users, users);
  completeLogin(newUser);
  event.currentTarget.reset();
}

function completeLogin(user) {
  state.currentUser = { name: user.name, email: user.email, role: user.role || "patient" };
  writeStorage(STORAGE_KEYS.session, state.currentUser);
  state.progressEntries = getUserScopedData(STORAGE_KEYS.progress);
  state.allAppointments = readStorage(STORAGE_KEYS.appointments, []);
  state.appointments = getAppointmentsForCurrentUser();
  state.isAuthOpen = false;
  clearFeedback();
  renderApp();
}

function logout() {
  writeStorage(STORAGE_KEYS.session, null);
  resetUserState();
  state.allAppointments = readStorage(STORAGE_KEYS.appointments, []);
  clearFeedback();
  elements.loginForm.reset();
  elements.signupForm.reset();
  state.authMode = "login";
  state.isAuthOpen = false;
  renderApp();
  toggleDoctorNameField();
}

function resetUserState() {
  state.currentUser = null;
  state.progressEntries = [];
  state.appointments = [];
}

function renderApp() {
  const authenticated = Boolean(state.currentUser);
  elements.landingView.classList.toggle("hidden", authenticated || state.isAuthOpen);
  elements.authView.classList.toggle("hidden", authenticated || !state.isAuthOpen);
  elements.dashboardView.classList.toggle("hidden", !authenticated);
  if (!authenticated) return renderAuthMode();

  const isAdmin = state.currentUser.role === "admin";
  elements.dashboardKicker.textContent = isAdmin ? "Doctor Admin Console" : "Personal Recovery Space";
  elements.welcomeHeading.textContent = isAdmin ? `Welcome, ${state.currentUser.name}` : `Hello, ${state.currentUser.name}`;
  getTabButton("admin").classList.toggle("hidden", !isAdmin);
  ["overview", "progress", "appointments", "exercises"].forEach((section) => {
    getTabButton(section).classList.toggle("hidden", isAdmin);
  });
  getPanel("admin").classList.toggle("hidden", !isAdmin);

  if (isAdmin) {
    setActiveSection("admin");
    return renderAdminAppointments();
  }

  state.allAppointments = readStorage(STORAGE_KEYS.appointments, []);
  state.appointments = getAppointmentsForCurrentUser();
  renderMetrics();
  renderProgressEntries();
  renderAppointments();
  renderExercises(elements.exerciseFilter.value);
  setActiveSection(getActiveSection() === "admin" ? "overview" : getActiveSection());
}

function setActiveSection(sectionName) {
  const panel = getPanel(sectionName);
  const relatedButton = getTabButton(sectionName);
  if (!panel || (relatedButton && relatedButton.classList.contains("hidden"))) {
    sectionName = state.currentUser?.role === "admin" ? "admin" : "overview";
  }
  elements.tabButtons.forEach((button) => button.classList.toggle("tab-button--active", button.dataset.section === sectionName));
  elements.panels.forEach((item) => {
    const isAdmin = state.currentUser?.role === "admin";
    const shouldShow = item.dataset.panel === sectionName;
    if (isAdmin) return item.classList.toggle("hidden", !shouldShow);
    const button = getTabButton(item.dataset.panel);
    item.classList.toggle("hidden", (button && button.classList.contains("hidden")) || !shouldShow);
  });
  const nextPanel = getPanel(sectionName);
  if (nextPanel) {
    nextPanel.classList.remove("fade-switch");
    void nextPanel.offsetWidth;
    nextPanel.classList.add("fade-switch");
  }
}

function handleProgressSave(event) {
  event.preventDefault();
  if (!requireAuth("patient")) return;
  const formData = new FormData(event.currentTarget);
  const entry = {
    id: createId(),
    date: String(formData.get("date")),
    bodyArea: String(formData.get("bodyArea")),
    painLevel: Number(formData.get("painLevel")),
    completedExercises: String(formData.get("completedExercises")).trim(),
    notes: String(formData.get("notes")).trim(),
    status: String(formData.get("status"))
  };
  state.progressEntries.unshift(entry);
  persistUserScopedData(STORAGE_KEYS.progress, state.progressEntries);
  event.currentTarget.reset();
  setFeedback(elements.progressFeedback, "Recovery progress saved.");
  renderMetrics();
  renderProgressEntries();
}

function handleAppointmentSave(event) {
  event.preventDefault();
  if (!requireAuth("patient")) return;
  const formData = new FormData(event.currentTarget);
  const appointment = {
    id: createId(),
    patientEmail: state.currentUser.email,
    patientName: state.currentUser.name,
    date: String(formData.get("date")),
    time: buildStoredTime(
      String(formData.get("appointmentHour") || ""),
      String(formData.get("appointmentMinute") || ""),
      String(formData.get("appointmentMeridiem") || "")
    ),
    titleOrTherapist: String(formData.get("titleOrTherapist")).trim(),
    sessionType: String(formData.get("sessionType")).trim(),
    problemArea: String(formData.get("problemArea")),
    notes: String(formData.get("notes")).trim(),
    status: String(formData.get("status")),
    createdAt: new Date().toISOString()
  };
  state.allAppointments.unshift(appointment);
  writeStorage(STORAGE_KEYS.appointments, state.allAppointments);
  state.appointments = getAppointmentsForCurrentUser();
  event.currentTarget.reset();
  setFeedback(elements.appointmentFeedback, "Appointment saved.");
  renderMetrics();
  renderAppointments();
}

function renderMetrics() {
  const averagePain = state.progressEntries.length ? (state.progressEntries.reduce((sum, entry) => sum + entry.painLevel, 0) / state.progressEntries.length).toFixed(1) : "0";
  const upcomingCount = state.appointments.filter((item) => item.status === "Upcoming").length;
  const latestLog = state.progressEntries[0]?.date ? formatDate(state.progressEntries[0].date) : "No logs yet";
  elements.metricProgressCount.textContent = String(state.progressEntries.length);
  elements.metricAveragePain.textContent = averagePain;
  elements.metricUpcomingCount.textContent = String(upcomingCount);
  elements.metricLastUpdate.textContent = latestLog;
}

function renderProgressEntries() {
  const sorted = [...state.progressEntries].sort((a, b) => new Date(b.date) - new Date(a.date));
  renderCardList(elements.progressList, sorted, (entry) => `
    <article class="entry-card">
      <div class="entry-card__top">
        <div><h4>${escapeHtml(entry.bodyArea)}</h4><p>${formatDate(entry.date)}</p></div>
        <span class="pill">${escapeHtml(entry.status)}</span>
      </div>
      <p><strong>Pain level:</strong> ${entry.painLevel}/10</p>
      <p><strong>Completed:</strong> ${escapeHtml(entry.completedExercises)}</p>
      <p>${escapeHtml(entry.notes)}</p>
    </article>
  `, "No progress entries yet. Add your first recovery log to start tracking improvement.");
  renderCardList(elements.recentProgressList, sorted.slice(0, 3), (entry) => `
    <article class="entry-card">
      <div class="entry-card__top">
        <div><h4>${escapeHtml(entry.bodyArea)}</h4><p>${formatDate(entry.date)}</p></div>
        <span class="pill">${entry.painLevel}/10 pain</span>
      </div>
      <p>${escapeHtml(entry.status)} and completed ${escapeHtml(entry.completedExercises)}.</p>
    </article>
  `, "Recent recovery activity will appear here.");
}

function renderAppointments() {
  const sorted = [...state.appointments].sort((a, b) => combineDateTime(a.date, a.time) - combineDateTime(b.date, b.time));
  const upcoming = sorted.filter((item) => item.status === "Upcoming");
  const completed = [...sorted.filter((item) => item.status === "Completed")].reverse();
  renderCardList(elements.appointmentsUpcoming, upcoming, appointmentCardTemplate, "No upcoming sessions yet.");
  renderCardList(elements.upcomingAppointmentsList, upcoming.slice(0, 3), appointmentCardTemplate, "Your next therapy visits will show here.");
  renderCardList(elements.appointmentsCompleted, completed, appointmentCardTemplate, "Completed sessions will appear here after you mark them finished.");
}

function renderAdminAppointments() {
  const filter = elements.adminStatusFilter.value;
  const sorted = [...state.allAppointments].sort((a, b) => combineDateTime(a.date, a.time) - combineDateTime(b.date, b.time));
  const filtered = filter === "all" ? sorted : sorted.filter((appointment) => appointment.status === filter);
  elements.metricAdminTotal.textContent = String(state.allAppointments.length);
  elements.metricAdminUpcoming.textContent = String(state.allAppointments.filter((appointment) => appointment.status === "Upcoming").length);
  elements.metricAdminCustomers.textContent = String(new Set(state.allAppointments.map((appointment) => appointment.patientEmail)).size);
  renderCardList(elements.adminAppointmentsList, filtered, (appointment) => `
    <article class="entry-card admin-appointment">
      <div class="entry-card__top">
        <div><h4>${escapeHtml(appointment.patientName || "Unknown patient")}</h4><p>${escapeHtml(appointment.patientEmail || "")}</p></div>
        <span class="pill ${appointment.status === "Completed" ? "pill--status-complete" : "pill--status-upcoming"}">${escapeHtml(appointment.status)}</span>
      </div>
      <div class="admin-appointment__grid">
        <div class="admin-appointment__cell"><span>Date</span><strong>${formatDate(appointment.date)}</strong></div>
        <div class="admin-appointment__cell"><span>Time</span><strong>${formatTime(appointment.time)}</strong></div>
        <div class="admin-appointment__cell"><span>Problem</span><strong>${escapeHtml(appointment.problemArea || "Not specified")}</strong></div>
        <div class="admin-appointment__cell"><span>Session</span><strong>${escapeHtml(appointment.sessionType)}</strong></div>
      </div>
      <p><strong>Doctor / title:</strong> ${escapeHtml(appointment.titleOrTherapist)}</p>
      <p>${escapeHtml(appointment.notes || "No extra notes added.")}</p>
    </article>
  `, "No appointments match this filter yet.");
}

function renderExercises(selectedArea) {
  renderCardList(elements.exerciseList, EXERCISES.filter((exercise) => exercise.bodyArea === selectedArea), (exercise) => `
    <article class="exercise-card">
      <div class="exercise-card__top">
        <div><h4>${escapeHtml(exercise.name)}</h4><p>${escapeHtml(exercise.bodyArea)}</p></div>
        <span class="pill pill--accent">${escapeHtml(exercise.durationOrReps)}</span>
      </div>
      <p>${escapeHtml(exercise.instructions)}</p>
      <div class="entry-meta"><span class="pill pill--warning">${escapeHtml(exercise.safetyNote)}</span></div>
    </article>
  `, "No exercises found for this area.");
}

function appointmentCardTemplate(appointment) {
  return `
    <article class="entry-card">
      <div class="entry-card__top">
        <div><h4>${escapeHtml(appointment.titleOrTherapist)}</h4><p>${formatDate(appointment.date)} at ${formatTime(appointment.time)}</p></div>
        <span class="pill ${appointment.status === "Completed" ? "pill--status-complete" : "pill--status-upcoming"}">${escapeHtml(appointment.status)}</span>
      </div>
      <p><strong>Main problem:</strong> ${escapeHtml(appointment.problemArea || "Not specified")}</p>
      <p><strong>Session type:</strong> ${escapeHtml(appointment.sessionType)}</p>
      <p>${escapeHtml(appointment.notes)}</p>
    </article>
  `;
}

function renderCardList(container, items, template, emptyMessage) {
  container.innerHTML = items.length ? items.map(template).join("") : `<div class="empty-state">${emptyMessage}</div>`;
}

function populateTimeSelectors() {
  const hourOptions = ['<option value="">Hour</option>'];
  const minuteOptions = ['<option value="">Minute</option>'];

  for (let hour = 1; hour <= 24; hour += 1) {
    hourOptions.push(`<option value="${hour}">${String(hour).padStart(2, "0")}</option>`);
  }

  for (let minute = 1; minute <= 60; minute += 1) {
    minuteOptions.push(`<option value="${minute}">${String(minute).padStart(2, "0")}</option>`);
  }

  elements.appointmentHourSelect.innerHTML = hourOptions.join("");
  elements.appointmentMinuteSelect.innerHTML = minuteOptions.join("");
}

function buildStoredTime(hourValue, minuteValue, meridiem) {
  const hour = Number(hourValue);
  const minute = Number(minuteValue);

  if (!hour || !minute || !meridiem) {
    return "";
  }

  let normalizedHour = hour % 12;
  if (meridiem === "PM") {
    normalizedHour += 12;
  }

  return `${String(normalizedHour).padStart(2, "0")}:${String(minute % 60).padStart(2, "0")}`;
}

function requireAuth(role) {
  if (!state.currentUser) {
    setFeedback(elements.authFeedback, "Please login to access the dashboard.");
    renderApp();
    return false;
  }
  return !role || state.currentUser.role === role;
}

function setTodayDate() {
  elements.todayDate.textContent = new Date().toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short", year: "numeric" });
}

function getUserScopedData(storageKey) {
  const allData = readStorage(storageKey, {});
  return state.currentUser ? allData[state.currentUser.email] || [] : [];
}

function persistUserScopedData(storageKey, data) {
  const allData = readStorage(storageKey, {});
  allData[state.currentUser.email] = data;
  writeStorage(storageKey, allData);
}

function getAppointmentsForCurrentUser() {
  if (!state.currentUser || state.currentUser.role === "admin") return [];
  return state.allAppointments.filter((appointment) => appointment.patientEmail === state.currentUser.email);
}

function getActiveSection() {
  return elements.tabButtons.find((button) => button.classList.contains("tab-button--active"))?.dataset.section || "overview";
}

function getTabButton(section) { return elements.tabButtons.find((button) => button.dataset.section === section); }
function getPanel(section) { return elements.panels.find((panel) => panel.dataset.panel === section); }

function findUserName(email) {
  return readStorage(STORAGE_KEYS.users, []).find((user) => user.email.toLowerCase() === email.toLowerCase())?.name || email;
}

function combineDateTime(date, time) { return new Date(`${date}T${time || "09:00"}`); }

function formatDate(value) {
  return new Date(value).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
}

function formatTime(value) {
  if (!value) return "Not set";
  const [hours = "0", minutes = "0"] = value.split(":");
  const date = new Date();
  date.setHours(Number(hours), Number(minutes), 0, 0);
  return date.toLocaleTimeString("en-IN", { hour: "numeric", minute: "2-digit" });
}

function readStorage(key, fallbackValue) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallbackValue;
  } catch {
    return fallbackValue;
  }
}

function writeStorage(key, value) {
  if (value === null) return localStorage.removeItem(key);
  localStorage.setItem(key, JSON.stringify(value));
}

function setFeedback(element, message) { element.textContent = message; }

function clearFeedback() {
  elements.authFeedback.textContent = "";
  elements.progressFeedback.textContent = "";
  elements.appointmentFeedback.textContent = "";
}

function createId() {
  if (window.crypto && typeof window.crypto.randomUUID === "function") return window.crypto.randomUUID();
  return `id-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function escapeHtml(text) {
  return String(text)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}
