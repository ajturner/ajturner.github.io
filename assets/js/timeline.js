// Timeline page (/timeline/): a scrubbable, zoomable view of spans (education, work,
// community, home) with talks, writing and trips as points. Data is embedded in the
// page as JSON by timeline/index.html.
(function () {
  var dataEl = document.getElementById("tl-data");
  var canvas = document.getElementById("tl-canvas");
  var viewport = document.getElementById("tl-viewport");
  var slider = document.getElementById("tl-slider");
  var detail = document.getElementById("tl-detail");
  var labels = document.getElementById("tl-labels");
  if (!dataEl || !canvas) return;

  var base = (dataEl.getAttribute("data-base") || "").replace(/\/$/, "");
  var data = JSON.parse(dataEl.textContent);
  ["talks", "writing", "trips"].forEach(function (k) { data[k] = data[k].filter(Boolean); });

  var MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  function parse(s) {
    if (!s) return null;
    var p = String(s).split("-").map(Number);
    return new Date(Date.UTC(p[0], (p[1] || 1) - 1, p[2] || 1));
  }
  function href(u) { return u ? (/^https?:/.test(u) ? u : base + u) : ""; }
  function fmtMonth(d) { return MONTHS[d.getUTCMonth()] + " " + d.getUTCFullYear(); }
  function fmtDay(d) { return MONTHS[d.getUTCMonth()].slice(0, 3) + " " + d.getUTCDate() + ", " + d.getUTCFullYear(); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  var now = new Date();
  var t0 = Date.UTC(1996, 0, 1);
  var t1 = Date.UTC(now.getUTCFullYear() + 1, 0, 1);
  function pct(d) { return ((d.getTime() - t0) / (t1 - t0)) * 100; }

  data.spans.forEach(function (s) { s.s = parse(s.start); s.e = s.end ? parse(s.end) : now; });
  ["milestones", "talks", "writing", "trips"].forEach(function (k) {
    data[k].forEach(function (p) {
      p.date = parse(p.d); p.kind = k;
      if (p.end) p.endDate = parse(p.end);
      if (p.tk) p.tripKind = p.tk;
    });
  });
  function days(p) { return Math.round((p.endDate - p.date) / 86400000) + 1; }
  function tripWhen(p) {
    return fmtDay(p.date) + " – " + fmtDay(p.endDate) + " (" + (p.approx ? "about " : "") + days(p) + " days)";
  }

  var visible = { talks: true, writing: true, trips: true };
  var cursor = now;

  // ---- Build the canvas ----
  function el(tag, cls, parent) { var e = document.createElement(tag); if (cls) e.className = cls; if (parent) parent.appendChild(e); return e; }

  var axis = el("div", "tl-axis", canvas);
  el("div", "tl-axis tl-label-cell", labels);
  function laneLabel(text, cls) { el("div", "tl-lane-label " + (cls || ""), labels).textContent = text; }
  for (var y = 1996; y <= now.getUTCFullYear(); y++) {
    var tick = el("div", "tl-year" + (y % 5 === 0 ? " major" : ""), axis);
    tick.style.left = pct(new Date(Date.UTC(y, 0, 1))) + "%";
    tick.textContent = y % 5 === 0 || y === 1996 ? y : "’" + String(y).slice(2);
  }

  data.lanes.forEach(function (lane) {
    var row = el("div", "tl-lane", canvas);
    laneLabel(lane.label);
    data.spans.filter(function (s) { return s.lane === lane.key; }).forEach(function (s) {
      var bar = el(s.url ? "a" : "div", "tl-span tl-" + lane.key + (s.approx ? " approx" : ""), row);
      if (s.url) bar.href = href(s.url);
      bar.style.left = pct(s.s) + "%";
      bar.style.width = Math.max(pct(s.e) - pct(s.s), 0.3) + "%";
      bar.title = s.label + (s.detail ? ": " + s.detail : "") + (s.approx ? " (dates approximate)" : "");
      el("span", null, bar).textContent = s.label;
    });
  });

  var msRow = el("div", "tl-lane tl-points", canvas);
  laneLabel("Milestones", "tl-points");
  data.milestones.forEach(function (m) { point(msRow, m, "tl-milestone"); });

  var layers = {};
  [["talks", "Talks"], ["writing", "Writing"], ["trips", "Trips"]].forEach(function (pair) {
    var row = el("div", "tl-lane tl-points tl-layer-" + pair[0], canvas);
    laneLabel(pair[1] + " " + data[pair[0]].length, "tl-points tl-layer-" + pair[0]);
    data[pair[0]].forEach(function (p) { p.endDate ? tripBar(row, p) : point(row, p, "tl-" + pair[0]); });
    layers[pair[0]] = row;
  });

  // A trip with an end date is drawn as a bar for its length. Short trips get a minimum width
  // so they stay visible at the widest zoom.
  function tripBar(row, p) {
    var a = el(p.u ? "a" : "span", "tl-trip tl-trip-" + (p.tripKind || "personal") + (p.approx ? " approx" : ""), row);
    if (p.u) a.href = href(p.u);
    a.style.left = pct(p.date) + "%";
    a.style.width = Math.max(pct(p.endDate) - pct(p.date), 0.25) + "%";
    a.title = p.t + " · " + tripWhen(p) + (p.e ? " · " + p.e : "");
    a.setAttribute("aria-label", a.title);
    a.tabIndex = -1;
  }

  function point(row, p, cls) {
    var a = el(p.u ? "a" : "span", "tl-pt " + cls, row);
    if (p.u) a.href = href(p.u);
    a.style.left = pct(p.date) + "%";
    a.title = fmtDay(p.date) + " · " + p.t + (p.e ? " (" + p.e + ")" : "");
    a.setAttribute("aria-label", a.title);
    a.tabIndex = -1;
  }

  var line = el("div", "tl-cursor", canvas);

  // ---- Interaction ----
  function setCursor(d, scroll) {
    var t = Math.min(Math.max(d.getTime(), t0), now.getTime());
    cursor = new Date(t);
    line.style.left = pct(cursor) + "%";
    slider.value = Math.round(((t - t0) / (now.getTime() - t0)) * 1000);
    if (scroll) {
      var x = canvas.clientWidth * pct(cursor) / 100;
      if (x < viewport.scrollLeft + 40 || x > viewport.scrollLeft + viewport.clientWidth - 40) {
        viewport.scrollLeft = x - viewport.clientWidth / 2;
      }
    }
    renderDetail();
  }

  function dateAtClientX(clientX) {
    var r = canvas.getBoundingClientRect();
    var f = (clientX - r.left) / r.width;
    return new Date(t0 + f * (t1 - t0));
  }

  var dragging = false;
  viewport.addEventListener("pointerdown", function (e) {
    if (e.target.closest("a")) return;
    dragging = true; viewport.setPointerCapture(e.pointerId); setCursor(dateAtClientX(e.clientX));
  });
  viewport.addEventListener("pointermove", function (e) { if (dragging) setCursor(dateAtClientX(e.clientX)); });
  viewport.addEventListener("pointerup", function () { dragging = false; });
  viewport.addEventListener("pointercancel", function () { dragging = false; });
  viewport.addEventListener("keydown", function (e) {
    var step = e.shiftKey ? 12 : 1;
    if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
      e.preventDefault();
      var d = new Date(cursor); d.setUTCMonth(d.getUTCMonth() + (e.key === "ArrowLeft" ? -step : step));
      setCursor(d, true);
    }
  });
  slider.addEventListener("input", function () {
    setCursor(new Date(t0 + (slider.value / 1000) * (now.getTime() - t0)), true);
  });

  document.querySelectorAll(".tl-controls [data-zoom]").forEach(function (b) {
    b.addEventListener("click", function () {
      document.querySelectorAll(".tl-controls [data-zoom]").forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); });
      canvas.style.width = (Number(b.getAttribute("data-zoom")) * 100) + "%";
      setCursor(cursor, true);
      var x = canvas.clientWidth * pct(cursor) / 100;
      viewport.scrollLeft = x - viewport.clientWidth / 2;
    });
  });
  document.querySelectorAll(".tl-controls [data-layer]").forEach(function (c) {
    c.addEventListener("change", function () {
      var k = c.getAttribute("data-layer");
      visible[k] = c.checked;
      layers[k].hidden = !c.checked;
      labels.querySelector(".tl-layer-" + k).hidden = !c.checked;
      renderDetail();
    });
  });

  // ---- Detail panel: what was going on at the cursor ----
  function renderDetail() {
    var t = cursor.getTime();
    var active = data.spans.filter(function (s) { return s.s.getTime() <= t && t <= s.e.getTime(); });
    var windowMs = 1000 * 60 * 60 * 24 * 120; // about four months either side
    var near = [], onTrip = [];
    ["milestones", "talks", "writing", "trips"].forEach(function (k) {
      if (k !== "milestones" && !visible[k]) return;
      data[k].forEach(function (p) {
        var s = p.date.getTime(), e = p.endDate ? p.endDate.getTime() : s;
        var dt = t < s ? s - t : (t > e ? t - e : 0);
        if (dt === 0 && p.endDate) onTrip.push(p);
        else if (dt <= windowMs) near.push({ p: p, dt: dt });
      });
    });
    near.sort(function (a, b) { return a.p.date - b.p.date; });
    var LABEL = { milestones: "Milestone", talks: "Talk", writing: "Writing", trips: "Trip" };

    var html = '<h2>' + fmtMonth(cursor) + '</h2>';
    if (active.length) {
      html += '<ul class="tl-active">' + active.map(function (s) {
        var lane = data.lanes.filter(function (l) { return l.key === s.lane; })[0];
        var name = s.url ? '<a href="' + esc(href(s.url)) + '">' + esc(s.label) + '</a>' : esc(s.label);
        return '<li><span class="tl-kicker tl-' + s.lane + '-text">' + esc(lane ? lane.label : s.lane) + '</span> ' + name +
          (s.detail ? ' <span class="tl-muted">' + esc(s.detail) + '</span>' : '') + '</li>';
      }).join("") + onTrip.map(function (p) {
        var name = p.u ? '<a href="' + esc(href(p.u)) + '">' + esc(p.t) + '</a>' : esc(p.t);
        return '<li><span class="tl-kicker tl-trips-text">Trip · ' + tripWhen(p) + '</span> ' + name +
          (p.e ? ' <span class="tl-muted">' + esc(p.e) + '</span>' : '') + '</li>';
      }).join("") + '</ul>';
    }
    if (near.length) {
      var shown = near.slice(0, 40);
      html += '<h3>Within about four months</h3><ul class="tl-near">' + shown.map(function (n) {
        var p = n.p;
        var title = p.u ? '<a href="' + esc(href(p.u)) + '">' + esc(p.t) + '</a>' : esc(p.t);
        return '<li><span class="tl-kicker tl-' + p.kind + '-text">' + LABEL[p.kind] + ' · ' + (p.endDate ? tripWhen(p) : fmtDay(p.date)) + '</span> ' + title +
          (p.e ? ' <span class="tl-muted">' + esc(p.e) + '</span>' : '') + '</li>';
      }).join("") + '</ul>';
      if (near.length > shown.length) html += '<p class="tl-muted">And ' + (near.length - shown.length) + ' more. Zoom in to see them on the timeline.</p>';
    } else {
      html += '<p class="tl-muted">No talks, writing or trips within about four months.</p>';
    }
    detail.innerHTML = html;
  }

  setCursor(now);
  viewport.scrollLeft = viewport.scrollWidth;
})();
