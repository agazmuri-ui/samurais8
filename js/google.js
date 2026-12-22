/* Cuenta Google del colegio + Drive (progreso en appDataFolder del propio alumno; reporte compartido con el profesor).
   Código listo pero NO probado en línea: requiere configurar GOOGLE_CLIENT_ID y publicar la página (ver LEEME.md). */
window.G = (function () {
  var tokenClient = null, token = null, expira = 0, user = null, scopesPedidos = '';
  var BASE = 'https://www.googleapis.com/drive/v3', UP = 'https://www.googleapis.com/upload/drive/v3';
  function disponible() { return !!(window.CONFIG && CONFIG.GOOGLE_CLIENT_ID); }
  function disponibleProfesor() { return !!(window.CONFIG && CONFIG.GOOGLE_CLIENT_ID_PROFESOR); }
  var clienteActual = '';
  function dominioOk(mail, lista) { return lista.some(function (d) { return mail.endsWith('@' + d); }); }
  function cargarGIS() {
    return new Promise(function (res, rej) {
      if (window.google && google.accounts && google.accounts.oauth2) return res();
      var s = document.createElement('script'); s.src = 'https://accounts.google.com/gsi/client'; s.async = true;
      s.onload = function () { res(); }; s.onerror = function () { rej(new Error('No se pudo cargar Google (¿sin internet?)')); };
      document.head.appendChild(s);
    });
  }
  function pedirToken(scopes, prompt, clientId) {
    clienteActual = clientId || clienteActual;
    return cargarGIS().then(function () {
      return new Promise(function (res, rej) {
        tokenClient = google.accounts.oauth2.initTokenClient({
          client_id: clienteActual, scope: scopes,
          callback: function (r) {
            if (r.error) return rej(new Error(r.error_description || r.error));
            token = r.access_token; expira = Date.now() + (r.expires_in - 60) * 1000; scopesPedidos = scopes; res(token);
          },
          error_callback: function (e) { rej(new Error(e && e.type ? e.type : 'cancelado')); }
        });
        tokenClient.requestAccessToken({ prompt: prompt == null ? '' : prompt });
      });
    });
  }
  function tok() { return token && Date.now() < expira ? Promise.resolve(token) : pedirToken(scopesPedidos, '', clienteActual); }
  function api(url, opt) {
    return tok().then(function (t) {
      opt = opt || {}; opt.headers = Object.assign({ Authorization: 'Bearer ' + t }, opt.headers || {});
      return fetch(url, opt).then(function (r) { if (!r.ok) return r.text().then(function (x) { throw new Error('Drive ' + r.status + ': ' + x.slice(0, 160)); }); return r; });
    });
  }
  function login(scopesExtra, esProfesor) {
    var sc = 'openid email profile https://www.googleapis.com/auth/drive.appdata https://www.googleapis.com/auth/drive.file' + (scopesExtra ? ' ' + scopesExtra : '');
    return pedirToken(sc, 'select_account', esProfesor ? CONFIG.GOOGLE_CLIENT_ID_PROFESOR : CONFIG.GOOGLE_CLIENT_ID).then(function () {
      return api('https://www.googleapis.com/oauth2/v3/userinfo').then(function (r) { return r.json(); });
    }).then(function (u) {
      var mail = (u.email || '').toLowerCase();
      var ok = esProfesor ? dominioOk(mail, [CONFIG.DOMINIO_PROFESOR]) : dominioOk(mail, CONFIG.DOMINIOS_ALUMNOS.concat([CONFIG.DOMINIO_PROFESOR]));
      if (!ok) throw new Error('Debes entrar con tu cuenta del colegio (@' + (esProfesor ? CONFIG.DOMINIO_PROFESOR : CONFIG.DOMINIOS_ALUMNOS[0]) + ').');
      user = { id: u.sub, email: mail, nombre: u.name || mail.split('@')[0] };
      return user;
    });
  }
  function multipart(meta, body) {
    var b = '-----samurais8';
    return { type: 'multipart/related; boundary=' + b,
      body: '--' + b + '\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n' + JSON.stringify(meta) + '\r\n--' + b + '\r\nContent-Type: application/json\r\n\r\n' + body + '\r\n--' + b + '--' };
  }
  function buscar(nombre, spaces) {
    var q = encodeURIComponent("name='" + nombre + "' and trashed=false");
    return api(BASE + '/files?spaces=' + spaces + '&q=' + q + '&fields=files(id)').then(function (r) { return r.json(); }).then(function (j) { return j.files && j.files[0] ? j.files[0].id : null; });
  }
  function leer(id) { return api(BASE + '/files/' + id + '?alt=media').then(function (r) { return r.json(); }); }
  function escribir(nombre, spaces, obj, idPrevio) {
    var texto = JSON.stringify(obj);
    var p = idPrevio ? Promise.resolve(idPrevio) : buscar(nombre, spaces);
    return p.then(function (id) {
      if (id) return api(UP + '/files/' + id + '?uploadType=media', { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: texto }).then(function () { return id; });
      var meta = { name: nombre }; if (spaces === 'appDataFolder') meta.parents = ['appDataFolder'];
      var m = multipart(meta, texto);
      return api(UP + '/files?uploadType=multipart&fields=id', { method: 'POST', headers: { 'Content-Type': m.type }, body: m.body }).then(function (r) { return r.json(); }).then(function (j) { return j.id; });
    });
  }
  return {
    disponible: disponible,
    disponibleProfesor: disponibleProfesor,
    login: login,
    usuario: function () { return user; },
    cargarProgreso: function () { return buscar('samurais8-progreso.json', 'appDataFolder').then(function (id) { return id ? leer(id) : null; }); },
    guardarProgreso: function (prog) { return escribir('samurais8-progreso.json', 'appDataFolder', prog); },
    /* Crea/actualiza el reporte y lo comparte (solo lectura) con el profesor. */
    enviarReporte: function (reporte, fileIdPrevio, correo, compartidos) {
      return escribir('samurais8-reporte.json', 'drive', reporte, fileIdPrevio).then(function (id) {
        correo = (correo || '').toLowerCase();
        if (!correo || (compartidos || []).indexOf(correo) >= 0) return { id: id, correo: null };
        return api(BASE + '/files/' + id + '/permissions?sendNotificationEmail=false', {
          method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ role: 'reader', type: 'user', emailAddress: correo })
        }).then(function () { return { id: id, correo: correo }; });
      });
    },
    /* Para el panel del profesor: lee todos los reportes compartidos con él. */
    reportesCompartidos: function () {
      var q = encodeURIComponent("name='samurais8-reporte.json' and sharedWithMe=true and trashed=false");
      return api(BASE + '/files?q=' + q + '&pageSize=200&fields=files(id)').then(function (r) { return r.json(); }).then(function (j) {
        return Promise.all((j.files || []).map(function (f) { return leer(f.id).catch(function () { return null; }); }));
      }).then(function (a) { return a.filter(Boolean); });
    },
    loginProfesor: function () { return login('https://www.googleapis.com/auth/drive.readonly', true); }
  };
})();
