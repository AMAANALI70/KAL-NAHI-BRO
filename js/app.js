/* ============================================
   KALNAHIBRO — Application Core v2.0
   ============================================ */

(function () {
  'use strict';

  // ───── Storage Keys ─────
  const STATE_KEY = 'knb_state';
  const THEME_KEY = 'knb_theme';
  const USER_KEY = 'knb_user';
  const SETTINGS_KEY = 'knb_settings';

  // ───── Default Data ─────
  const defaultHabits = [
    { id: 'h1', name: 'Wake up at 5 AM', color: '#6366F1', streak: 14, target: 30, completedToday: false, history: {} },
    { id: 'h2', name: 'Workout', color: '#10B981', streak: 7, target: 30, completedToday: false, history: {} },
    { id: 'h3', name: 'Read 30 min', color: '#F59E0B', streak: 21, target: 30, completedToday: false, history: {} },
    { id: 'h4', name: 'No social media', color: '#EF4444', streak: 5, target: 30, completedToday: false, history: {} },
    { id: 'h5', name: 'Deep work 4hrs', color: '#8B5CF6', streak: 10, target: 30, completedToday: false, history: {} },
  ];

  const defaultTasks = [
    { id: 't1', title: 'Ship landing page v2', priority: 'high', due: 'Today', column: 'aaj' },
    { id: 't2', title: 'Review API documentation', priority: 'medium', due: 'Today', column: 'aaj' },
    { id: 't3', title: 'Fix auth bug in staging', priority: 'high', due: 'Tomorrow', column: 'progress' },
    { id: 't4', title: 'Design system audit', priority: 'low', due: 'This week', column: 'progress' },
    { id: 't5', title: 'Database migration script', priority: 'medium', due: 'Done', column: 'done' },
    { id: 't6', title: 'User onboarding flow', priority: 'high', due: 'Done', column: 'done' },
  ];

  // ───── State ─────
  let state = loadState();
  let user = loadUser();
  let appSettings = loadSettings();

  function loadState() {
    try {
      const saved = localStorage.getItem(STATE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        const today = dateKey(new Date());
        if (parsed.lastDate !== today) {
          parsed.habits = (parsed.habits || []).map(h => ({ ...h, completedToday: false }));
          parsed.lastDate = today;
        }
        return parsed;
      }
    } catch (e) { /* ignore */ }
    return {
      habits: generateHabitHistories(defaultHabits),
      tasks: [...defaultTasks],
      lastDate: dateKey(new Date()),
    };
  }

  function loadUser() {
    try {
      const saved = localStorage.getItem(USER_KEY);
      if (saved) return JSON.parse(saved);
    } catch (e) { /* ignore */ }
    return null;
  }

  function loadSettings() {
    try {
      const saved = localStorage.getItem(SETTINGS_KEY);
      if (saved) return JSON.parse(saved);
    } catch (e) { /* ignore */ }
    return { soundEnabled: false };
  }

  function generateHabitHistories(habits) {
    return habits.map(h => {
      const history = {};
      const today = new Date();
      for (let i = 1; i <= 90; i++) {
        const d = new Date(today);
        d.setDate(d.getDate() - i);
        const key = dateKey(d);
        history[key] = Math.random() > 0.3 ? 1 : 0;
      }
      return { ...h, history };
    });
  }

  function saveState() {
    localStorage.setItem(STATE_KEY, JSON.stringify(state));
  }

  function saveUser() {
    localStorage.setItem(USER_KEY, JSON.stringify(user));
  }

  function saveSettings() {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(appSettings));
  }

  function dateKey(date) {
    return date.toISOString().split('T')[0];
  }

  // ───── Theme ─────
  function initTheme() {
    const saved = localStorage.getItem(THEME_KEY);
    const theme = saved || 'light';
    document.documentElement.setAttribute('data-theme', theme);
    const toggle = document.getElementById('settings-dark-mode');
    if (toggle) toggle.checked = theme === 'dark';
  }

  function toggleTheme() {
    const current = document.documentElement.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem(THEME_KEY, next);
    const toggle = document.getElementById('settings-dark-mode');
    if (toggle) toggle.checked = next === 'dark';
    playSound('toggle');
  }

  // ───── Sound ─────
  const audioCtx = typeof AudioContext !== 'undefined' ? new AudioContext() : null;

  function playSound(type) {
    if (!appSettings.soundEnabled || !audioCtx) return;
    try {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      gain.gain.value = 0.08;

      if (type === 'complete') {
        osc.frequency.value = 880;
        gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.25);
        osc.start(audioCtx.currentTime);
        osc.stop(audioCtx.currentTime + 0.25);
      } else if (type === 'toggle') {
        osc.frequency.value = 600;
        gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.1);
        osc.start(audioCtx.currentTime);
        osc.stop(audioCtx.currentTime + 0.1);
      } else if (type === 'success') {
        osc.frequency.value = 523;
        osc.start(audioCtx.currentTime);
        osc.frequency.setValueAtTime(659, audioCtx.currentTime + 0.1);
        osc.frequency.setValueAtTime(784, audioCtx.currentTime + 0.2);
        gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.4);
        osc.stop(audioCtx.currentTime + 0.4);
      }
    } catch (e) { /* ignore audio errors */ }
  }

  // ───── Confetti ─────
  function launchConfetti() {
    const container = document.getElementById('confetti-container');
    if (!container) return;
    container.innerHTML = '';
    container.classList.add('active');
    const colors = ['#6366F1', '#10B981', '#F59E0B', '#EC4899', '#8B5CF6', '#06B6D4', '#EF4444', '#F97316'];
    for (let i = 0; i < 60; i++) {
      const piece = document.createElement('div');
      piece.className = 'confetti-piece';
      piece.style.setProperty('--x', `${(Math.random() - 0.5) * 100}vw`);
      piece.style.setProperty('--r', `${Math.random() * 720 - 360}deg`);
      piece.style.left = `${Math.random() * 100}%`;
      piece.style.background = colors[Math.floor(Math.random() * colors.length)];
      piece.style.animationDelay = `${Math.random() * 0.3}s`;
      piece.style.animationDuration = `${1.5 + Math.random() * 1.5}s`;
      container.appendChild(piece);
    }
    setTimeout(() => {
      container.classList.remove('active');
      container.innerHTML = '';
    }, 3500);
  }

  // ───── Dynamic Greeting ─────
  function getGreeting() {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 17) return 'Good afternoon';
    return 'Good evening';
  }

  function updateGreeting() {
    const titleEl = document.getElementById('hero-greeting');
    const subtitleEl = document.getElementById('hero-subtitle');
    if (!titleEl) return;

    if (user) {
      titleEl.textContent = `${getGreeting()}, ${user.name}.`;
      if (subtitleEl) subtitleEl.textContent = 'Kal nahi bro.';
    } else {
      titleEl.textContent = 'Kal nahi bro.';
      if (subtitleEl) subtitleEl.textContent = 'Aaj kamainga toh kal khainga.';
    }
  }

  function updateProfileUI() {
    const name = user ? user.name : 'Guest';
    const initial = name.charAt(0).toUpperCase();

    const sidebarAvatar = document.querySelector('.sidebar-profile .profile-avatar');
    const sidebarName = document.querySelector('.sidebar-profile .profile-name');
    const topbarAvatar = document.getElementById('topbar-avatar');

    if (sidebarAvatar) sidebarAvatar.textContent = initial;
    if (sidebarName) sidebarName.textContent = name;
    if (topbarAvatar) topbarAvatar.textContent = initial;
  }

  // ───── Dynamic Performance Insights ─────
  function generateInsight() {
    const totalHabits = state.habits.length;
    const completedHabits = state.habits.filter(h => h.completedToday).length;
    const maxStreak = state.habits.reduce((max, h) => Math.max(max, h.streak), 0);
    const habitsAtRisk = state.habits.filter(h => h.streak > 0 && h.streak < 3 && !h.completedToday).length;
    const fullStreakHabits = state.habits.filter(h => h.streak >= 7).length;
    const totalTasks = state.tasks.length;
    const doneTasks = state.tasks.filter(t => t.column === 'done').length;
    const pendingTasks = state.tasks.filter(t => t.column === 'aaj').length;
    const taskCompletionRate = totalTasks > 0 ? Math.round((doneTasks / totalTasks) * 100) : 0;
    const habitPercent = totalHabits > 0 ? Math.round((completedHabits / totalHabits) * 100) : 0;

    // Build insights based on real data, prioritized by urgency
    const insights = [];

    if (fullStreakHabits >= 3) {
      insights.push(`${fullStreakHabits} habits at full streak. Lethal consistency.`);
    }
    if (habitsAtRisk > 0) {
      insights.push(`Streak at risk. Don't fold.`);
    }
    if (pendingTasks > 4) {
      insights.push(`Tasks stacking up. Aaj kar le.`);
    }
    if (habitPercent === 100 && totalHabits > 0) {
      insights.push(`All habits done today. Machine mode. 🔥`);
    }
    if (maxStreak >= 21) {
      insights.push(`${maxStreak}-day streak. You've become the habit.`);
    }
    if (taskCompletionRate >= 70) {
      insights.push(`Task completion: ${taskCompletionRate}%. Momentum building.`);
    }
    if (taskCompletionRate > 0 && taskCompletionRate < 40) {
      insights.push(`Task completion: ${taskCompletionRate}%. Room to grow.`);
    }
    if (habitPercent >= 50 && habitPercent < 100 && totalHabits > 0) {
      insights.push(`${habitPercent}% habits done. Finish strong.`);
    }
    if (completedHabits === 0 && totalHabits > 0) {
      insights.push(`No habits done yet. The day's still yours.`);
    }

    // Fallbacks
    if (insights.length === 0) {
      insights.push('Momentum building. Keep pushing.');
    }

    return insights[0]; // Return highest priority insight
  }

  function updateInsight() {
    const el = document.getElementById('insight-text');
    const dashInsight = document.getElementById('dashboard-insight-text');
    const insight = generateInsight();
    if (el) el.textContent = insight;
    if (dashInsight) dashInsight.textContent = insight;
  }

  // ───── Router ─────
  function navigateTo(page) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('page-active'));
    document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));

    const pageEl = document.getElementById(`page-${page}`);
    const navEl = document.getElementById(`nav-${page}`);

    if (pageEl) {
      pageEl.classList.add('page-active');
      pageEl.style.animation = 'none';
      pageEl.offsetHeight;
      pageEl.style.animation = '';
    }
    if (navEl) navEl.classList.add('active');

    document.getElementById('sidebar').classList.remove('open');
    document.getElementById('sidebar-overlay').classList.remove('active');

    if (page === 'dashboard') renderDashboard();
    if (page === 'habits') renderHabits();
    if (page === 'tasks') renderTasks();
    if (page === 'analytics') renderAnalytics();
  }

  // ───── Motivational Lines ─────
  const motivationalLines = [
    "Kaam kiya ya sirf plan banaya?",
    "Future wala tu dekh raha hai.",
    "Discipline > Motivation.",
    "Consistency is a superpower.",
    "Aaj ka din kisi ka wait nahi karega.",
    "Results don't come from comfort zones.",
    "Grind in silence. Shine in results.",
    "Your future self is watching.",
  ];

  let currentMotivational = 0;

  function rotateMotivational() {
    const el = document.getElementById('motivational-line');
    if (!el) return;
    el.style.opacity = '0';
    setTimeout(() => {
      currentMotivational = (currentMotivational + 1) % motivationalLines.length;
      el.textContent = `"${motivationalLines[currentMotivational]}"`;
      el.style.opacity = '1';
    }, 400);
  }

  // ───── Sparklines (Real Data) ─────
  function renderSparkline(containerId, data) {
    const container = document.getElementById(containerId);
    if (!container) return;
    container.innerHTML = '';
    const max = Math.max(...data, 1);
    data.forEach(val => {
      const bar = document.createElement('div');
      bar.className = 'sparkline-bar';
      bar.style.height = `${(val / max) * 100}%`;
      container.appendChild(bar);
    });
  }

  function getWeeklyHabitData() {
    const data = [];
    const today = new Date();
    for (let i = 6; i >= 0; i--) {
      const d = new Date(today);
      d.setDate(d.getDate() - i);
      const key = dateKey(d);
      let count = 0;
      state.habits.forEach(h => { if (h.history[key]) count++; });
      data.push(count);
    }
    return data;
  }

  function getWeeklyTaskData() {
    // Simulated from current done count — in a real app we'd track daily
    const base = state.tasks.filter(t => t.column === 'done').length;
    return Array.from({ length: 7 }, (_, i) => Math.max(0, base - 3 + Math.round(Math.random() * 3 + i * 0.3)));
  }

  function getWeeklyStreakData() {
    const maxStreak = state.habits.reduce((max, h) => Math.max(max, h.streak), 0);
    return Array.from({ length: 7 }, (_, i) => Math.max(0, maxStreak - (6 - i) + Math.round(Math.random() * 2)));
  }

  function getWeeklyProductivityData() {
    const habitData = getWeeklyHabitData();
    const totalH = state.habits.length || 1;
    return habitData.map((h, i) => {
      const habitScore = (h / totalH) * 60;
      const taskScore = Math.min(40, (state.tasks.filter(t => t.column === 'done').length + i) * 5);
      return Math.min(100, Math.round(habitScore + taskScore));
    });
  }

  // ───── Dashboard ─────
  function renderDashboard() {
    updateGreeting();

    const motEl = document.getElementById('motivational-line');
    if (motEl) motEl.textContent = `"${motivationalLines[currentMotivational]}"`;

    // Real stats
    const completedHabits = state.habits.filter(h => h.completedToday).length;
    const totalHabits = state.habits.length;
    const habitPercent = totalHabits > 0 ? Math.round((completedHabits / totalHabits) * 100) : 0;
    const maxStreak = state.habits.reduce((max, h) => Math.max(max, h.streak), 0);
    const tasksDoneToday = state.tasks.filter(t => t.column === 'done').length;

    // Weekly productivity using real habit data
    const weeklyProductivity = getWeeklyProductivityData();
    const weeklyScore = weeklyProductivity[weeklyProductivity.length - 1];

    // Daily goal reflection
    const dailyGoal = user?.dailyGoal || 0;
    const totalDone = completedHabits + tasksDoneToday;

    document.getElementById('stat-habits-value').textContent = `${habitPercent}%`;
    document.getElementById('stat-streak-value').textContent = maxStreak;
    document.getElementById('stat-tasks-value').textContent = tasksDoneToday;
    document.getElementById('stat-productivity-value').textContent = weeklyScore;

    // Dynamic trend indicators
    const habitData = getWeeklyHabitData();
    const habitTrend = habitData.length >= 2 ? habitData[6] - habitData[0] : 0;
    updateTrend('stat-habits-trend', habitTrend > 0 ? `+${habitTrend}` : `${habitTrend}`, habitTrend >= 0);

    const streakTrend = maxStreak > 3 ? `+${Math.min(maxStreak, 7)} days` : `${maxStreak} days`;
    updateTrend('stat-streak-trend', streakTrend, maxStreak > 0);

    updateTrend('stat-tasks-trend', tasksDoneToday > 0 ? `+${tasksDoneToday}` : '0', tasksDoneToday > 0);

    const prodTrendDiff = weeklyProductivity.length >= 2 ? weeklyProductivity[6] - weeklyProductivity[0] : 0;
    updateTrend('stat-productivity-trend', prodTrendDiff > 0 ? `+${prodTrendDiff}%` : `${prodTrendDiff}%`, prodTrendDiff >= 0);

    // Sparklines from real data
    renderSparkline('sparkline-habits', habitData);
    renderSparkline('sparkline-streak', getWeeklyStreakData());
    renderSparkline('sparkline-tasks', getWeeklyTaskData());
    renderSparkline('sparkline-productivity', weeklyProductivity);

    // Update insight
    updateInsight();

    // Daily goal card
    const goalEl = document.getElementById('daily-goal-status');
    if (goalEl) {
      if (dailyGoal > 0) {
        const percent = Math.min(100, Math.round((totalDone / dailyGoal) * 100));
        goalEl.innerHTML = `<span class="goal-progress-label">${totalDone}/${dailyGoal} tasks & habits</span>
          <div class="habit-progress-bar"><div class="habit-progress-fill" style="width:${percent}%;"></div></div>`;
        if (totalDone >= dailyGoal) goalEl.innerHTML += `<span class="goal-done-badge">🎯 Goal hit!</span>`;
      } else {
        goalEl.innerHTML = '';
      }
    }

    // Dashboard habits preview
    const habitsContainer = document.getElementById('dashboard-habits-list');
    habitsContainer.innerHTML = '';
    if (state.habits.length === 0) {
      habitsContainer.innerHTML = '<div class="empty-state"><div class="empty-state-icon">🎯</div><div class="empty-state-text">No habits yet. Add one to start.</div></div>';
    } else {
      state.habits.slice(0, 4).forEach(h => {
        const item = document.createElement('div');
        item.className = 'dash-habit-item';
        item.innerHTML = `
          <div class="dash-habit-dot" style="background: ${h.color};"></div>
          <span class="dash-habit-name">${h.name}</span>
          <span class="dash-habit-streak">🔥 ${h.streak}</span>
        `;
        habitsContainer.appendChild(item);
      });
    }

    // Dashboard tasks preview
    const tasksContainer = document.getElementById('dashboard-tasks-list');
    tasksContainer.innerHTML = '';
    const todayTasks = state.tasks.filter(t => t.column === 'aaj');
    if (todayTasks.length === 0) {
      tasksContainer.innerHTML = '<div class="empty-state"><div class="empty-state-icon">✅</div><div class="empty-state-text">No tasks for today. Add some.</div></div>';
    } else {
      todayTasks.slice(0, 4).forEach(t => {
        const item = document.createElement('div');
        item.className = 'dash-task-item';
        item.innerHTML = `
          <span class="dash-task-name">${t.title}</span>
          <span class="dash-task-priority task-card-priority priority-${t.priority}">${t.priority}</span>
        `;
        tasksContainer.appendChild(item);
      });
    }
  }

  function updateTrend(id, text, positive) {
    const el = document.getElementById(id);
    if (!el) return;
    el.textContent = text;
    el.className = `stat-trend ${positive ? 'positive' : 'negative'}`;
  }

  // ───── Habits ─────
  function renderHabits() {
    const grid = document.getElementById('habits-grid');
    grid.innerHTML = '';

    if (state.habits.length === 0) {
      grid.innerHTML = '<div class="empty-state" style="grid-column: 1/-1;"><div class="empty-state-icon">🎯</div><div class="empty-state-text">No habits yet. Hit the + button to start building.</div></div>';
    }

    state.habits.forEach(habit => {
      const card = document.createElement('div');
      card.className = `habit-card${habit.completedToday ? ' completed' : ''}`;
      card.id = `habit-${habit.id}`;

      const progress = habit.completedToday ? 100 : Math.round((habit.streak / habit.target) * 100);

      card.innerHTML = `
        <div class="habit-top">
          <div class="habit-status-dot" style="background: ${habit.completedToday ? 'var(--success)' : habit.color};"></div>
          <div class="habit-info">
            <div class="habit-name">${habit.name}</div>
            <div class="habit-streak-badge">🔥 ${habit.streak} day streak</div>
          </div>
          <button class="habit-toggle ${habit.completedToday ? 'checked' : ''}" data-habit-id="${habit.id}" aria-label="Toggle habit">
            ${habit.completedToday
              ? '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>'
              : '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/></svg>'}
          </button>
        </div>
        <div class="habit-progress-bar">
          <div class="habit-progress-fill" style="width: ${Math.min(progress, 100)}%;"></div>
        </div>
      `;

      grid.appendChild(card);
    });

    renderHeatmap();
  }

  function toggleHabit(habitId) {
    const habit = state.habits.find(h => h.id === habitId);
    if (!habit) return;

    habit.completedToday = !habit.completedToday;
    const today = dateKey(new Date());
    habit.history[today] = habit.completedToday ? 1 : 0;

    if (habit.completedToday) {
      habit.streak += 1;
      playSound('complete');
      showToast(`${habit.name} — Done! 🔥 ${habit.streak} day streak`);

      // Confetti on 7-day streak milestones
      if (habit.streak > 0 && habit.streak % 7 === 0) {
        launchConfetti();
        playSound('success');
        showToast(`🎉 ${habit.streak}-day streak! Absolute machine.`);
      }
    } else {
      habit.streak = Math.max(0, habit.streak - 1);
    }

    saveState();
    renderHabits();
    renderDashboard();
  }

  // ───── Heatmap ─────
  let heatmapDate = new Date();

  function renderHeatmap() {
    const grid = document.getElementById('heatmap-grid');
    if (!grid) return;
    grid.innerHTML = '';

    const year = heatmapDate.getFullYear();
    const month = heatmapDate.getMonth();

    document.getElementById('heatmap-month-label').textContent =
      new Date(year, month).toLocaleString('default', { month: 'long', year: 'numeric' });

    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);

    let startDow = firstDay.getDay();
    startDow = startDow === 0 ? 6 : startDow - 1;

    for (let i = 0; i < startDow; i++) {
      const cell = document.createElement('div');
      cell.className = 'heatmap-cell';
      cell.setAttribute('data-level', '0');
      cell.style.visibility = 'hidden';
      grid.appendChild(cell);
    }

    for (let d = 1; d <= lastDay.getDate(); d++) {
      const date = new Date(year, month, d);
      const key = dateKey(date);

      let completions = 0;
      state.habits.forEach(h => {
        if (h.history[key]) completions++;
      });

      let level = 0;
      if (state.habits.length > 0) {
        const ratio = completions / state.habits.length;
        if (ratio > 0.75) level = 4;
        else if (ratio > 0.5) level = 3;
        else if (ratio > 0.25) level = 2;
        else if (ratio > 0) level = 1;
      }

      const cell = document.createElement('div');
      cell.className = 'heatmap-cell';
      cell.setAttribute('data-level', level);
      cell.innerHTML = `<span class="tooltip">${key}: ${completions}/${state.habits.length} habits</span>`;
      grid.appendChild(cell);
    }
  }

  // ───── Tasks ─────
  function renderTasks() {
    ['aaj', 'progress', 'done'].forEach(col => {
      const container = document.getElementById(`cards-${col}`);
      const countEl = document.getElementById(`count-${col}`);
      container.innerHTML = '';

      const colTasks = state.tasks.filter(t => t.column === col);
      countEl.textContent = colTasks.length;

      colTasks.forEach(task => {
        const card = document.createElement('div');
        card.className = 'task-card';
        card.draggable = true;
        card.id = `task-${task.id}`;
        card.setAttribute('data-task-id', task.id);

        card.innerHTML = `
          <div class="task-card-title">${task.title}</div>
          <div class="task-card-meta">
            <span class="task-card-priority priority-${task.priority}">${task.priority}</span>
            <span class="task-card-due">${task.due}</span>
            <button class="task-card-delete" data-task-id="${task.id}" aria-label="Delete task">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
            </button>
          </div>
        `;

        card.addEventListener('dragstart', (e) => {
          e.dataTransfer.setData('text/plain', task.id);
          card.classList.add('dragging');
        });

        card.addEventListener('dragend', () => {
          card.classList.remove('dragging');
        });

        container.appendChild(card);
      });
    });

    document.querySelectorAll('.kanban-cards').forEach(zone => {
      zone.addEventListener('dragover', (e) => {
        e.preventDefault();
        zone.classList.add('drag-over');
      });

      zone.addEventListener('dragleave', () => {
        zone.classList.remove('drag-over');
      });

      zone.addEventListener('drop', (e) => {
        e.preventDefault();
        zone.classList.remove('drag-over');
        const taskId = e.dataTransfer.getData('text/plain');
        const column = zone.id.replace('cards-', '');
        moveTask(taskId, column);
      });
    });

    renderListView();
  }

  function moveTask(taskId, newColumn) {
    const task = state.tasks.find(t => t.id === taskId);
    if (!task || task.column === newColumn) return;
    task.column = newColumn;
    saveState();
    renderTasks();
    renderDashboard();
    if (newColumn === 'done') {
      playSound('complete');
      showToast('Task completed! 🎉');
    }
  }

  function deleteTask(taskId) {
    state.tasks = state.tasks.filter(t => t.id !== taskId);
    saveState();
    renderTasks();
    renderDashboard();
  }

  function renderListView() {
    const body = document.getElementById('list-body');
    if (!body) return;
    body.innerHTML = '';

    const statusLabels = { aaj: 'Aaj', progress: 'Progress Mein', done: 'Done' };
    const statusClasses = { aaj: 'status-aaj', progress: 'status-progress', done: 'status-done' };

    state.tasks.forEach(task => {
      const row = document.createElement('div');
      row.className = 'list-row';
      row.innerHTML = `
        <span class="list-row-title">${task.title}</span>
        <span class="task-card-priority priority-${task.priority}">${task.priority}</span>
        <span class="task-card-due">${task.due}</span>
        <span class="list-row-status ${statusClasses[task.column]}">${statusLabels[task.column]}</span>
      `;
      body.appendChild(row);
    });
  }

  // ───── Analytics ─────
  let weeklyChart = null;
  let trendChart = null;

  function renderAnalytics() {
    updateInsight();
    renderWeeklyChart();
    renderTrendChart();
    renderAnalyticsHeatmap();
  }

  function renderWeeklyChart() {
    const ctx = document.getElementById('weekly-chart');
    if (!ctx) return;

    if (weeklyChart) weeklyChart.destroy();

    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    const gridColor = isDark ? 'rgba(148,163,184,0.1)' : 'rgba(15,23,42,0.06)';
    const textColor = isDark ? '#94A3B8' : '#64748B';

    const data = getWeeklyTaskData();
    const labels = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      labels.push(d.toLocaleDateString('en', { weekday: 'short' }));
    }

    weeklyChart = new Chart(ctx, {
      type: 'bar',
      data: {
        labels,
        datasets: [{
          label: 'Tasks Completed',
          data,
          backgroundColor: 'rgba(99, 102, 241, 0.7)',
          borderRadius: 8,
          borderSkipped: false,
          barPercentage: 0.6,
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        animation: { duration: 800, easing: 'easeOutQuart' },
        plugins: { legend: { display: false } },
        scales: {
          x: {
            grid: { display: false },
            ticks: { color: textColor, font: { family: 'Inter', size: 11, weight: '500' } },
            border: { display: false },
          },
          y: {
            grid: { color: gridColor },
            ticks: { color: textColor, font: { family: 'Inter', size: 11 } },
            border: { display: false },
          }
        }
      }
    });
  }

  function renderTrendChart() {
    const ctx = document.getElementById('trend-chart');
    if (!ctx) return;

    if (trendChart) trendChart.destroy();

    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    const gridColor = isDark ? 'rgba(148,163,184,0.1)' : 'rgba(15,23,42,0.06)';
    const textColor = isDark ? '#94A3B8' : '#64748B';

    const data = getWeeklyProductivityData();

    trendChart = new Chart(ctx, {
      type: 'line',
      data: {
        labels: ['W1', 'W2', 'W3', 'W4', 'W5', 'W6', 'W7'],
        datasets: [{
          label: 'Productivity Score',
          data,
          borderColor: '#6366F1',
          backgroundColor: 'rgba(99, 102, 241, 0.1)',
          fill: true,
          tension: 0.4,
          pointRadius: 4,
          pointBackgroundColor: '#6366F1',
          pointBorderColor: isDark ? '#1E2333' : '#fff',
          pointBorderWidth: 2,
          borderWidth: 2.5,
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        animation: { duration: 1000, easing: 'easeOutQuart' },
        plugins: { legend: { display: false } },
        scales: {
          x: {
            grid: { display: false },
            ticks: { color: textColor, font: { family: 'Inter', size: 11, weight: '500' } },
            border: { display: false },
          },
          y: {
            grid: { color: gridColor },
            ticks: { color: textColor, font: { family: 'Inter', size: 11 } },
            border: { display: false },
            min: 0,
            max: 100,
          }
        }
      }
    });
  }

  function renderAnalyticsHeatmap() {
    const container = document.getElementById('analytics-heatmap');
    if (!container) return;
    container.innerHTML = '';

    const today = new Date();
    for (let i = 89; i >= 0; i--) {
      const d = new Date(today);
      d.setDate(d.getDate() - i);
      const key = dateKey(d);

      let completions = 0;
      state.habits.forEach(h => {
        if (h.history[key]) completions++;
      });

      let level = 0;
      if (state.habits.length > 0) {
        const ratio = completions / state.habits.length;
        if (ratio > 0.75) level = 4;
        else if (ratio > 0.5) level = 3;
        else if (ratio > 0.25) level = 2;
        else if (ratio > 0) level = 1;
      }

      const cell = document.createElement('div');
      cell.className = 'heatmap-cell';
      cell.setAttribute('data-level', level);
      cell.style.width = '18px';
      cell.style.height = '18px';
      cell.innerHTML = `<span class="tooltip">${key}: ${completions}/${state.habits.length}</span>`;
      container.appendChild(cell);
    }
  }

  // ───── Modals ─────
  function openModal(title, bodyHTML, opts = {}) {
    document.getElementById('modal-title').textContent = title;
    document.getElementById('modal-body').innerHTML = bodyHTML;
    const overlay = document.getElementById('modal-overlay');
    const modal = document.getElementById('modal');

    if (opts.noDismiss) {
      modal.classList.add('no-dismiss');
    } else {
      modal.classList.remove('no-dismiss');
    }

    if (opts.wide) {
      modal.classList.add('modal-wide');
    } else {
      modal.classList.remove('modal-wide');
    }

    overlay.classList.add('active');
  }

  function closeModal() {
    const modal = document.getElementById('modal');
    if (modal.classList.contains('no-dismiss')) return; // Prevent closing onboarding
    document.getElementById('modal-overlay').classList.remove('active');
    modal.classList.remove('modal-wide');
  }

  // ───── Onboarding ─────
  function showOnboarding() {
    openModal('Welcome to KALNAHIBRO', `
      <div class="onboarding-content">
        <p class="onboarding-tagline">Aaj kamainga toh kal khainga.</p>
        <div class="form-group">
          <label class="form-label">Your Name *</label>
          <input class="form-input" id="onboard-name" type="text" placeholder="What should we call you?" autofocus required>
        </div>
        <div class="form-group">
          <label class="form-label">Primary Focus</label>
          <div class="focus-options" id="focus-options">
            <button class="focus-btn active" data-focus="Startup">🚀 Startup</button>
            <button class="focus-btn" data-focus="Study">📚 Study</button>
            <button class="focus-btn" data-focus="Fitness">💪 Fitness</button>
            <button class="focus-btn" data-focus="Custom">✨ Custom</button>
          </div>
          <input class="form-input hidden" id="onboard-custom-focus" type="text" placeholder="Your custom focus...">
        </div>
        <div class="form-group">
          <label class="form-label">Daily Goal (optional)</label>
          <input class="form-input" id="onboard-daily-goal" type="number" placeholder="e.g. 8 tasks & habits per day" min="1" max="50">
        </div>
        <button class="modal-submit" id="onboard-submit">Let's go. No kal.</button>
      </div>
    `, { noDismiss: true });

    // Hide close button during onboarding
    document.getElementById('modal-close').style.display = 'none';

    // Focus option selection
    document.querySelectorAll('#focus-options .focus-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('#focus-options .focus-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const customInput = document.getElementById('onboard-custom-focus');
        if (btn.dataset.focus === 'Custom') {
          customInput.classList.remove('hidden');
          customInput.focus();
        } else {
          customInput.classList.add('hidden');
        }
      });
    });

    document.getElementById('onboard-submit').addEventListener('click', () => {
      const name = document.getElementById('onboard-name').value.trim();
      if (!name) {
        showToast('Enter your name to continue.');
        document.getElementById('onboard-name').focus();
        return;
      }

      const activeBtn = document.querySelector('#focus-options .focus-btn.active');
      let focus = activeBtn?.dataset.focus || 'Startup';
      if (focus === 'Custom') {
        focus = document.getElementById('onboard-custom-focus').value.trim() || 'General';
      }

      const dailyGoal = parseInt(document.getElementById('onboard-daily-goal').value) || 0;

      user = {
        name,
        focus,
        dailyGoal,
        joinedAt: new Date().toISOString(),
      };

      saveUser();

      // Restore close button
      document.getElementById('modal-close').style.display = '';
      document.getElementById('modal').classList.remove('no-dismiss');
      document.getElementById('modal-overlay').classList.remove('active');

      updateProfileUI();
      renderDashboard();
      playSound('success');
      showToast(`Welcome, ${name}. Let's build something real.`);
    });
  }

  // ───── Reset Confirmation ─────
  function showResetModal() {
    openModal('Reset Everything', `
      <div class="reset-content">
        <div class="reset-warning-icon">⚠️</div>
        <p class="reset-warning-text">
          This will permanently delete all habits, tasks, analytics and profile data.
        </p>
        <p class="reset-warning-sub">There is no going back.</p>
        <button class="modal-submit danger-submit" id="confirm-reset-btn">
          Yes. Fresh start. No kal.
        </button>
        <button class="modal-cancel" id="cancel-reset-btn">No, keep grinding.</button>
      </div>
    `);

    document.getElementById('confirm-reset-btn').addEventListener('click', () => {
      // Clear all stored data
      localStorage.removeItem(STATE_KEY);
      localStorage.removeItem(USER_KEY);
      localStorage.removeItem(SETTINGS_KEY);

      document.getElementById('modal-overlay').classList.remove('active');

      showToast('System wiped. Aaj se phir shuru.');

      // Reload after toast is visible
      setTimeout(() => {
        window.location.hash = '';
        window.location.reload();
      }, 1200);
    });

    document.getElementById('cancel-reset-btn').addEventListener('click', closeModal);
  }

  function openAddHabitModal() {
    const colors = ['#6366F1', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6', '#EC4899', '#06B6D4', '#F97316'];
    openModal('Add Habit', `
      <div class="form-group">
        <label class="form-label">Habit Name</label>
        <input class="form-input" id="habit-name-input" type="text" placeholder="e.g. Meditate 10 min" autofocus>
      </div>
      <div class="form-group">
        <label class="form-label">Color</label>
        <div class="form-colors" id="color-picker">
          ${colors.map((c, i) => `<button class="form-color-btn${i === 0 ? ' selected' : ''}" data-color="${c}" style="background:${c};"></button>`).join('')}
        </div>
      </div>
      <div class="form-group">
        <label class="form-label">Target (days)</label>
        <input class="form-input" id="habit-target-input" type="number" value="30" min="7" max="365">
      </div>
      <button class="modal-submit" id="submit-habit-btn">Add Habit</button>
    `);

    document.querySelectorAll('#color-picker .form-color-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('#color-picker .form-color-btn').forEach(b => b.classList.remove('selected'));
        btn.classList.add('selected');
      });
    });

    document.getElementById('submit-habit-btn').addEventListener('click', () => {
      const name = document.getElementById('habit-name-input').value.trim();
      const color = document.querySelector('#color-picker .form-color-btn.selected')?.dataset.color || '#6366F1';
      const target = parseInt(document.getElementById('habit-target-input').value) || 30;

      if (!name) { showToast('Enter a habit name.'); return; }

      state.habits.push({
        id: 'h' + Date.now(),
        name,
        color,
        streak: 0,
        target,
        completedToday: false,
        history: {},
      });
      saveState();
      closeModal();
      renderHabits();
      renderDashboard();
      playSound('success');
      showToast(`"${name}" added! Let's go. 🔥`);
    });
  }

  function openAddTaskModal(column) {
    openModal('Add Task', `
      <div class="form-group">
        <label class="form-label">Task Title</label>
        <input class="form-input" id="task-title-input" type="text" placeholder="e.g. Deploy production build" autofocus>
      </div>
      <div class="form-group">
        <label class="form-label">Priority</label>
        <select class="form-select" id="task-priority-input">
          <option value="low">Low</option>
          <option value="medium" selected>Medium</option>
          <option value="high">High</option>
        </select>
      </div>
      <div class="form-group">
        <label class="form-label">Due</label>
        <input class="form-input" id="task-due-input" type="text" placeholder="Today / Tomorrow / This week" value="Today">
      </div>
      <button class="modal-submit" id="submit-task-btn">Add Task</button>
    `);

    document.getElementById('submit-task-btn').addEventListener('click', () => {
      const title = document.getElementById('task-title-input').value.trim();
      const priority = document.getElementById('task-priority-input').value;
      const due = document.getElementById('task-due-input').value.trim() || 'Today';

      if (!title) { showToast('Enter a task title.'); return; }

      state.tasks.push({
        id: 't' + Date.now(),
        title,
        priority,
        due,
        column,
      });
      saveState();
      closeModal();
      renderTasks();
      renderDashboard();
      showToast(`Task added to ${column === 'aaj' ? 'Aaj' : 'Progress Mein'}. Get it done.`);
    });
  }

  // ───── Toast ─────
  function showToast(message) {
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    container.appendChild(toast);
    setTimeout(() => toast.remove(), 3200);
  }

  // ───── Event Listeners ─────
  function init() {
    initTheme();
    updateProfileUI();

    // Sync sound toggle
    const soundToggle = document.getElementById('settings-sound');
    if (soundToggle) soundToggle.checked = appSettings.soundEnabled;

    // Navigation
    document.querySelectorAll('[data-page]').forEach(el => {
      el.addEventListener('click', (e) => {
        e.preventDefault();
        const page = el.dataset.page;
        window.location.hash = page;
      });
    });

    window.addEventListener('hashchange', () => {
      const page = window.location.hash.slice(1) || 'dashboard';
      navigateTo(page);
    });

    // Theme toggle
    document.getElementById('theme-toggle').addEventListener('click', toggleTheme);
    document.getElementById('settings-dark-mode')?.addEventListener('change', toggleTheme);

    // Sound toggle
    document.getElementById('settings-sound')?.addEventListener('change', (e) => {
      appSettings.soundEnabled = e.target.checked;
      saveSettings();
      if (appSettings.soundEnabled) playSound('toggle');
    });

    // Mobile menu
    document.getElementById('mobile-menu-btn').addEventListener('click', () => {
      document.getElementById('sidebar').classList.toggle('open');
      document.getElementById('sidebar-overlay').classList.toggle('active');
    });

    document.getElementById('sidebar-overlay').addEventListener('click', () => {
      document.getElementById('sidebar').classList.remove('open');
      document.getElementById('sidebar-overlay').classList.remove('active');
    });

    // Modal close
    document.getElementById('modal-close').addEventListener('click', closeModal);
    document.getElementById('modal-overlay').addEventListener('click', (e) => {
      if (e.target === e.currentTarget) closeModal();
    });

    // Add habit FAB
    document.getElementById('add-habit-btn')?.addEventListener('click', openAddHabitModal);

    // Delegated clicks
    document.addEventListener('click', (e) => {
      const toggle = e.target.closest('.habit-toggle');
      if (toggle) toggleHabit(toggle.dataset.habitId);

      const deleteBtn = e.target.closest('.task-card-delete');
      if (deleteBtn) deleteTask(deleteBtn.dataset.taskId);

      const addBtn = e.target.closest('.kanban-add-btn');
      if (addBtn) openAddTaskModal(addBtn.dataset.column);
    });

    // View toggle
    document.getElementById('view-kanban-btn')?.addEventListener('click', () => {
      document.getElementById('kanban-board').classList.remove('hidden');
      document.getElementById('list-view').classList.add('hidden');
      document.getElementById('view-kanban-btn').classList.add('active');
      document.getElementById('view-list-btn').classList.remove('active');
    });

    document.getElementById('view-list-btn')?.addEventListener('click', () => {
      document.getElementById('kanban-board').classList.add('hidden');
      document.getElementById('list-view').classList.remove('hidden');
      document.getElementById('view-list-btn').classList.add('active');
      document.getElementById('view-kanban-btn').classList.remove('active');
    });

    // Heatmap navigation
    document.getElementById('heatmap-prev')?.addEventListener('click', () => {
      heatmapDate.setMonth(heatmapDate.getMonth() - 1);
      renderHeatmap();
    });

    document.getElementById('heatmap-next')?.addEventListener('click', () => {
      heatmapDate.setMonth(heatmapDate.getMonth() + 1);
      renderHeatmap();
    });

    // Settings - Export
    document.getElementById('export-data-btn')?.addEventListener('click', () => {
      const exportData = { state, user, settings: appSettings };
      const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'kalnahibro-data.json';
      a.click();
      URL.revokeObjectURL(url);
      showToast('Data exported! 📦');
    });

    // Settings - Reset (now uses custom modal)
    document.getElementById('reset-data-btn')?.addEventListener('click', showResetModal);

    // Motivational line rotation
    setInterval(rotateMotivational, 5000);

    // Check for onboarding
    if (!user) {
      showOnboarding();
    }

    // Initial page
    const page = window.location.hash.slice(1) || 'dashboard';
    navigateTo(page);
  }

  // ───── Boot ─────
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
