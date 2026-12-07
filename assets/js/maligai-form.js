/* Sends the public booking request form on maligai.html to Supabase.
   Falls back to a demo success message if Supabase is not configured yet. */
(function () {
  "use strict";
  var form = document.getElementById("booking-form");
  if (!form) return;
  var cfg = window.SSMS_SUPABASE || {};
  var configured = cfg.url && cfg.anonKey && window.supabase;
  var client = configured ? window.supabase.createClient(cfg.url, cfg.anonKey) : null;
  var success = form.parentElement.querySelector(".form-success");

  function val(id) { var el = document.getElementById(id); return el ? el.value.trim() : ""; }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var btn = form.querySelector("button[type=submit]");
    var payload = {
      name: val("b-name"), phone: val("b-phone"), stay_type: val("b-type"),
      room_type: val("b-room"), check_in: val("b-in") || null,
      check_out_text: val("b-out") || null, guests: parseInt(val("b-guests"), 10) || null,
      member_no: val("b-member") || null, note: val("b-note") || null
    };
    function done(ok) {
      btn.disabled = false;
      if (ok) { success.classList.add("show"); success.setAttribute("tabindex", "-1"); success.focus(); form.reset(); }
      else { alert("சமர்ப்பிக்க முடியவில்லை. தயவுசெய்து அலுவலகத்தை தொலைபேசியில் அழைக்கவும். / Could not submit. Please call the office."); }
    }
    btn.disabled = true;
    if (!client) { done(true); return; }   // demo mode
    client.from("booking_requests").insert(payload).then(function (res) { done(!res.error); });
  });
})();
