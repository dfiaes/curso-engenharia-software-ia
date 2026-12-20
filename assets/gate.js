/* Login simples do curso: barreira visual no navegador (não é segurança real).
   O conteúdo continua público no repositório. Troque a senha com
   python tools/set_gate_password.py USUARIO SENHA */
(function () {
  "use strict";
  var HASH = "43dc059318cc7a57ecd3a10a303c757cd3dccf6728ce369a96b621c4faa45349";
  var KEY = "curso_gate_v1";
  var de = document.documentElement;
  try { if (localStorage.getItem(KEY) === HASH) return; } catch (e) {}
  de.style.visibility = "hidden";

  function hex(buf) {
    return Array.prototype.map.call(new Uint8Array(buf), function (b) {
      return ("0" + b.toString(16)).slice(-2);
    }).join("");
  }
  function sha(text) {
    return crypto.subtle.digest("SHA-256", new TextEncoder().encode(text)).then(hex);
  }
  function build() {
    var box = document.createElement("div");
    box.style.cssText = "position:fixed;inset:0;z-index:2147483647;display:flex;align-items:center;justify-content:center;background:#0f172a;font:16px system-ui,sans-serif;visibility:visible";
    box.innerHTML = '<form style="background:#fff;padding:28px;border-radius:12px;width:min(320px,88vw);display:grid;gap:12px;color:#111827;color-scheme:light">' +
      '<h1 style="margin:0;font-size:20px;color:#111827">Curso de Engenharia de Software e IA</h1>' +
      '<label>Usuário<input name="u" autocomplete="username" required style="color:#111827;background:#fff;width:100%;box-sizing:border-box;padding:8px;margin-top:4px"></label>' +
      '<label>Senha<input name="p" type="password" autocomplete="current-password" required style="color:#111827;background:#fff;width:100%;box-sizing:border-box;padding:8px;margin-top:4px"></label>' +
      '<button style="padding:10px;border:0;border-radius:8px;background:#2563eb;color:#fff;font-size:16px;cursor:pointer">Entrar</button>' +
      '<p role="alert" style="margin:0;color:#b91c1c;min-height:1.2em"></p></form>';
    var form = box.firstChild, msg = form.querySelector("p");
    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      sha(form.u.value + ":" + form.p.value).then(function (h) {
        if (h === HASH) {
          try { localStorage.setItem(KEY, HASH); } catch (e) {}
          box.remove();
          de.style.visibility = "";
        } else {
          msg.textContent = "Usuário ou senha incorretos.";
        }
      }, function () { msg.textContent = "Navegador sem suporte a crypto (use HTTPS)."; });
    });
    document.body.appendChild(box);
    form.u.focus();
  }
  if (document.body) build(); else document.addEventListener("DOMContentLoaded", build);
})();
