(function () {
  'use strict';

  var RSVP_ENDPOINT = "https://script.google.com/macros/s/AKfycbyOnQB_Y-Cy3UlI2xQpBSsiZUl5tOwOBJz4Yu6w20neCLIvpokrdwhGccIBcZiewVal/exec";

  var CONTENT = {
    en: {
      hero: { date: "12 December 2026", prompt: "curious what's behind the curtain?", cta: "RSVP", toggle_open: "step inside", toggle_close: "close curtain", playlist_btn: "our playlist", playlist_title: "songs for the day" },
      countdown: { eyebrow: "Counting down", title: "Until our day", days: "Days", hours: "Hours", minutes: "Minutes", seconds: "Seconds", arrived: "Today is our day." },
      story: {
        eyebrow: "Our Story", title: "How it began",
        p1: "Being together has taught us how simple happiness can be. Over time, we have naturally become each other’s home, comfort, and safest place. Loving each other makes us want to grow, take better care of ourselves, and become better versions of ourselves every day. Through the difficult days and the happy ones, we’ve always been there for each other.",
        p2: "The day we decided to spend forever together will always hold a special place in our hearts. And now, as we look forward to our wedding on December 12th, 2026, we couldn’t be happier to begin this new chapter, side by side."
      },
      timeline: { eyebrow_label: "Arrival", title: "When to Arrive", venue_note: "Upon arrival, please head to the 3rd floor first. Guest reception will begin there.", family_only: "Private Family Ceremony", engagement: "Chinese Engagement Ceremony", tea: "Tea Ceremony", welcome: "Guest Welcome", welcome_sub: "Reception begins", welcome_lunch: "Lunch service begins at 11:30.", note: "We look forward to welcoming you from 11:00. Lunch will be served from 11:30." },
      dress: { eyebrow: "Dress Code", title: "All Colours Are Welcome", desc: "Come dressed for a bright glasshouse lunch. Light fabrics and comfortable shoes are encouraged.", ivory: "Ivory", sage: "Sage", champagne: "Champagne", green: "Deep Sage", note: "Kindly reserve white & ivory tones for the bride" },
      exp: { eyebrow: "not activities — the things we'll remember", title: "What We'll Take Home", table_title: "one long table, one long conversation", table_desc: "No round tables — one long conversation instead.", photo_booth_caption: "Say whatever you want. We'll watch it back later.", cake_caption: "Strawberries and icing, in place of a formal cake-cutting.", perfume_kicker: "blend your own", perfume_caption: "THE LIBRARY · Warm & classic | TEA AT 4 · White tea & soft musk | THE GARNET · Orange blossom & moss | Mix the three however you like.", flowers_caption: "Take a photo. Keep the moment." },
      rsvp: {
        eyebrow: "RSVP", bridge: "", title: "We've Saved You a Seat", desc: "Let us know you're coming.",
        label_date: "Date", label_venue: "Venue",
        field_side: "Whose side are you joining?", side_groom: "Groom's side", side_bride: "Bride's side",
        field_first_name: "First name", field_last_name: "Last name",
        field_attending: "Will you join us?", yes: "Joyfully, yes", no: "Sadly, can't make it",
        field_guests: "Number of guests (incl. you)", session_default: "You're joining us for the reception lunch — 11:30",
        session_reveal: "Also invited to the morning ceremony? Let us know", session_lunch: "Reception lunch — 11:30", session_both: "Tea ceremony & reception (close family)",
        dietary_note: "This helps us prepare food and seating for everyone.", field_dietary: "Dietary note", field_dietary_ph: "Allergies, vegetarian, etc. (optional)",
        field_contact: "Contact number", field_contact_ph: "So we can reach you if needed",
        field_message: "Message", submit: "Confirm my seat", submitting: "Sending...", deadline_note: "kindly reply by 12 November 2026",
        confirmed_title: "You're at the table", view_map: "View on Maps", add_calendar: "Add to calendar", edit_response: "Edit response",
        error_required: "Please fill in the required fields.", error_generic: "Something went wrong. Please try again."
      },
      loc: { eyebrow: "Location", address: "Address to be confirmed", parking: "On-site parking available — please follow signage from the entrance.", cta_directions: "View on Google Maps" },
      faq: { eyebrow_label: "Notes", title: "Good to Know" },
      memories: {
        nav: "Share Memories", title: "Share Your Memories",
        desc: "Share the photos and videos you took on our wedding day so we can remember it through your eyes.",
        loading: "Checking uploads…", closed: "Uploads are closed.", unavailable: "Uploads are temporarily unavailable. Please try again later.",
        limits: "Choose up to {max} files. Photos up to {size} MiB each (JPG, PNG, HEIC, HEIF, WebP). Videos up to {videoSize} MiB each (MP4, MOV).",
        photo_limits: "Choose up to {max} photos, {size} MiB each (JPG, PNG, HEIC, HEIF, WebP).",
        select: "Add Photos & Videos", add: "Add More Photos & Videos", share: "Share Memories", retry: "Retry Failed Uploads",
        select_photos: "Select Photos", add_photos: "Add More Photos",
        selected: "Selected files ({count})", remove: "Remove {name}", remove_button: "Remove", progress: "Upload progress",
        uploading: "{uploaded} of {total} files uploaded ({percent}%)", failed: "Some files could not be sent. You can retry the remaining files.",
        thank_you: "Thank you for sharing these memories with us ♡", uploaded: "Files uploaded ({count})",
        selection_limit: "You can select up to {max} files at a time.",
        too_large: "This photo is larger than {size} MiB.", video_too_large: "This video is larger than {videoSize} MiB.",
        video_unavailable: "Video uploads are unavailable. You can still share photos.",
        invalid: "Choose a valid JPG, PNG, HEIC, HEIF, WebP, MP4 or MOV file.",
        network: "The connection was interrupted. Please try again.", rate_limited: "Too many uploads right now. Please wait a few minutes and try again.",
        storage_full: "Upload storage is full. Please contact the couple.",
        gallery: "Wedding Gallery", gallery_desc: "Photos from our wedding photographer.",
        photobooth: "Photobooth Gallery", photobooth_desc: "Photos from the photobooth.",
        soon: "Coming Soon", open_wedding: "View Wedding Gallery", open_photobooth: "View Photobooth Gallery", photowish: "Leave a Wish on PhotoWish"
      },
      footer: { message: "Thank you for celebrating with us.\nWe'll see you on December 12.\n\n#TaKaeTogether" }
    },
    th: {
      hero: { date: "12 ธันวาคม 2569", prompt: "อยากรู้ไหมว่าหลังม่านมีอะไร?", cta: "ตอบรับคำเชิญ", toggle_open: "ก้าวเข้ามา", toggle_close: "ปิดม่าน", playlist_btn: "เพลย์ลิสต์ของเรา", playlist_title: "เพลงประจำวันนี้" },
      countdown: { eyebrow: "นับถอยหลัง", title: "ถึงวันของเรา", days: "วัน", hours: "ชั่วโมง", minutes: "นาที", seconds: "วินาที", arrived: "วันนี้คือวันของเรา" },
      story: {
        eyebrow: "เรื่องราวของเรา", title: "จุดเริ่มต้น",
        p1: "จากออเดอร์กาแฟธรรมดา เสียงหัวเราะที่แบ่งปัน และมิตรภาพที่ค่อยๆ เติบโต กลายเป็นช่วงเวลาที่ดีที่สุดของทุกวัน",
        p2: "วันนี้ท่ามกลางแสงอบอุ่นจากกระจกและคนที่เรารัก เราพร้อมเริ่มต้นบทใหม่ไปด้วยกัน"
      },
      timeline: { eyebrow_label: "การมาถึง", title: "เวลามาถึง", venue_note: "เมื่อมาถึง กรุณาขึ้นไปที่ชั้น 3 ก่อน จุดต้อนรับแขกจะอยู่ที่ชั้น 3", family_only: "พิธีส่วนตัวของครอบครัว", engagement: "พิธีสู่ขอแบบจีน", tea: "พิธีรดน้ำชา", welcome: "ต้อนรับแขก", welcome_sub: "เริ่มงานเลี้ยงต้อนรับ", welcome_lunch: "เริ่มเสิร์ฟอาหารกลางวันเวลา 11:30 น.", note: "เรายินดีต้อนรับทุกท่านตั้งแต่เวลา 11:00 น. และจะเริ่มเสิร์ฟอาหารกลางวันเวลา 11:30 น." },
      dress: { eyebrow: "การแต่งกาย", title: "อ่อนหวาน เรียบง่าย สบายตัว", desc: "แต่งกายสบายๆ โทนสีอ่อน เหมาะกับมื้อกลางวันในเรือนกระจกที่สว่างไสว ห้องจะแวววาวมากพอแล้ว ให้ชุดของคุณดูนุ่มนวล", ivory: "งาช้าง", sage: "เขียวเซจ", champagne: "แชมเปญ", green: "เขียวเข้ม", note: "ขอสงวนโทนสีขาวและงาช้างไว้สำหรับเจ้าสาว" },
      exp: { eyebrow: "ไม่ใช่กิจกรรม — แต่เป็นสิ่งที่เราจะจดจำ", title: "สิ่งที่เราจะพกกลับไป", table_title: "โต๊ะยาวหนึ่งโต๊ะ บทสนทนาที่ไม่รู้จบ", table_desc: "ครอบครัวและเพื่อนฝูง เคียงบ่าเคียงไหล่ — คำอวยพรจากพ่อแม่ เรื่องเล่าเก่าๆ ที่ถูกเล่าซ้ำ จานอาหารที่ส่งต่อกันด้วยมือ นี่คือหัวใจของวันนี้", photo_booth_caption: "ไม่ใช่กล้อง — แต่คือเสียงหัวเราะที่คุณจะเก็บไว้", cake_caption: "ไม่ใช่เค้ก — แต่คือความสุขที่ทุกคนมารวมตัวกัน", perfume_kicker: "ผสมน้ำหอมของคุณเอง", perfume_caption: "ไม่ใช่ของชำร่วย แต่เป็นกลิ่นที่จะกลายเป็นความทรงจำ อีกหลายปีข้างหน้า แค่ได้กลิ่นก็เหมือนกลับมาที่โต๊ะของเรา", flowers_caption: "ถ่ายรูป แล้วเก็บช่วงเวลานี้ไว้" },
      rsvp: {
        eyebrow: "ตอบรับคำเชิญ", bridge: "เราเก็บที่นั่งไว้ให้คุณที่โต๊ะยาวของเราแล้ว", title: "ร่วมโต๊ะกับเรา", desc: "การมาร่วมงานของคุณมีความหมายกับเรามาก แจ้งรายละเอียดสั้นๆ แล้วที่นั่งของคุณจะพร้อม",
        label_date: "วันที่", label_venue: "สถานที่",
        field_side: "คุณมาร่วมงานฝ่ายไหน?", side_groom: "ฝ่ายเจ้าบ่าว", side_bride: "ฝ่ายเจ้าสาว",
        field_first_name: "ชื่อจริง", field_last_name: "นามสกุล",
        field_attending: "จะมาร่วมงานกับเราไหม?", yes: "ยินดีอย่างยิ่งค่ะ/ครับ", no: "เสียดาย ไม่สามารถมาได้",
        field_guests: "จำนวนผู้เข้าร่วม (รวมคุณ)", session_default: "คุณจะเข้าร่วมงานเลี้ยงมื้อกลางวัน — 11:30 น.",
        session_reveal: "ได้รับเชิญร่วมพิธีช่วงเช้าด้วยหรือไม่? แจ้งเราได้เลย", session_lunch: "งานเลี้ยงมื้อกลางวัน — 11:00 น.", session_both: "พิธีรดน้ำชาและงานเลี้ยง (ญาติสนิท)",
        dietary_note: "ข้อมูลนี้ช่วยให้เราจัดเตรียมอาหารและที่นั่งให้ทุกคนได้พอดี", field_dietary: "ข้อมูลด้านอาหาร", field_dietary_ph: "แพ้อาหาร มังสวิรัติ ฯลฯ (ถ้ามี)",
        field_contact: "เบอร์ติดต่อ", field_contact_ph: "เผื่อเราต้องติดต่อกลับ",
        field_message: "ข้อความถึงเรา", submit: "ยืนยันที่นั่งของฉัน", submitting: "กำลังส่ง...", deadline_note: "กรุณาตอบรับภายใน 12 พฤศจิกายน 2569",
        confirmed_title: "คุณมีที่นั่งแล้ว", view_map: "ดูแผนที่", add_calendar: "เพิ่มลงปฏิทิน", edit_response: "แก้ไขคำตอบ",
        error_required: "กรุณากรอกข้อมูลที่จำเป็นให้ครบถ้วน", error_generic: "เกิดข้อผิดพลาด กรุณาลองอีกครั้ง"
      },
      loc: { eyebrow: "สถานที่", address: "ที่อยู่จะแจ้งให้ทราบเร็วๆ นี้", parking: "มีที่จอดรถภายในสถานที่ — กรุณาปฏิบัติตามป้ายบอกทางจากทางเข้า", cta_directions: "ดูใน Google Maps" },
      faq: { eyebrow_label: "หมายเหตุ", title: "สิ่งที่ควรรู้" },
      memories: {
        nav: "แบ่งปันความทรงจำ", title: "แบ่งปันภาพความประทับใจ",
        desc: "ร่วมแบ่งปันรูปและวิดีโอที่คุณถ่ายในวันงาน เพื่อให้เราได้จดจำช่วงเวลาดี ๆ ผ่านมุมมองของคุณ",
        loading: "กำลังตรวจสอบการอัปโหลด…", closed: "ปิดรับรูปและวิดีโอแล้ว", unavailable: "อัปโหลดไม่ได้ชั่วคราว กรุณาลองอีกครั้งในภายหลัง",
        limits: "เลือกได้ครั้งละไม่เกิน {max} ไฟล์ รูปไม่เกิน {size} MiB ต่อไฟล์ (JPG, PNG, HEIC, HEIF, WebP) วิดีโอไม่เกิน {videoSize} MiB ต่อไฟล์ (MP4, MOV)",
        photo_limits: "เลือกได้ครั้งละไม่เกิน {max} รูป รูปละไม่เกิน {size} MiB (JPG, PNG, HEIC, HEIF, WebP)",
        select: "เลือกรูปและวิดีโอ", add: "เลือกรูปและวิดีโอเพิ่ม", share: "ส่งให้บ่าวสาว", retry: "ลองส่งไฟล์ที่ยังไม่สำเร็จอีกครั้ง",
        select_photos: "เลือกรูป", add_photos: "เลือกรูปเพิ่ม",
        selected: "เลือกแล้ว {count} ไฟล์", remove: "นำ {name} ออก", remove_button: "นำออก", progress: "ความคืบหน้าการอัปโหลด",
        uploading: "ส่งสำเร็จ {uploaded} จาก {total} ไฟล์ ({percent}%)", failed: "ส่งบางไฟล์ไม่สำเร็จ คุณสามารถลองส่งไฟล์ที่เหลืออีกครั้งได้",
        thank_you: "ขอบคุณที่ร่วมแบ่งปันความทรงจำกับเราสองคน ♡", uploaded: "ส่งสำเร็จ {count} ไฟล์",
        selection_limit: "เลือกได้ครั้งละไม่เกิน {max} ไฟล์",
        too_large: "รูปนี้มีขนาดเกิน {size} MiB", video_too_large: "วิดีโอนี้มีขนาดเกิน {videoSize} MiB",
        video_unavailable: "ขณะนี้ยังอัปโหลดวิดีโอไม่ได้ คุณยังส่งรูปได้",
        invalid: "กรุณาเลือกไฟล์ JPG, PNG, HEIC, HEIF, WebP, MP4 หรือ MOV ที่เปิดได้",
        network: "การเชื่อมต่อขัดข้อง กรุณาลองอีกครั้ง", rate_limited: "ขณะนี้มีการส่งภาพจำนวนมาก กรุณารอสักครู่แล้วลองอีกครั้ง",
        storage_full: "พื้นที่เก็บไฟล์เต็มแล้ว กรุณาติดต่อบ่าวสาว",
        gallery: "ภาพจากช่างภาพ", gallery_desc: "ภาพงานแต่งงานจากช่างภาพของเรา",
        photobooth: "ภาพจากโฟโต้บูธ", photobooth_desc: "ภาพถ่ายจากโฟโต้บูธในงาน",
        soon: "เร็ว ๆ นี้", open_wedding: "ดูภาพจากช่างภาพ", open_photobooth: "ดูภาพจากโฟโต้บูธ", photowish: "ฝากคำอวยพรผ่าน PhotoWish"
      },
      footer: { message: "ขอบคุณที่มาร่วมฉลองกับเรา\nพบกัน 12 ธันวาคมนี้ค่ะ" }
    }
  };

  var FAQ_RAW = [
    { en_q: "What should I wear?", en_a: "Smart casual. All colours are welcome — we only ask that white and ivory tones be reserved for the bride. Light fabrics and comfortable shoes are encouraged for our glasshouse lunch.", th_q: "ควรแต่งตัวแบบไหน?", th_a: "Smart casual ได้ทุกสี โดยขอสงวนโทนสีขาวและงาช้างไว้สำหรับเจ้าสาว แนะนำผ้าเนื้อเบาและรองเท้าที่ใส่สบายสำหรับมื้อกลางวันในเรือนกระจก" },
    { en_q: "Is the celebration indoors or outdoors?", en_a: "Inside SOL House’s bright glasshouse, surrounded by garden views. You’ll be comfortably indoors, with the feeling of an outdoor celebration.", th_q: "งานจัดในร่มหรือกลางแจ้ง?", th_a: "จัดในเรือนกระจกที่ SOL House ซึ่งมีวิวสวนโดยรอบ อยู่ในอาคารทั้งหมด อากาศแบบไหนก็ไม่มีปัญหา" },
    { en_q: "Can I bring a plus-one or my kids?", en_a: "Please refer to your RSVP for the number of seats reserved for your invitation. If you have any questions, feel free to reach out to us directly.", th_q: "พาคนติดหรือลูกไปด้วยได้ไหม?", th_a: "กรุณาดูจำนวนที่นั่งที่สำรองไว้สำหรับคำเชิญของคุณใน RSVP หากมีคำถามสามารถติดต่อเราได้โดยตรง" },
    { en_q: "What time should I arrive?", en_a: "Please arrive by 11:00 for guest welcome — everything else unfolds naturally from there.", th_q: "ควรไปถึงเวลาไหน?", th_a: "กรุณามาถึงภายใน 11:00 น. เพื่อร่วมต้อนรับแขก จากนั้นทุกอย่างจะดำเนินไปตามธรรมชาติ" },
    { en_q: "Where do I park?", en_a: "On-site parking is available at SOL House Bangkok — follow the signage from the entrance.", th_q: "จอดรถที่ไหน?", th_a: "มีที่จอดรถภายใน SOL House Bangkok กรุณาปฏิบัติตามป้ายบอกทางจากทางเข้า" },
    { en_q: "Is there a colour to avoid?", en_a: "We kindly ask guests to avoid white and ivory, reserved for the bride.", th_q: "มีสีที่ควรเลี่ยงไหม?", th_a: "ขอความกรุณาแขกงดใส่สีขาวและงาช้าง เนื่องจากสงวนไว้สำหรับเจ้าสาว" }
  ];

  var PLAYLIST_RAW = [
    { moment_en: "Entrance", moment_th: "เดินเข้างาน", title: "Speechless" },
    { moment_en: "Cake", moment_th: "ตัดเค้ก", title: "Perfect Two" },
    { moment_en: "Bouquet", moment_th: "โยนช่อดอกไม้", title: "Sugar Sugar" }
  ];

  var state = {
    lang: 'en',
    curtainOpen: false,
    playlistOpen: false,
    faqOpen: {},
    rsvpConfirmed: false,
    morningRevealed: false,
    rsvpSubmitting: false,
    rsvpSide: 'groom', rsvpFirstName: '', rsvpLastName: '',
    rsvpAttending: 'yes', rsvpGuestCount: 1, rsvpSession: 'lunch', rsvpDietary: '', rsvpContact: '', rsvpMessage: ''
  };

  function get(obj, path) {
    return path.split('.').reduce(function (o, k) { return (o || {})[k]; }, obj);
  }

  var updateMemories = window.initWeddingMemories && window.initWeddingMemories();

  function applyI18n() {
    var t = CONTENT[state.lang];
    document.documentElement.lang = state.lang;
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var val = get(t, el.getAttribute('data-i18n'));
      if (val == null) return;
      el.textContent = val;
    });

    renderFaq();
    renderPlaylist();
    renderRsvpSummary();
    updateCurtainToggleLabel();
    if (updateMemories) updateMemories(t.memories);
  }

  var WEDDING_DATE = new Date('2026-12-12T00:00:00+07:00');

  function updateCountdown() {
    var grid = document.getElementById('countdown-grid');
    var arrived = document.getElementById('countdown-arrived');
    if (!grid || !arrived) return;
    var remaining = WEDDING_DATE.getTime() - Date.now();
    if (remaining <= 0) {
      grid.hidden = true;
      arrived.hidden = false;
      return;
    }
    grid.hidden = false;
    arrived.hidden = true;
    var days = Math.floor(remaining / 86400000);
    var hours = Math.floor((remaining % 86400000) / 3600000);
    var minutes = Math.floor((remaining % 3600000) / 60000);
    var seconds = Math.floor((remaining % 60000) / 1000);
    document.getElementById('countdown-days').textContent = String(days).padStart(2, '0');
    document.getElementById('countdown-hours').textContent = String(hours).padStart(2, '0');
    document.getElementById('countdown-minutes').textContent = String(minutes).padStart(2, '0');
    document.getElementById('countdown-seconds').textContent = String(seconds).padStart(2, '0');
  }

  function initCountdown() {
    updateCountdown();
    window.setInterval(updateCountdown, 1000);
  }

  function renderFaq() {
    var lang = state.lang;
    var list = document.getElementById('faq-list');
    list.innerHTML = '';
    FAQ_RAW.forEach(function (item, i) {
      var q = lang === 'en' ? item.en_q : item.th_q;
      var a = lang === 'en' ? item.en_a : item.th_a;
      var open = !!state.faqOpen[i];
      var wrap = document.createElement('div');
      wrap.className = 'faq-item';
      wrap.innerHTML =
        '<h3><button class="faq-btn" id="faq-btn-' + i + '" aria-expanded="' + open + '" aria-controls="faq-panel-' + i + '">' +
          '<span>' + q + '</span><span class="icon" aria-hidden="true">+</span>' +
        '</button></h3>' +
        '<div class="faq-panel' + (open ? ' is-open' : '') + '" id="faq-panel-' + i + '" role="region" aria-labelledby="faq-btn-' + i + '">' + a + '</div>';
      wrap.querySelector('.faq-btn').addEventListener('click', function () {
        state.faqOpen[i] = !state.faqOpen[i];
        renderFaq();
      });
      list.appendChild(wrap);
    });
  }

  function renderPlaylist() {
    var lang = state.lang;
    var list = document.getElementById('playlist-list');
    list.innerHTML = '';
    PLAYLIST_RAW.forEach(function (song) {
      var row = document.createElement('a');
      row.href = '#';
      row.className = 'playlist-item';
      row.innerHTML = '<span class="moment">' + (lang === 'en' ? song.moment_en : song.moment_th) + '</span><span class="title">' + song.title + '</span>';
      list.appendChild(row);
    });
  }

  function updateCurtainToggleLabel() {
    var t = CONTENT[state.lang];
    var btn = document.getElementById('curtain-toggle');
    btn.textContent = state.curtainOpen ? t.hero.toggle_close : t.hero.toggle_open;
    btn.setAttribute('aria-expanded', state.curtainOpen);
  }

  function setCurtainOpen(open) {
    state.curtainOpen = open;
    document.getElementById('hero').classList.toggle('is-open', open);
    updateCurtainToggleLabel();
  }

  function renderRsvpSummary() {
    var lang = state.lang;
    var isAttending = state.rsvpAttending === 'yes';
    var fullName = (state.rsvpFirstName + ' ' + state.rsvpLastName).trim();
    var name = fullName || (lang === 'en' ? 'You' : 'คุณ');
    var text;
    if (lang === 'en') {
      text = name + ' — ' + (isAttending ? (state.rsvpGuestCount + ' guest(s), ' + (state.rsvpSession === 'both' ? 'tea ceremony & reception' : 'reception lunch')) : "won't be attending — you'll be missed");
    } else {
      text = name + ' — ' + (isAttending ? (state.rsvpGuestCount + ' ท่าน, ' + (state.rsvpSession === 'both' ? 'พิธีรดน้ำชาและงานเลี้ยง' : 'งานเลี้ยงมื้อกลางวัน')) : 'ไม่สามารถเข้าร่วมได้ — จะคิดถึงนะ');
    }
    document.getElementById('rsvp-summary').textContent = text;
  }

  function renderRsvpState() {
    document.getElementById('rsvp-confirm').style.display = state.rsvpConfirmed ? 'block' : 'none';
    document.getElementById('rsvp-form').style.display = state.rsvpConfirmed ? 'none' : 'block';

    var isGroomSide = state.rsvpSide === 'groom';
    var groomBtn = document.getElementById('rsvp-side-groom'), brideBtn = document.getElementById('rsvp-side-bride');
    groomBtn.classList.toggle('is-active', isGroomSide);
    groomBtn.setAttribute('aria-pressed', isGroomSide);
    brideBtn.classList.toggle('is-active', !isGroomSide);
    brideBtn.setAttribute('aria-pressed', !isGroomSide);

    var isAttending = state.rsvpAttending === 'yes';
    var yesBtn = document.getElementById('rsvp-yes'), noBtn = document.getElementById('rsvp-no');
    yesBtn.classList.toggle('is-active', isAttending);
    yesBtn.setAttribute('aria-pressed', isAttending);
    noBtn.classList.toggle('is-active', !isAttending);
    noBtn.setAttribute('aria-pressed', !isAttending);
    document.getElementById('rsvp-attending-fields').style.display = isAttending ? 'block' : 'none';

    document.getElementById('rsvp-guest-count').textContent = state.rsvpGuestCount;

    document.getElementById('rsvp-session-options').classList.toggle('is-open', state.morningRevealed);
    document.getElementById('rsvp-session-reveal').style.display = state.morningRevealed ? 'none' : 'inline-block';
    document.getElementById('rsvp-session-lunch').classList.toggle('is-active', state.rsvpSession === 'lunch');
    document.getElementById('rsvp-session-both').classList.toggle('is-active', state.rsvpSession === 'both');

    renderRsvpSummary();
  }

  function setRsvpSubmitting(isSubmitting) {
    state.rsvpSubmitting = isSubmitting;
    var btn = document.getElementById('rsvp-submit');
    var form = document.getElementById('rsvp-form');
    var t = CONTENT[state.lang];
    btn.disabled = isSubmitting;
    btn.textContent = isSubmitting ? t.rsvp.submitting : t.rsvp.submit;
    form.setAttribute('aria-busy', isSubmitting ? 'true' : 'false');
  }

  function showRsvpError(message) {
    var el = document.getElementById('rsvp-error');
    el.textContent = message;
    el.style.display = 'block';
    el.focus();
  }

  function hideRsvpError() {
    var el = document.getElementById('rsvp-error');
    el.style.display = 'none';
    el.textContent = '';
  }

  function resetRsvpFormFields() {
    state.rsvpSide = 'groom';
    state.rsvpFirstName = '';
    state.rsvpLastName = '';
    state.rsvpAttending = 'yes';
    state.rsvpGuestCount = 1;
    state.rsvpSession = 'lunch';
    state.rsvpDietary = '';
    state.rsvpContact = '';
    state.rsvpMessage = '';
    state.morningRevealed = false;
    document.getElementById('rsvp-first-name').value = '';
    document.getElementById('rsvp-last-name').value = '';
    document.getElementById('rsvp-dietary').value = '';
    document.getElementById('rsvp-contact').value = '';
    document.getElementById('rsvp-message').value = '';
  }

  function submitRsvp() {
    if (state.rsvpSubmitting) return;
    hideRsvpError();

    var firstName = document.getElementById('rsvp-first-name').value.trim();
    var lastName = document.getElementById('rsvp-last-name').value.trim();
    var message = document.getElementById('rsvp-message').value.trim();
    var side = state.rsvpSide;
    var attending = state.rsvpAttending;
    var guestCount = attending === 'yes' ? state.rsvpGuestCount : 0;

    if (!side || !firstName || !lastName || !attending || (attending === 'yes' && guestCount < 1)) {
      showRsvpError(CONTENT[state.lang].rsvp.error_required);
      return;
    }

    var payload = {
      side: side,
      firstName: firstName,
      lastName: lastName,
      guestCount: String(guestCount),
      attending: attending,
      message: message,
      language: state.lang,
      submittedAt: new Date().toISOString()
    };

    setRsvpSubmitting(true);

    // Apps Script runs doPost before redirecting to its response echo URL, which
    // intermittently 404s even though the row was saved. no-cors makes that a
    // resolved (opaque) response; only real network failures reject.
    fetch(RSVP_ENDPOINT, {
      method: 'POST',
      mode: 'no-cors',
      body: new URLSearchParams(payload)
    })
      .then(function () {
        state.rsvpFirstName = firstName;
        state.rsvpLastName = lastName;
        state.rsvpGuestCount = guestCount;
        state.rsvpMessage = message;
        state.rsvpConfirmed = true;
        setRsvpSubmitting(false);
        renderRsvpState();
        resetRsvpFormFields();
        document.getElementById('rsvp-confirm').focus();
      })
      .catch(function (err) {
        console.error('RSVP submission failed:', err);
        setRsvpSubmitting(false);
        showRsvpError(CONTENT[state.lang].rsvp.error_generic);
      });
  }

  function downloadIcs() {
    // Serve a real .ics file rather than a transient blob URL, which is
    // unreliable in some iOS browsers and in-app webviews.
    window.location.href = 'kanokwan-patipan-wedding.ics';
  }

  function initRevealObserver() {
    if (typeof IntersectionObserver === 'undefined') return;
    var els = document.querySelectorAll('[data-reveal]');
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('is-visible'); io.unobserve(e.target); }
      });
    }, { threshold: 0.15 });
    els.forEach(function (el) { io.observe(el); });
  }

  function initStoryVideoMotion() {
    var video = document.querySelector('.story-video');
    if (!video || typeof window.matchMedia !== 'function') return;

    var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    function syncVideo() {
      if (reduceMotion.matches) {
        video.pause();
        video.removeAttribute('autoplay');
        if (video.readyState >= 1) video.currentTime = 0;
        return;
      }

      video.setAttribute('autoplay', '');
      var playPromise = video.play();
      if (playPromise && typeof playPromise.catch === 'function') playPromise.catch(function () {});
    }

    syncVideo();
    if (typeof reduceMotion.addEventListener === 'function') {
      reduceMotion.addEventListener('change', syncVideo);
    } else if (typeof reduceMotion.addListener === 'function') {
      reduceMotion.addListener(syncVideo);
    }
  }

  function initGalleryVideoMotion() {
    var video = document.querySelector('.gallery-feature video');
    if (!video || typeof window.matchMedia !== 'function' || typeof IntersectionObserver !== 'function') return;

    var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    var observer = null;
    var hasTriggered = false;

    function resetVideo() {
      video.pause();
      try {
        video.currentTime = 0;
      } catch (error) {}
    }

    function stopObserving() {
      if (!observer) return;
      observer.disconnect();
      observer = null;
    }

    function startObserving() {
      if (observer || hasTriggered || reduceMotion.matches) return;

      observer = new IntersectionObserver(function (entries) {
        var entry = entries[0];
        if (!entry || !entry.isIntersecting || entry.intersectionRatio < 0.5 || reduceMotion.matches || hasTriggered) return;

        hasTriggered = true;
        stopObserving();
        video.muted = true;
        video.defaultMuted = true;
        try {
          video.currentTime = 0;
        } catch (error) {}

        var playPromise;
        try {
          playPromise = video.play();
        } catch (error) {
          resetVideo();
          return;
        }
        if (playPromise && typeof playPromise.catch === 'function') {
          playPromise.catch(function () {
            resetVideo();
          });
        }
      }, { threshold: 0.5 });
      observer.observe(video);
    }

    function syncVideo() {
      if (reduceMotion.matches) {
        stopObserving();
        resetVideo();
        return;
      }

      startObserving();
    }

    syncVideo();
    if (typeof reduceMotion.addEventListener === 'function') {
      reduceMotion.addEventListener('change', syncVideo);
    } else if (typeof reduceMotion.addListener === 'function') {
      reduceMotion.addListener(syncVideo);
    }
  }

  function initGalleryLightbox() {
    var dialog = document.getElementById('rg-lightbox');
    if (!dialog) return;
    var triggers = Array.prototype.slice.call(document.querySelectorAll('.rg-photo'));
    if (!triggers.length) return;

    var stage = dialog.querySelector('.rg-lightbox__stage');
    var countEl = dialog.querySelector('.rg-lightbox__count');
    var closeBtn = dialog.querySelector('.rg-lightbox__close');
    var prevBtn = dialog.querySelector('.rg-lightbox__nav--prev');
    var nextBtn = dialog.querySelector('.rg-lightbox__nav--next');
    var hasModal = typeof dialog.showModal === 'function';
    var BASE = 'assets/gallery/ratchaburi-e-card/';
    var WIDTHS = { p: [480, 720, 1080], l: [800, 1200, 1800] };
    var current = 0;
    var lastTrigger = null;
    var isOpen = false;

    function srcset(id, orient, ext, web) {
      var prefix = web || BASE + 'web/rc-' + id;
      return WIDTHS[orient].map(function (w) {
        return prefix + '-' + w + '.' + ext + ' ' + w + 'w';
      }).join(', ');
    }

    function render() {
      var trigger = triggers[current];
      var id = trigger.getAttribute('data-rg-id');
      var orient = trigger.getAttribute('data-rg-o');
      var thumb = trigger.querySelector('img');
      var picture = document.createElement('picture');
      ['avif', 'webp'].forEach(function (ext) {
        var source = document.createElement('source');
        source.type = 'image/' + ext;
        source.srcset = srcset(id, orient, ext, trigger.getAttribute('data-rg-web'));
        source.sizes = '100vw';
        picture.appendChild(source);
      });
      var img = document.createElement('img');
      img.className = 'rg-lightbox__img';
      img.alt = thumb ? thumb.alt : '';
      img.decoding = 'async';
      img.width = thumb ? thumb.getAttribute('width') : 0;
      img.height = thumb ? thumb.getAttribute('height') : 0;
      img.src = thumb ? thumb.getAttribute('src') : '';
      picture.appendChild(img);
      stage.innerHTML = '';
      stage.appendChild(picture);
      countEl.textContent = (current + 1) + ' / ' + triggers.length;
    }

    function go(step) {
      current = (current + step + triggers.length) % triggers.length;
      render();
    }

    function open(index) {
      current = index;
      lastTrigger = triggers[index];
      render();
      document.documentElement.classList.add('rg-lock');
      if (hasModal) {
        if (!dialog.open) dialog.showModal();
      } else {
        dialog.setAttribute('open', '');
      }
      isOpen = true;
      closeBtn.focus();
    }

    function afterClose() {
      if (!isOpen) return;
      isOpen = false;
      document.documentElement.classList.remove('rg-lock');
      stage.innerHTML = '';
      if (lastTrigger) lastTrigger.focus();
    }

    function close() {
      if (hasModal) {
        if (dialog.open) dialog.close();
      } else {
        dialog.removeAttribute('open');
        afterClose();
      }
    }

    triggers.forEach(function (trigger, index) {
      trigger.addEventListener('click', function () { open(index); });
    });
    closeBtn.addEventListener('click', close);
    prevBtn.addEventListener('click', function () { go(-1); });
    nextBtn.addEventListener('click', function () { go(1); });
    dialog.addEventListener('close', afterClose);

    dialog.addEventListener('click', function (e) {
      if (e.target === dialog || e.target === stage) close();
    });

    dialog.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft' || e.key === 'Left') { e.preventDefault(); go(-1); }
      else if (e.key === 'ArrowRight' || e.key === 'Right') { e.preventDefault(); go(1); }
      else if (!hasModal && (e.key === 'Escape' || e.key === 'Esc')) { e.preventDefault(); close(); }
    });

    var startX = 0;
    var startY = 0;
    var tracking = false;
    dialog.addEventListener('touchstart', function (e) {
      if (e.touches.length !== 1) { tracking = false; return; }
      tracking = true;
      startX = e.touches[0].clientX;
      startY = e.touches[0].clientY;
    }, { passive: true });
    dialog.addEventListener('touchend', function (e) {
      if (!tracking) return;
      tracking = false;
      var t = e.changedTouches[0];
      var dx = t.clientX - startX;
      var dy = t.clientY - startY;
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) go(dx < 0 ? 1 : -1);
    }, { passive: true });
  }

  document.querySelectorAll('.section, #countdown, #story, #timeline, #dresscode, #experiences, #rsvp, #location, #faq').forEach(function (el) {
    el.setAttribute('data-reveal', '');
  });

  initStoryVideoMotion();
  initGalleryVideoMotion();
  initGalleryLightbox();

  var langEnBtn = document.getElementById('lang-en');
  var langThBtn = document.getElementById('lang-th');
  if (langEnBtn) langEnBtn.addEventListener('click', function () { state.lang = 'en'; applyI18n(); });
  if (langThBtn) langThBtn.addEventListener('click', function () { state.lang = 'th'; applyI18n(); });

  document.getElementById('curtain-toggle').addEventListener('click', function () { setCurtainOpen(!state.curtainOpen); });

  var playlistToggleBtn = document.getElementById('playlist-toggle');
  if (playlistToggleBtn) {
    playlistToggleBtn.addEventListener('click', function () {
      state.playlistOpen = !state.playlistOpen;
      var panel = document.getElementById('playlist-panel');
      panel.classList.toggle('is-open', state.playlistOpen);
      this.setAttribute('aria-expanded', state.playlistOpen);
    });
  }

  document.getElementById('hero').addEventListener('mousemove', function (e) {
    var r = this.getBoundingClientRect();
    var mx = (e.clientX - r.left) / r.width - 0.5;
    var my = (e.clientY - r.top) / r.height - 0.5;
    this.style.setProperty('--mx', (mx * 10).toFixed(1) + 'px');
    this.style.setProperty('--my', (my * 10).toFixed(1) + 'px');
  });

  document.getElementById('rsvp-first-name').addEventListener('input', function (e) { state.rsvpFirstName = e.target.value; renderRsvpSummary(); });
  document.getElementById('rsvp-last-name').addEventListener('input', function (e) { state.rsvpLastName = e.target.value; renderRsvpSummary(); });
  document.getElementById('rsvp-dietary').addEventListener('input', function (e) { state.rsvpDietary = e.target.value; });
  document.getElementById('rsvp-contact').addEventListener('input', function (e) { state.rsvpContact = e.target.value; });
  document.getElementById('rsvp-message').addEventListener('input', function (e) { state.rsvpMessage = e.target.value; });

  document.getElementById('rsvp-side-groom').addEventListener('click', function () { state.rsvpSide = 'groom'; renderRsvpState(); });
  document.getElementById('rsvp-side-bride').addEventListener('click', function () { state.rsvpSide = 'bride'; renderRsvpState(); });
  document.getElementById('rsvp-yes').addEventListener('click', function () { state.rsvpAttending = 'yes'; renderRsvpState(); });
  document.getElementById('rsvp-no').addEventListener('click', function () { state.rsvpAttending = 'no'; renderRsvpState(); });
  document.getElementById('rsvp-inc').addEventListener('click', function () { state.rsvpGuestCount = Math.min(8, state.rsvpGuestCount + 1); renderRsvpState(); });
  document.getElementById('rsvp-dec').addEventListener('click', function () { state.rsvpGuestCount = Math.max(1, state.rsvpGuestCount - 1); renderRsvpState(); });
  document.getElementById('rsvp-session-lunch').addEventListener('click', function () { state.rsvpSession = 'lunch'; renderRsvpState(); });
  document.getElementById('rsvp-session-both').addEventListener('click', function () { state.rsvpSession = 'both'; renderRsvpState(); });
  document.getElementById('rsvp-session-reveal').addEventListener('click', function () { state.morningRevealed = true; renderRsvpState(); });
  document.getElementById('rsvp-submit').addEventListener('click', submitRsvp);
  document.getElementById('rsvp-edit').addEventListener('click', function () { state.rsvpConfirmed = false; renderRsvpState(); });
  document.getElementById('rsvp-ics').addEventListener('click', downloadIcs);

  applyI18n();
  renderRsvpState();
  initCountdown();
  initRevealObserver();
  setTimeout(function () { setCurtainOpen(true); }, 1600);
})();
