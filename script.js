/* ============================================================
   NEXTSTOP — one script for the whole site
   Loaded by every page (index, booking, terminals, lost-found,
   complaints) with <script src="script.js" defer></script>.
   Each block checks for its own elements first, so this single
   file is safe to run on all five pages.
   ============================================================ */
(function () {
  "use strict";

  /* ---------- tiny helpers ---------- */
  function $(id) { return document.getElementById(id); }

  // escape user text before it goes into innerHTML
  function esc(value) {
    return String(value)
      .replace(/&/g, "&" + "amp;")
      .replace(/</g, "&" + "lt;")
      .replace(/>/g, "&" + "gt;")
      .replace(/"/g, "&" + "quot;")
      .replace(/'/g, "&" + "#39;");
  }

  // random reference like NS-5412 / NS-LF-1182 / NS-C-0455
  function ref(prefix) {
    return prefix + "-" + Math.floor(1000 + Math.random() * 9000);
  }

  function lines(list) {
    return list.map(function (text) { return "<p>" + text + "</p>"; }).join("");
  }

  /* ============================================================
     SHARED — today's date on date fields
     ============================================================ */
  function initDates() {
    var today = new Date().toISOString().slice(0, 10);

    // booking date cannot be in the past
    var bookingDate = $("date");
    if (bookingDate && bookingDate.form && bookingDate.form.id === "booking-form") {
      bookingDate.min = today;
    }
    // report dates (lost & found / complaints) default to today
    ["lf-date", "complaint-date"].forEach(function (id) {
      var field = $(id);
      if (field) { field.value = today; }
    });
  }

  /* ============================================================
     BOOKING — fare calculation + confirmation panel
     ============================================================ */
  function calculatePrice(ticketType, passengers) {
    var pricePerPerson = 30; // flat Red Line Metrobus fare (Rs. 30)
    if (ticketType === "return") { pricePerPerson = 60; }
    return pricePerPerson * passengers;
  }

  function showBooking() {
    var name = $("passanger-name").value.trim();
    var from = $("from-station").value;
    var to = $("to-station").value;
    var ticketType = $("ticket-type").value;
    var passengers = $("passenger-count").value;
    var date = $("date").value;

    if (name === "" || passengers === "" || date === "") {
      alert("Please fill in your name, number of passengers, and date.");
      return;
    }
    if (from === to) {
      alert("From station and To station cannot be the same.");
      return;
    }

    var totalPrice = calculatePrice(ticketType, passengers);

    var box = $("confirmation-box");
    box.innerHTML =
      "<h3>Booking Summary</h3>" +
      lines([
        "<b>Booking ID:</b> " + esc(ref("NS")),
        "<b>Passenger Name:</b> " + esc(name),
        "<b>Route:</b> " + esc(from) + " to " + esc(to),
        "<b>Ticket Type:</b> " + esc(ticketType),
        "<b>Passengers:</b> " + esc(passengers),
        "<b>Date:</b> " + esc(date),
        "<b>Total Fare:</b> Rs. " + esc(totalPrice)
      ]) +
      "<p><i>Note: Front-end demo only. No real ticket issued.</i></p>";
  }

  function initBooking() {
    var form = $("booking-form");
    if (!form) { return; }

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      showBooking();
    });

    var resetBtn = $("book-btn-reset");
    if (resetBtn) {
      resetBtn.addEventListener("click", function () {
        $("confirmation-box").innerHTML = "";
      });
    }
  }

  /* ============================================================
     TERMINALS — live station search + line filter
     ============================================================ */
  function initFinder() {
    var form = $("station-finder");
    if (!form) { return; }

    var search = $("station-search");
    var lineFilter = $("line-filter");
    var cards = Array.prototype.slice.call(document.querySelectorAll(".stations .card"));
    var count = $("station-count");
    var empty = $("no-results");

    function filterStations() {
      var query = search.value.trim().toLowerCase();
      var line = lineFilter.value;
      var shown = 0;

      cards.forEach(function (card) {
        var name = card.querySelector("h3").textContent.toLowerCase();
        var cardLines = Array.prototype.map.call(card.querySelectorAll("p"), function (p) {
          return p.textContent.trim();
        });
        var matchName = query === "" || name.indexOf(query) !== -1;
        var matchLine = line === "all" || cardLines.indexOf(line) !== -1;
        var show = matchName && matchLine;
        card.hidden = !show;
        if (show) { shown++; }
      });

      count.textContent = shown + (shown === 1 ? " station" : " stations");
      if (empty) { empty.hidden = shown !== 0; }
    }

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      filterStations();
    });
    search.addEventListener("input", filterStations);
    lineFilter.addEventListener("change", filterStations);
  }

  /* ============================================================
     LOST & FOUND — reference number on submit
     ============================================================ */
  function initLostFound() {
    var form = $("lf-form");
    if (!form) { return; }

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      if (!form.checkValidity()) { form.reportValidity(); return; }

      var type = form.querySelector('input[name="type"]:checked').value; // lost | found
      var box = $("lf-confirm");
      box.innerHTML =
        "<h3>Report received</h3>" +
        lines([
          "<b>Reference:</b> " + esc(ref("NS-LF")),
          "<b>Type:</b> " + esc(type === "found" ? "Found an item" : "Lost an item"),
          "<b>Item:</b> " + esc($("item-name").value.trim()),
          "<b>Station:</b> " + esc($("station").value),
          "<b>Reported by:</b> " + esc($("name").value.trim())
        ]) +
        "<p><i>The station desk will check it against handed-in items. Demo only — nothing is saved.</i></p>";
      box.classList.add("show");
    });
  }

  /* ============================================================
     COMPLAINTS — reference number on submit
     ============================================================ */
  function initComplaints() {
    var form = $("complaint-form");
    if (!form) { return; }

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      if (!form.checkValidity()) { form.reportValidity(); return; }

      var level = form.querySelector('input[name="level"]:checked');
      var box = $("complaint-confirm");
      box.innerHTML =
        "<h3>Complaint received</h3>" +
        lines([
          "<b>Reference:</b> " + esc(ref("NS-C")),
          "<b>Name:</b> " + esc($("c-name").value.trim()),
          "<b>Issue type:</b> " + esc($("cat").value),
          "<b>Station:</b> " + esc($("c-station").value),
          "<b>Seriousness:</b> " + esc(level ? level.value : "minor")
        ]) +
      "<p>Quote your reference if you follow up with passenger support. Demo only — nothing is sent.</p>";
      box.classList.add("show");
    });
  }

  /* ---------- boot ---------- */
  function init() {
    initDates();
    initBooking();
    initFinder();
    initLostFound();
    initComplaints();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();