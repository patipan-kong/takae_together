(function () {
  'use strict';

  window.initWeddingMemories = function () {
    var section = document.getElementById('wedding-memories');
    if (!section) return;

    var endpoint = 'https://takae-together.dyndns.org/wedding-upload.php';
    var elements = {};
    ['limits', 'service', 'controls', 'input', 'select', 'selected', 'files', 'submit', 'progress', 'status', 'error'].forEach(function (id) {
      elements[id] = document.getElementById('memories-' + id);
    });
    var copy, settings, batch;
    var service = 'loading';
    var entries = [];
    var selectionErrors = new Set();
    var uploadedTotal = 0;
    var previewQueue = Promise.resolve();

    function message(key, values) {
      return copy[key].replace(/\{(\w+)\}/g, function (_, name) { return values[name]; });
    }

    function show(el, value) {
      if (el.textContent !== value) el.textContent = value;
      el.hidden = !value;
    }

    function errorMessage(key) {
      return message(key, { size: settings.maxBytes / 1048576, videoSize: (settings.maxVideoBytes || 0) / 1048576, max: settings.maxBatch });
    }

    function render() {
      if (!copy) return;
      var busy = batch && batch.active;
      elements.controls.hidden = !!service;
      show(elements.service, service ? copy[service] : '');
      show(elements.limits, service ? '' : errorMessage(settings.maxVideoBytes ? 'limits' : 'photo_limits'));
      show(elements.selected, entries.length ? message('selected', { count: entries.length }) : '');
      elements.select.textContent = copy[settings && settings.maxVideoBytes
        ? (entries.length || uploadedTotal ? 'add' : 'select')
        : (entries.length || uploadedTotal ? 'add_photos' : 'select_photos')];
      elements.select.disabled = !!busy || (settings && entries.length >= settings.maxBatch);
      elements.files.hidden = !entries.length;
      elements.submit.hidden = !entries.length;
      elements.submit.disabled = !!busy;
      elements.submit.textContent = copy[entries.length && entries.every(function (entry) { return entry.error; }) ? 'retry' : 'share'];
      elements.progress.hidden = !busy;
      elements.progress.setAttribute('aria-label', copy.progress);

      entries.forEach(function (entry) {
        entry.remove.disabled = !!busy;
        entry.remove.textContent = copy.remove_button;
        entry.remove.setAttribute('aria-label', message('remove', { name: entry.file.name }));
        show(entry.detail, entry.error ? errorMessage(entry.error) : '');
      });

      var percent = busy ? Math.floor(100 * batch.processed / batch.bytes) : 0;
      if (busy) elements.progress.value = percent;
      show(elements.status, busy
        ? message('uploading', { uploaded: batch.uploaded, total: batch.total, percent: percent })
        : uploadedTotal ? copy.thank_you + ' ' + message('uploaded', { count: uploadedTotal }) : '');
      show(elements.error, selectionErrors.size ? Array.from(selectionErrors, errorMessage).join(' ')
        : !busy && entries.some(function (entry) { return entry.error; }) ? copy.failed : '');
    }

    function remove(entry) {
      entry.row.remove();
      entries.splice(entries.indexOf(entry), 1);
    }

    function createPreview(entry, thumb) {
      if (!entry.row.isConnected || !window.URL || !URL.createObjectURL) return;
      return new Promise(function (resolve) {
        var source = new Image();
        var url = URL.createObjectURL(entry.file);
        source.onload = source.onerror = function (event) {
          try {
            if (event.type !== 'load' || !entry.row.isConnected) return;
            var canvas = document.createElement('canvas');
            canvas.width = canvas.height = 96;
            var side = Math.min(source.naturalWidth, source.naturalHeight);
            var context = canvas.getContext('2d');
            if (!context || !side) return;
            context.drawImage(source, (source.naturalWidth - side) / 2, (source.naturalHeight - side) / 2, side, side, 0, 0, 96, 96);
            var image = document.createElement('img');
            image.alt = '';
            image.src = canvas.toDataURL('image/jpeg', 0.85);
            thumb.textContent = '';
            thumb.append(image);
          } catch (_) {
            // Keep the file-type label if this device cannot make a thumbnail.
          } finally {
            URL.revokeObjectURL(url);
            resolve();
          }
        };
        source.src = url;
      });
    }

    function requestId() {
      if (crypto.randomUUID) return crypto.randomUUID();
      var bytes = crypto.getRandomValues(new Uint8Array(16));
      bytes[6] = (bytes[6] & 15) | 64;
      bytes[8] = (bytes[8] & 63) | 128;
      var hex = Array.from(bytes, function (byte) { return ('0' + byte.toString(16)).slice(-2); }).join('');
      return hex.slice(0, 8) + '-' + hex.slice(8, 12) + '-' + hex.slice(12, 16) + '-' + hex.slice(16, 20) + '-' + hex.slice(20);
    }

    function add(file, identity, video) {
      var entry = { file: file, identity: identity, video: video, id: requestId(), error: '', sent: 0 };
      entry.row = document.createElement('li');
      entry.row.className = 'memories-file';

      var thumb = document.createElement('span');
      thumb.className = 'memories-thumb';
      thumb.setAttribute('aria-hidden', 'true');
      var extension = file.name.split('.').pop().slice(0, 5).toUpperCase();
      thumb.textContent = extension;
      if (!video) {
        // Decode one photo preview at a time to limit memory use on phones.
        previewQueue = previewQueue.then(function () { return createPreview(entry, thumb); }).catch(function () {});
      }

      var description = document.createElement('span');
      var name = document.createElement('span');
      name.className = 'memories-name';
      name.textContent = file.name;
      entry.detail = document.createElement('span');
      entry.detail.className = 'memories-error';
      description.append(name);
      if (video) {
        var size = document.createElement('small');
        var units = file.size < 1048576 ? 1024 : 1048576;
        size.textContent = new Intl.NumberFormat(undefined, { maximumFractionDigits: 1 }).format(file.size / units)
          + (units === 1024 ? ' KiB' : ' MiB');
        description.append(size);
      }
      description.append(entry.detail);

      entry.remove = document.createElement('button');
      entry.remove.type = 'button';
      entry.remove.className = 'memories-remove';
      entry.remove.addEventListener('click', function () {
        var next = entries[entries.indexOf(entry) + 1] || entries[entries.indexOf(entry) - 1];
        selectionErrors.clear();
        remove(entry);
        render();
        (next ? next.remove : elements.select).focus();
      });
      entry.row.append(thumb, description, entry.remove);
      elements.files.append(entry.row);
      entries.push(entry);
    }

    elements.select.addEventListener('click', function () { elements.input.click(); });
    elements.input.addEventListener('change', function () {
      selectionErrors.clear();
      Array.from(elements.input.files).forEach(function (file) {
        var identity = [file.name, file.size, file.lastModified].join('\n');
        if (entries.some(function (entry) { return entry.identity === identity; })) return;
        var video = /\.(mp4|mov)$/i.test(file.name);
        if (entries.length >= settings.maxBatch) selectionErrors.add('selection_limit');
        else if (video && !settings.maxVideoBytes) selectionErrors.add('video_unavailable');
        else if (video && file.size > settings.maxVideoBytes) selectionErrors.add('video_too_large');
        else if (!video && file.size > settings.maxBytes) selectionErrors.add('too_large');
        else if (!file.size || (!video && !/\.(jpe?g|png|heic|heif|webp)$/i.test(file.name))) selectionErrors.add('invalid');
        else add(file, identity, video);
      });
      elements.input.value = '';
      render();
    });

    function send(entry) {
      return new Promise(function (resolve) {
        var request = new XMLHttpRequest();
        request.open('POST', endpoint);
        request.timeout = entry.video ? 330000 : 180000;
        var form = new FormData();
        form.append('photo', entry.file);
        form.append('id', entry.id);
        function progress(bytes) {
          batch.processed += bytes - entry.sent;
          entry.sent = bytes;
          render();
        }
        request.upload.onprogress = function (event) {
          if (event.lengthComputable) progress(event.loaded / event.total * entry.file.size);
        };
        request.onload = function () {
          var reply;
          try { reply = JSON.parse(request.responseText); } catch (_) {}
          if (request.status === 200 && reply && reply.ok === true) return resolve('');
          var known = ['closed', 'invalid', 'network', 'rate_limited', 'storage_full', 'unavailable'];
          if (request.status === 413 || (reply && reply.error === 'too_large')) {
            return resolve(entry.video ? 'video_too_large' : 'too_large');
          }
          if (reply && known.indexOf(reply.error) !== -1) return resolve(reply.error);
          if (request.status === 429) return resolve('rate_limited');
          resolve('unavailable');
        };
        request.onerror = request.ontimeout = function () { resolve('network'); };
        request.send(form);
      });
    }

    elements.submit.addEventListener('click', async function () {
      if (!entries.length || (batch && batch.active)) return;
      var queue = entries.slice();
      selectionErrors.clear();
      batch = {
        active: true, total: queue.length, uploaded: 0, processed: 0,
        bytes: queue.reduce(function (sum, entry) { return sum + entry.file.size; }, 0)
      };
      queue.forEach(function (entry) { entry.sent = 0; entry.error = ''; });
      render();

      async function worker() {
        while (queue.length) {
          var entry = queue.shift();
          entry.error = await send(entry).catch(function () { return 'network'; });
          batch.processed += entry.file.size - entry.sent;
          if (!entry.error) batch.uploaded++;
          render();
        }
      }

      await Promise.all(Array.from({ length: Math.min(settings.concurrency, queue.length) }, worker));
      entries.filter(function (entry) { return !entry.error; }).forEach(remove);
      uploadedTotal += batch.uploaded;
      batch.active = false;
      render();
      if (document.activeElement === document.body) (entries.length ? elements.submit : elements.select).focus();
    });

    function enableLink(name, value) {
      if (typeof value !== 'string' || !/^https:\/\//i.test(value)) return;
      var url;
      try { url = new URL(value); } catch (_) { return; }
      var link = document.getElementById('memories-' + name + '-link');
      var placeholder = document.getElementById('memories-' + name + '-status');
      link.href = url.href;
      link.hidden = false;
      if (placeholder) placeholder.hidden = true;
    }

    function setTranslations(translations) {
      copy = translations;
      render();
    }

    if (!window.fetch || !window.AbortController) {
      service = 'unavailable';
      return setTranslations;
    }

    var configRequest = new AbortController();
    var configTimeout = setTimeout(function () { configRequest.abort(); }, 10000);
    fetch(endpoint, { cache: 'no-store', credentials: 'omit', signal: configRequest.signal })
      .then(function (response) {
        if (!response.ok) throw new Error('Wedding uploads unavailable');
        return response.json();
      })
      .then(function (config) {
        if (config.galleries) {
          ['wedding', 'photobooth', 'photowish'].forEach(function (name) { enableLink(name, config.galleries[name]); });
        }
        if (config.error || !window.crypto || !crypto.getRandomValues) service = 'unavailable';
        else if (!config.enabled) service = 'closed';
        else if (config.maxBatch > 0 && config.maxBytes > 0 && [2, 3].indexOf(config.concurrency) !== -1) {
          settings = config;
          elements.input.accept = '.jpg,.jpeg,.png,.heic,.heif,.webp,image/jpeg,image/png,image/heic,image/heif,image/webp';
          if (config.maxVideoBytes > 0) elements.input.accept += ',.mp4,.mov,video/mp4,video/quicktime';
          service = '';
        } else service = 'unavailable';
      })
      .catch(function () { service = 'unavailable'; })
      .finally(function () { clearTimeout(configTimeout); render(); });

    return setTranslations;
  };
})();
