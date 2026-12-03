(function () {
  var STORAGE_KEY = 'collage-management';

  function getSampleData() {
    return {
      attendance: [
        { id: 'att-1', subject: 'Physics', attended: 18, total: 20 },
        { id: 'att-2', subject: 'Chemistry', attended: 16, total: 20 },
        { id: 'att-3', subject: 'Math', attended: 17, total: 20 },
        { id: 'att-4', subject: 'C Programming', attended: 14, total: 20 },
        { id: 'att-5', subject: 'Tamil', attended: 19, total: 20 },
        { id: 'att-6', subject: 'English', attended: 18, total: 20 },
        { id: 'att-7', subject: 'EG', attended: 15, total: 20 }
      ],
      assignments: [
        {
          id: 'asg-1',
          title: 'Complete a program using file handling',
          subject: 'Python Programming',
          dueDate: '2026-12-05',
          completed: false
        },
        {
          id: 'asg-2',
          title: 'Prepare SQL queries for the lab assignment',
          subject: 'Database Management Systems',
          dueDate: '2026-12-06',
          completed: false
        },
        {
          id: 'asg-3',
          title: 'Complete problems on differential equations',
          subject: 'Mathematics',
          dueDate: '2026-12-08',
          completed: false
        }
      ],
      skills: [
        {
          id: 'sk-1',
          name: 'Python Programming',
          goal: 'Learn Python fundamentals, functions, and object-oriented programming',
          level: 'Beginner',
          progress: 40
        },
        {
          id: 'sk-2',
          name: 'Web Development',
          goal: 'Learn HTML, CSS, JavaScript, and build websites',
          level: 'Beginner',
          progress: 25
        },
        {
          id: 'sk-3',
          name: 'Data Structures & Algorithms (DSA)',
          goal: 'Practise problem-solving, arrays, linked lists, and sorting',
          level: 'Beginner',
          progress: 15
        }
      ]
    };
  }

  function handleResetAndLoad() {
    var params = new URLSearchParams(location.search);
    var isReset = params.get('reset') === '1';
    if (isReset) {
      localStorage.removeItem(STORAGE_KEY);
      history.replaceState(null, '', location.pathname);
    }

    var saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return getSampleData();
      }
    }

    if (isReset) {
      return { attendance: [], assignments: [], skills: [] };
    }

    var sample = getSampleData();
    localStorage.setItem(STORAGE_KEY, JSON.stringify(sample));
    return sample;
  }

  function saveState(state) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }

  function showMessage(el, text) {
    if (!text) {
      el.textContent = '';
      el.hidden = true;
      return;
    }
    el.textContent = text;
    el.hidden = false;
  }

  function parseWholeNumber(raw) {
    var trimmed = String(raw || '').trim();
    if (!/^\d+$/.test(trimmed)) {
      return null;
    }
    return Number(trimmed);
  }

  function calcPercent(attended, total) {
    if (!total || total <= 0) {
      return 0;
    }
    return Math.round((attended / total) * 100);
  }

  function classesNeededFor75(attended, total) {
    if (!total || total <= 0) {
      return 0;
    }
    var needed = 0;
    while (((attended + needed) / (total + needed)) * 100 < 75) {
      needed += 1;
    }
    return needed;
  }

  function formatDueDate(dateStr) {
    if (!dateStr) {
      return 'No due date';
    }
    var parts = dateStr.split('-');
    if (parts.length !== 3) {
      return dateStr;
    }
    var date = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
    return date.toLocaleDateString('en-US', { month: 'long', day: 'numeric' });
  }

  function renderSummary(state) {
    var totalAttended = 0;
    var totalClasses = 0;
    state.attendance.forEach(function (item) {
      totalAttended += item.attended;
      totalClasses += item.total;
    });
    var overall = calcPercent(totalAttended, totalClasses);
    var pendingCount = state.assignments.filter(function (a) {
      return !a.completed;
    }).length;

    document.getElementById('summary-attendance').textContent = overall + '%';
    document.getElementById('summary-assignments').textContent = String(pendingCount);
    document.getElementById('summary-skills').textContent = String(state.skills.length);
    var overallEl = document.getElementById('attendance-overall');
    if (overallEl) {
      overallEl.textContent = overall + '%';
    }
  }

  function renderAttendance(state) {
    var list = document.getElementById('attendance-list');
    list.innerHTML = '';

    if (state.attendance.length === 0) {
      var empty = document.createElement('div');
      empty.className = 'empty-state';
      empty.textContent = 'No subjects added yet.';
      list.appendChild(empty);
      return;
    }

    state.attendance.forEach(function (item) {
      var pct = calcPercent(item.attended, item.total);
      var isSafe = pct >= 75;
      var needed = classesNeededFor75(item.attended, item.total);

      var card = document.createElement('article');
      card.className = 'item-card';

      var top = document.createElement('div');
      top.className = 'item-top';

      var title = document.createElement('h3');
      title.className = 'item-title';
      title.textContent = item.subject;

      var badge = document.createElement('span');
      badge.className = 'badge ' + (isSafe ? 'badge-safe' : 'badge-warn');
      badge.textContent = pct + '% ' + (isSafe ? 'Safe' : 'Below 75%');

      top.appendChild(title);
      top.appendChild(badge);
      card.appendChild(top);

      var meta = document.createElement('p');
      meta.className = 'item-meta';
      meta.textContent = item.attended + ' / ' + item.total + ' classes attended';
      card.appendChild(meta);

      if (!isSafe) {
        var warn = document.createElement('p');
        warn.className = 'item-meta';
        warn.textContent = 'Warning: Your attendance is below the required 75%. ' + needed + ' more classes needed.';
        card.appendChild(warn);
      }

      var actions = document.createElement('div');
      actions.className = 'card-actions';

      var btnAttended = document.createElement('button');
      btnAttended.type = 'button';
      btnAttended.className = 'btn-small';
      btnAttended.textContent = 'Attended +1';
      btnAttended.addEventListener('click', function () {
        item.attended += 1;
        item.total += 1;
        saveState(state);
        renderSummary(state);
        renderAttendance(state);
      });

      var btnMissed = document.createElement('button');
      btnMissed.type = 'button';
      btnMissed.className = 'btn-small';
      btnMissed.textContent = 'Missed +1';
      btnMissed.addEventListener('click', function () {
        item.total += 1;
        saveState(state);
        renderSummary(state);
        renderAttendance(state);
      });

      actions.appendChild(btnAttended);
      actions.appendChild(btnMissed);
      card.appendChild(actions);

      list.appendChild(card);
    });
  }

  function renderAssignments(state) {
    var list = document.getElementById('assignment-list');
    list.innerHTML = '';

    if (state.assignments.length === 0) {
      var empty = document.createElement('div');
      empty.className = 'empty-state';
      empty.textContent = 'No assignments added yet.';
      list.appendChild(empty);
      return;
    }

    state.assignments.forEach(function (item) {
      var card = document.createElement('article');
      card.className = 'item-card';

      var top = document.createElement('div');
      top.className = 'item-top';

      var title = document.createElement('h3');
      title.className = 'item-title';
      title.textContent = item.title;

      var badge = document.createElement('span');
      badge.className = 'badge ' + (item.completed ? 'badge-safe' : 'badge-info');
      badge.textContent = item.completed ? 'Completed' : 'Pending';

      top.appendChild(title);
      top.appendChild(badge);
      card.appendChild(top);

      var meta = document.createElement('p');
      meta.className = 'item-meta';
      meta.textContent = item.subject + ' | Due: ' + formatDueDate(item.dueDate);
      card.appendChild(meta);

      list.appendChild(card);
    });
  }

  function renderSkills(state) {
    var list = document.getElementById('skill-list');
    list.innerHTML = '';

    if (state.skills.length === 0) {
      var empty = document.createElement('div');
      empty.className = 'empty-state';
      empty.textContent = 'No career skills added yet.';
      list.appendChild(empty);
      return;
    }

    state.skills.forEach(function (item) {
      var card = document.createElement('article');
      card.className = 'item-card';

      var top = document.createElement('div');
      top.className = 'item-top';

      var title = document.createElement('h3');
      title.className = 'item-title';
      title.textContent = item.name;

      var badge = document.createElement('span');
      badge.className = 'badge badge-info';
      badge.textContent = item.progress + '%';

      top.appendChild(title);
      top.appendChild(badge);
      card.appendChild(top);

      var meta = document.createElement('p');
      meta.className = 'item-meta';
      meta.textContent = item.level + ' | ' + item.goal;
      card.appendChild(meta);

      list.appendChild(card);
    });
  }

  function setupTabs() {
    var buttons = document.querySelectorAll('.tab-btn');
    var panels = {
      attendance: document.getElementById('panel-attendance'),
      assignments: document.getElementById('panel-assignments'),
      skills: document.getElementById('panel-skills')
    };

    buttons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var target = btn.getAttribute('data-tab');
        buttons.forEach(function (b) {
          b.classList.toggle('is-active', b === btn);
        });
        Object.keys(panels).forEach(function (key) {
          var isTarget = key === target;
          panels[key].hidden = !isTarget;
          panels[key].classList.toggle('is-active', isTarget);
        });
      });
    });
  }

  function setupAttendanceForm(state) {
    var form = document.getElementById('attendance-form');
    var subjectInput = document.getElementById('att-subject');
    var totalInput = document.getElementById('att-total');
    var attendedInput = document.getElementById('att-attended');
    var msgEl = document.getElementById('attendance-msg');

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      var subject = subjectInput.value.trim();
      var total = parseWholeNumber(totalInput.value);
      var attended = parseWholeNumber(attendedInput.value);

      if (!subject) {
        showMessage(msgEl, 'Please enter subject name.');
        return;
      }
      if (total === null || total <= 0) {
        showMessage(msgEl, 'Please enter total classes greater than 0.');
        return;
      }
      if (attended === null || attended > total) {
        showMessage(msgEl, 'Please enter valid classes attended (0 to total classes).');
        return;
      }

      showMessage(msgEl, '');

      var existing = state.attendance.find(function (item) {
        return item.subject.toLowerCase() === subject.toLowerCase();
      });

      if (existing) {
        existing.subject = subject;
        existing.attended = attended;
        existing.total = total;
      } else {
        state.attendance.push({
          id: 'att-' + Date.now(),
          subject: subject,
          attended: attended,
          total: total
        });
      }

      saveState(state);
      renderSummary(state);
      renderAttendance(state);
      form.reset();
    });
  }

  var state = handleResetAndLoad();
  setupTabs();
  setupAttendanceForm(state);
  renderSummary(state);
  renderAttendance(state);
  renderAssignments(state);
  renderSkills(state);
})();
