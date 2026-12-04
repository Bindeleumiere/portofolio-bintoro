<!DOCTYPE html>
<html lang="id" data-theme="dark">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<!--
  ============================================================
  CARA MENGISI
  Panjang batang keahlian diatur lewat angka --v (contoh: --v:85%).
  Semua data diri ditulis dengan format #NAMA_DATA#
  Contoh: #NAMA_LENGKAP#  menjadi  Budi Santoso
  Tautan kosong ditulis href="#"  (ganti dengan URL Anda)
  Gunakan Ctrl+H di editor untuk mengganti semuanya sekaligus.
  ============================================================
-->
<title>BINTORO-PORTOFOLIO</title>
<meta name="description" content="Portofolio BINTORO, mahasiswa Sistem Informasi dan full-stack developer.">
<meta name="theme-color" content="#0c1226">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Instrument+Sans:wght@400;500;600&family=JetBrains+Mono:wght@400;500&family=Sora:wght@400;500;600;700&display=swap" rel="stylesheet">
<style>
/* ============ 1. TOKEN WARNA ============ */
:root{
  --bg:#08080a;
  --bg-2:#0e0e11;
  --surface:#141418;
  --line:rgba(255,255,255,.13);
  --ink:#f2ede1;
  --muted:#a9a8ae;
  --accent:#8fa4ff;
  --gold:#e8c98c;
  --mint:#7fd8c4;
  --on-accent:#08080a;
  --shadow:0 30px 70px -30px rgba(0,0,0,.8);
  --display:'Sora',system-ui,sans-serif;
  --body:'Instrument Sans',system-ui,sans-serif;
  --mono:'JetBrains Mono',ui-monospace,monospace;
  --wrap:1140px;
}
[data-theme="light"]{
  --bg:#f3f5fc;
  --bg-2:#e9edf9;
  --surface:#ffffff;
  --line:rgba(36,52,112,.15);
  --ink:#121a38;
  --muted:#505b7e;
  --accent:#3d52c9;
  --gold:#8a6420;
  --mint:#17705f;
  --on-accent:#ffffff;
  --shadow:0 30px 60px -34px rgba(30,45,100,.35);
}

/* ============ 2. DASAR ============ */
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
html{scroll-behavior:smooth;scroll-padding-top:90px}
body{
  background:var(--bg);
  color:var(--ink);
  font-family:var(--body);
  font-size:17px;
  line-height:1.7;
  overflow-x:hidden;
  overflow-wrap:anywhere;
  transition:background .35s,color .35s;
}
a{color:inherit;text-decoration:none}
button,input,textarea{font:inherit;color:inherit}
button{cursor:pointer;background:none;border:0}
img{max-width:100%;display:block}
ul{list-style:none}
:focus-visible{outline:2px solid var(--gold);outline-offset:3px}
::selection{background:var(--accent);color:var(--on-accent)}
.wrap{width:min(var(--wrap),100% - 40px);margin-inline:auto}
section{padding:110px 0;position:relative}
section.alt{background:var(--bg-2)}
h1,h2,h3{font-family:var(--display);line-height:1.15;letter-spacing:-.025em}
h2{font-size:clamp(1.9rem,4vw,2.9rem);font-weight:600;max-width:18ch}
h3{font-size:1.2rem;font-weight:600}
.lead{color:var(--muted);max-width:56ch;margin-top:16px}
.head{margin-bottom:56px}
.skip{position:absolute;left:-9999px}
.skip:focus{left:16px;top:16px;z-index:200;background:var(--surface);padding:10px 16px}

/* ============ 3. TOMBOL ============ */
.btn{
  display:inline-flex;align-items:center;justify-content:center;gap:10px;
  padding:13px 24px;border-radius:12px;border:1px solid var(--line);
  font-weight:600;transition:transform .2s,background .2s,border-color .2s;
}
.btn:hover{transform:translateY(-2px);border-color:var(--accent)}
.btn-primary{background:var(--accent);border-color:var(--accent);color:var(--on-accent)}
.icon-btn{
  width:42px;height:42px;border-radius:11px;border:1px solid var(--line);
  display:grid;place-items:center;transition:border-color .2s;
}
.icon-btn:hover{border-color:var(--accent)}
.icon-btn svg{width:19px;height:19px}

/* ============ 4. NAVIGASI ============ */
#progress{
  position:fixed;top:0;left:0;height:2px;width:100%;z-index:120;
  background:linear-gradient(90deg,var(--accent),var(--gold));
  transform-origin:left;transform:scaleX(0);
}
header{
  position:fixed;inset:0 0 auto 0;z-index:100;
  border-bottom:1px solid transparent;transition:.3s;
}
header.scrolled{
  background:color-mix(in srgb,var(--bg) 84%,transparent);
  backdrop-filter:blur(14px);border-color:var(--line);
}
.nav{display:flex;align-items:center;justify-content:space-between;height:76px;gap:16px}
.brand{font-family:var(--display);font-weight:700;display:flex;align-items:center;gap:11px}
.brand-mark{width:30px;height:30px}
.menu{display:flex;gap:4px}
.menu a{padding:8px 13px;border-radius:9px;color:var(--muted);font-size:.95rem;transition:.2s}
.menu a:hover{color:var(--ink)}
.menu a.active{color:var(--ink);background:var(--surface)}
.nav-tools{display:flex;gap:8px;align-items:center}
.kbd-btn{width:auto;padding:0 12px;font-family:var(--mono);font-size:.78rem;color:var(--muted)}
#burger{display:none}

/* ============ 5. HERO ============ */
.hero{min-height:100vh;display:flex;align-items:center;padding:130px 0 80px;overflow:hidden}
#net{position:absolute;inset:0;width:100%;height:100%;opacity:.55;pointer-events:none}
.hero-grid{display:grid;grid-template-columns:1.1fr .9fr;gap:40px;align-items:center;position:relative}
.status{display:inline-flex;align-items:center;gap:10px;color:var(--muted);margin-bottom:24px}
.dot{width:9px;height:9px;border-radius:50%;background:var(--mint);animation:ping 2.4s infinite}
@keyframes ping{
  0%{box-shadow:0 0 0 0 color-mix(in srgb,var(--mint) 60%,transparent)}
  70%,100%{box-shadow:0 0 0 10px transparent}
}
h1{font-size:clamp(2rem,4.7vw,3.7rem);font-weight:700}
.role{font-family:var(--display);font-size:clamp(1.1rem,2.2vw,1.5rem);color:var(--gold);margin-top:18px;min-height:2.4em}
.caret{display:inline-block;width:2px;height:1.1em;background:var(--gold);vertical-align:-3px;margin-left:3px;animation:blink 1s steps(1) infinite}
@keyframes blink{50%{opacity:0}}
.hero p.intro{color:var(--muted);max-width:52ch}
.actions{display:flex;flex-wrap:wrap;gap:12px;margin-top:34px}
.socials{display:flex;gap:10px;margin-top:28px}

/* ============ 6. TUMPUKAN SISTEM 3D (elemen utama) ============ */
.stack-box{perspective:1400px}
.stack{
  position:relative;height:420px;transform-style:preserve-3d;
  --rx:56deg;--rz:-42deg;
}
.layer{
  position:absolute;left:50%;top:50%;width:250px;height:250px;margin:-125px 0 0 -125px;
  border-radius:24px;border:1px solid var(--accent);
  background:color-mix(in srgb,var(--surface) 78%,transparent);
  box-shadow:var(--shadow);
  transform:rotateX(var(--rx)) rotateZ(var(--rz)) translateZ(var(--z));
  transition:transform .6s cubic-bezier(.2,.8,.2,1),border-color .3s,opacity .3s;
  padding:18px;
}
.layer[data-layer="0"]{--z:100px}
.layer[data-layer="1"]{--z:0px}
.layer[data-layer="2"]{--z:-100px}
.stack.has-active .layer{opacity:.38}
.stack.has-active .layer.on{opacity:1;border-color:var(--gold);--lift:28px;transform:rotateX(var(--rx)) rotateZ(var(--rz)) translateZ(calc(var(--z) + var(--lift)))}
.layer svg{width:100%;height:100%;stroke:var(--accent);fill:none;stroke-width:1.5}
.layer.on svg{stroke:var(--gold)}
.packet{stroke-dasharray:6 12;animation:flow 2.5s linear infinite}
@keyframes flow{to{stroke-dashoffset:-72}}
.layer-tabs{display:flex;justify-content:center;gap:8px;flex-wrap:wrap}
.layer-tabs button{padding:8px 15px;border:1px solid var(--line);border-radius:99px;font-size:.9rem;color:var(--muted)}
.layer-tabs button[aria-pressed="true"]{border-color:var(--gold);color:var(--gold)}
.layer-info{text-align:center;color:var(--muted);font-size:.95rem;margin-top:14px;min-height:3.4em}

/* ============ 7. TENTANG ============ */
.about{display:grid;grid-template-columns:.8fr 1.2fr;gap:64px;align-items:start}
.photo{
  position:relative;
  border:0;border-radius:0;background:none;
  overflow:visible;display:block;aspect-ratio:auto;
}
/* Pendar halus di belakang badan, warnanya ikut tema */
.photo::before{
  content:"";position:absolute;left:50%;bottom:6%;
  width:90%;aspect-ratio:1;translate:-50% 0;border-radius:50%;
  background:radial-gradient(circle,color-mix(in srgb,var(--accent) 28%,transparent),transparent 68%);
  z-index:0;
}
.photo img{
  position:relative;z-index:1;
  width:100%;height:auto;max-height:600px;object-fit:contain;
  filter:drop-shadow(0 18px 28px rgba(0,0,0,.4));
  .photo img{
  -webkit-mask-image:linear-gradient(#000 80%,transparent);
  mask-image:linear-gradient(#000 80%,transparent);
}
}
[data-theme="light"] .photo img{
  filter:drop-shadow(0 18px 28px rgba(30,45,100,.25));
}
.about-text p{color:var(--muted);margin-bottom:18px}
.facts{display:grid;grid-template-columns:repeat(2,1fr);margin:30px 0;border-top:1px solid var(--line)}
.facts div{padding:16px 0;border-bottom:1px solid var(--line)}
.facts dt{font-size:.88rem;color:var(--muted)}
.facts dd{font-weight:600}
.code{background:#050507;color:#dbe2ff;border-radius:16px;border:1px solid var(--line);overflow:hidden}
.code-bar{display:flex;justify-content:space-between;align-items:center;padding:10px 18px;border-bottom:1px solid rgba(255,255,255,.1);font-size:.85rem;color:#9aa5c9}
.code pre{padding:18px;font:400 .85rem/1.9 var(--mono);overflow-x:auto;overflow-wrap:normal}
.k{color:#8fa4ff}.s{color:#e8c98c}.p{color:#7fd8c4}

/* ============ 8. KEAHLIAN ============ */
.skills{display:grid;grid-template-columns:260px 1fr;gap:32px}
.tabs{display:flex;flex-direction:column;gap:6px}
.tab{text-align:left;padding:15px 18px;border-radius:12px;border:1px solid transparent;color:var(--muted)}
.tab[aria-selected="true"]{background:var(--surface);border-color:var(--line);color:var(--ink);font-weight:600}
.panel{background:var(--surface);border:1px solid var(--line);border-radius:20px;padding:34px;box-shadow:var(--shadow)}
.panel>p{color:var(--muted);margin:8px 0 26px}
.skill{margin-bottom:20px}
.skill-top{display:flex;justify-content:space-between;gap:12px;margin-bottom:7px}
.skill-top span:last-child{color:var(--muted);font-size:.9rem}
.bar{height:6px;background:var(--line);border-radius:9px;overflow:hidden}
.bar i{display:block;height:100%;width:var(--v);background:linear-gradient(90deg,var(--accent),var(--mint));transform-origin:left;animation:grow .9s cubic-bezier(.2,.8,.2,1)}
@keyframes grow{from{transform:scaleX(0)}}
.chips{display:flex;flex-wrap:wrap;gap:8px;margin-top:24px}
.chips li{padding:5px 12px;border:1px solid var(--line);border-radius:8px;font-size:.88rem;color:var(--muted)}
/* ============ 9. PROYEK (karusel) ============ */
.showcase{
  background:radial-gradient(ellipse 80% 55% at 50% 55%,#1b1b22,#08080a 75%);
  color:#f2ede1;overflow:hidden;
}
.giant{
  font-family:'Bebas Neue','Oswald','Arial Narrow',sans-serif;font-weight:400;
  font-size:clamp(4rem,19vw,17rem);line-height:.9;letter-spacing:.01em;
  text-align:center;max-width:none;overflow-wrap:normal;
  color:transparent;-webkit-text-stroke:1.5px #f2ede1;
}
.carousel{position:relative;margin-top:44px;touch-action:pan-y}
.track{position:relative;height:calc(min(760px,70vw) * .625 + 20px);perspective:1600px}
.slide{
  position:absolute;top:0;left:50%;width:min(760px,70vw);aspect-ratio:16/10;
  padding:10px;border-radius:26px;background:#141418;border:2px solid #34343c;
  box-shadow:0 40px 80px -30px #000;cursor:pointer;user-select:none;
  transform:translateX(-50%);opacity:0;visibility:hidden;z-index:0;
  transition:transform .7s cubic-bezier(.2,.8,.2,1),opacity .5s,filter .5s,visibility .5s;
}
.slide[data-pos="center"]{opacity:1;visibility:visible;z-index:3}
.slide[data-pos="left"],.slide[data-pos="right"]{opacity:1;visibility:visible;z-index:2;filter:brightness(.45) saturate(.6)}
.slide[data-pos="left"]{transform:translateX(-102%) rotateY(14deg) scale(.84)}
.slide[data-pos="right"]{transform:translateX(2%) rotateY(-14deg) scale(.84)}
.screen{position:relative;width:100%;height:100%;border-radius:15px;overflow:hidden;background:#0b0b0e}
.screen>img,.screen>svg{width:100%;height:100%;object-fit:cover;object-position:top;display:block;pointer-events:none}
.screen::after{content:"";position:absolute;inset:0;background:linear-gradient(transparent 55%,rgba(0,0,0,.85))}
.slide h3{
  position:absolute;left:34px;bottom:24px;right:34px;z-index:1;
  font-family:'Bebas Neue','Oswald','Arial Narrow',sans-serif;font-weight:400;
  font-size:clamp(1.3rem,3vw,2.2rem);letter-spacing:.02em;color:#fff;
}
.arrow{
  position:absolute;top:50%;translate:0 -50%;z-index:5;width:62px;height:62px;border-radius:50%;
  background:rgba(24,24,29,.9);border:1px solid #3a3a43;color:#f2ede1;
  display:grid;place-items:center;font-size:1.6rem;line-height:1;transition:background .2s,color .2s;
}
.arrow:hover{background:#f2ede1;color:#111}
.arrow.prev{left:clamp(8px,6vw,110px)}
.arrow.next{right:clamp(8px,6vw,110px)}
.slide-info{text-align:center;margin-top:34px;min-height:230px}
.slide-info.swap>*{animation:si-in .6s cubic-bezier(.2,.8,.2,1) both}
.slide-info.swap>*:nth-child(2){animation-delay:.06s}
.slide-info.swap>*:nth-child(3){animation-delay:.12s}
.slide-info.swap>*:nth-child(4){animation-delay:.2s}
@keyframes si-in{from{opacity:0;transform:translateY(14px)}}
.si-count{font:500 .85rem var(--mono);letter-spacing:.25em;color:#8e8d95}
.si-title{
  margin-top:6px;font-family:'Bebas Neue','Oswald','Arial Narrow',sans-serif;font-weight:400;
  font-size:clamp(1.9rem,4.2vw,3rem);letter-spacing:.03em;color:#f2ede1;
}
.slide-info #s-desc{color:#b4b2ac;max-width:58ch;margin:10px auto 0}
.slide-info .chips{justify-content:center;gap:12px;margin-top:28px}
.slide-info .chips li.tk{
  display:flex;align-items:center;gap:12px;padding:10px 20px 10px 12px;
  border:1px solid #2c2c33;border-radius:16px;text-align:left;color:#f2ede1;
  background:linear-gradient(160deg,#19191e,#0f0f12);
  transition:transform .25s,border-color .25s;
}
.slide-info .chips li.tk:hover{transform:translateY(-3px);border-color:#8fa4ff}
.tk-ico{width:38px;height:38px;display:grid;place-items:center;border-radius:11px;background:#e9e7e0;color:#111;font-weight:700}
.tk-ico img{width:24px;height:24px}
.tk-txt{display:flex;flex-direction:column;line-height:1.25}
.tk-txt strong{font-size:.98rem;font-weight:600;color:#f2ede1}
.tk-txt small{font:500 .68rem var(--mono);letter-spacing:.14em;text-transform:uppercase;color:#8e8d95}
.tk[data-kind="Frontend"] small{color:#8fa4ff}
.tk[data-kind="Backend"] small{color:#e8c98c}
.tk[data-kind="Database"] small{color:#7fd8c4}
.link-btn{margin-top:18px;color:#f2ede1;font-weight:600;border-bottom:1px solid currentColor}
.dots{display:flex;justify-content:center;gap:8px;margin-top:20px}
.dots button{width:9px;height:9px;border-radius:99px;background:#44444d;transition:width .3s,background .3s}
.dots button[aria-current="true"]{width:30px;background:#f2ede1}
.hidden{display:none!important}

dialog{
  margin:auto;width:min(680px,100% - 32px);max-height:86vh;
  background:var(--surface);color:var(--ink);border:1px solid var(--line);border-radius:20px;padding:0;box-shadow:var(--shadow);
}
dialog::backdrop{background:rgba(0,0,0,.78);backdrop-filter:blur(5px)}
.modal{padding:34px}
.modal-head{display:flex;justify-content:space-between;gap:20px;align-items:start;margin-bottom:22px}
.modal h4{margin-top:20px;font-family:var(--display)}
.modal p{color:var(--muted)}

/* ============ 10. PERJALANAN ============ */
.timeline{position:relative;max-width:800px}
.timeline::before{content:"";position:absolute;left:7px;top:8px;bottom:8px;width:1px;background:var(--line)}
.timeline li{position:relative;padding:0 0 46px 44px}
.timeline li::before{content:"";position:absolute;left:0;top:7px;width:15px;height:15px;border-radius:50%;background:var(--bg);border:2px solid var(--accent);transition:.3s}
.timeline li.seen::before{background:var(--gold);border-color:var(--gold)}
.when{color:var(--gold);font-size:.92rem}
.where{color:var(--muted)}
.timeline p:last-child{color:var(--muted);margin-top:8px}

/* ============ 11. CARA KERJA (urutan nyata) ============ */
.process{display:grid;grid-template-columns:repeat(4,1fr);counter-reset:step;border-top:1px solid var(--line)}
.process li{counter-increment:step;padding:28px 24px 0 0;position:relative}
.process li::before{content:counter(step);display:grid;place-items:center;width:38px;height:38px;border-radius:50%;background:var(--bg);border:1px solid var(--accent);position:absolute;top:-19px;font-family:var(--display);font-size:.9rem}
.process h3{margin:12px 0 8px}
.process p{color:var(--muted);font-size:.95rem}


/* ============ 13. KONTAK ============ */
.contact{max-width:640px}
.contact-list{margin-top:32px}
.contact-list li{padding:15px 0;border-bottom:1px solid var(--line);display:flex;justify-content:space-between;gap:16px}
.contact-list span{color:var(--muted)}
form{background:var(--surface);padding:32px;border:1px solid var(--line);border-radius:20px;box-shadow:var(--shadow)}
label{display:block;font-weight:600;font-size:.93rem;margin-bottom:6px}
input,textarea{width:100%;background:var(--bg);border:1px solid var(--line);border-radius:11px;padding:13px 15px;margin-bottom:18px}
input:focus,textarea:focus{border-color:var(--accent);outline:none}
textarea{min-height:130px;resize:vertical}
form .btn{width:100%}
.form-note{font-size:.85rem;color:var(--muted);margin-top:12px;text-align:center}

/* ============ 14. FOOTER, PALET, NOTIFIKASI ============ */
/* Footer */
.ft{background:#08080a;color:#a9a8ae;border-top:1px solid #1c1c21;padding:80px 0 0;overflow:hidden;font-size:.95rem}
.ft-top{display:grid;grid-template-columns:1.5fr 1fr 1fr;gap:48px}
.ft-brand p{max-width:34ch;margin-top:16px}
.ft-brand .brand{color:#f2ede1}
.ft-brand .ft-status{display:inline-flex;align-items:center;gap:10px;max-width:none;margin-top:22px;padding:6px 16px;border:1px solid #2c2c33;border-radius:99px;font-size:.88rem;color:#cfcdc6}
.ft-col h4{font:500 .78rem var(--mono);letter-spacing:.2em;text-transform:uppercase;color:#6f6e76;margin-bottom:18px}
.ft-col a{display:block;width:fit-content;padding:5px 0;color:#d8d5cc;position:relative;transition:color .2s}
.ft-col a::after{content:"";position:absolute;left:0;bottom:2px;width:100%;height:1px;background:currentColor;transform:scaleX(0);transform-origin:left;transition:transform .3s}
.ft-col a:hover{color:#fff}
.ft-col a:hover::after{transform:scaleX(1)}
.ft-bar{display:flex;justify-content:space-between;flex-wrap:wrap;gap:12px;margin-top:64px;padding-top:24px;border-top:1px solid #1c1c21;font:400 .82rem var(--mono);letter-spacing:.06em}
.ft-bar a{color:#d8d5cc;transition:color .2s}
.ft-bar a:hover{color:#fff}
.ft-word{
  margin-top:40px;margin-bottom:-.14em;text-align:center;user-select:none;
  font-family:'Bebas Neue','Oswald','Arial Narrow',sans-serif;
  font-size:clamp(4.5rem,23vw,21rem);line-height:.9;letter-spacing:.01em;
  color:transparent;-webkit-text-stroke:1.5px rgba(242,237,225,.4);
  background:radial-gradient(circle 300px at var(--x,50%) var(--y,35%),rgba(242,237,225,.95),rgba(242,237,225,.07) 72%);
  -webkit-background-clip:text;background-clip:text;
  -webkit-mask-image:linear-gradient(#000 60%,transparent);mask-image:linear-gradient(#000 60%,transparent);
}
@media (max-width:720px){
  .ft{padding-top:64px}
  .ft-top{grid-template-columns:minmax(0,1fr);gap:36px}
}
#palette{width:min(520px,100% - 32px)}
#cmd-input{margin:0;border:0;border-bottom:1px solid var(--line);border-radius:0;background:transparent;padding:18px 22px}
#cmd-list{padding:8px;max-height:320px;overflow:auto}
#cmd-list button{width:100%;text-align:left;padding:11px 14px;border-radius:9px}
#cmd-list button.sel,#cmd-list button:hover{background:var(--bg)}
.empty{padding:14px;color:var(--muted)}
#toast{
  position:fixed;bottom:24px;left:50%;translate:-50% 20px;opacity:0;pointer-events:none;z-index:150;
  background:var(--ink);color:var(--bg);padding:12px 20px;border-radius:12px;font-size:.93rem;transition:.3s;width:max-content;max-width:calc(100% - 32px);
}
#toast.show{opacity:1;translate:-50% 0}

/* Animasi muncul: hanya aktif bila JavaScript berjalan */
.js .reveal{opacity:0;transform:translateY(18px);transition:opacity .7s,transform .7s}
.js .reveal.in{opacity:1;transform:none}

/* ============ 15. RESPONSIF ============ */
@media (max-width:960px){
  .menu{
    position:absolute;top:76px;left:0;right:0;flex-direction:column;
    background:var(--bg);border-bottom:1px solid var(--line);padding:14px 20px;display:none;
  }
  .menu.open{display:flex}
  #burger{display:grid}
  .kbd-btn{display:none}
  .hero-grid,.about,.skills,.contact{grid-template-columns:minmax(0,1fr)}
  .photo{max-width:290px;margin-inline:auto}
  .photo img{max-height:400px;margin-inline:auto}
  .tabs{flex-direction:row;flex-wrap:wrap}
  .process{grid-template-columns:1fr 1fr;row-gap:48px}
  .process li{border-top:1px solid var(--line)}
  .process{border-top:0}
}
@media (max-width:560px){
  section{padding:80px 0}
  .stack{height:340px;scale:.76}
  .facts,.process{grid-template-columns:1fr}
  .slide{width:82vw;padding:6px;border-radius:18px}
  .track{height:calc(82vw * .625 + 12px)}
  .slide h3{left:20px;bottom:14px}
  .arrow{width:42px;height:42px;font-size:1.2rem}
  .slide-info{min-height:260px}
  .panel,form,.modal{padding:22px}
  .certs a{grid-template-columns:1fr;gap:4px}
  .certs span:last-child{text-align:left}
  .contact-list li{flex-direction:column;gap:0}
}
@media (prefers-reduced-motion:reduce){
  *,*::before,*::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}
}
</style>
</head>
<body>
<a class="skip" href="#main">Lewati ke konten</a>
<div id="progress"></div>

<!-- ================= NAVIGASI ================= -->
<header id="header">
  <nav class="wrap nav" aria-label="Navigasi utama">
    <a class="brand" href="#beranda">
      <svg class="brand-mark" viewBox="0 0 32 32" fill="none" stroke="var(--accent)" stroke-width="2" aria-hidden="true">
        <path d="M16 3 29 10 16 17 3 10Z"/><path d="m3 16 13 7 13-7"/><path d="m3 22 13 7 13-7" stroke="var(--gold)"/>
      </svg>
      BINTORO
    </a>
    <ul class="menu" id="menu">
      <li><a href="#tentang">Tentang</a></li>
      <li><a href="#keahlian">Keahlian</a></li>
      <li><a href="#proyek">Proyek</a></li>
      <li><a href="#perjalanan">Perjalanan</a></li>
      <li><a href="#kontak">Kontak</a></li>
    </ul>
    <div class="nav-tools">
      <button class="icon-btn kbd-btn" id="open-palette" aria-label="Buka menu cepat"></button>
      <button class="icon-btn" id="theme" aria-label="Ganti tema terang atau gelap">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="8"/><path d="M12 4a8 8 0 0 1 0 16Z" fill="currentColor"/></svg>
      </button>
      <button class="icon-btn" id="burger" aria-label="Buka menu" aria-expanded="false" aria-controls="menu">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 7h16M4 12h16M4 17h16"/></svg>
      </button>
    </div>
  </nav>
</header>

<main id="main">
<!-- ================= BERANDA ================= -->
<section class="hero" id="beranda">
  <canvas id="net" aria-hidden="true"></canvas>
  <div class="wrap hero-grid">
    <div>
      <p class="status"><span class="dot"></span> INFORMATION SYSTEMS & FULL-STACK DEVELOPER.</p>
      <h1>BINTORO</h1>
      <p class="role" aria-live="off"><span id="typed">Full-Stack Developer</span><span class="caret"></span></p>
      <p class="intro">Halo! Saya Bintoro, mahasiswa semester 5 Program Studi Sistem Informasi di Universitas Teknologi Digital Indonesia (UTDI). Saya memiliki ketertarikan di bidang teknologi informasi, khususnya web development, pemrograman, dan database. Saya senang mempelajari teknologi baru, mengembangkan keterampilan, serta menciptakan solusi melalui teknologi.</p>
      <div class="actions">
        <a class="btn btn-primary" href="#proyek">Lihat proyek</a>
        <a class="btn" href="cv.pdf" download="CV-Bintoro.pdf">Unduh CV</a>
      </div>
    </div>

    <div class="stack-box">
      <div class="stack" id="stack" aria-hidden="true">
        <!-- Lapisan data -->
        <div class="layer" data-layer="2">
          <svg viewBox="0 0 200 200"><ellipse cx="100" cy="55" rx="55" ry="18"/><path d="M45 55v90c0 10 25 18 55 18s55-8 55-18V55M45 85c0 10 25 18 55 18s55-8 55-18M45 115c0 10 25 18 55 18s55-8 55-18"/></svg>
        </div>
        <!-- Lapisan logika -->
        <div class="layer" data-layer="1">
          <svg viewBox="0 0 200 200"><circle cx="100" cy="100" r="24"/><circle cx="40" cy="45" r="14"/><circle cx="160" cy="45" r="14"/><circle cx="40" cy="155" r="14"/><circle cx="160" cy="155" r="14"/><path class="packet" d="m50 55 32 30m68-30-32 30M50 145l32-30m68 30-32-30"/></svg>
        </div>
        <!-- Lapisan antarmuka -->
        <div class="layer" data-layer="0">
          <svg viewBox="0 0 200 200"><rect x="15" y="25" width="170" height="150" rx="12"/><path d="M15 55h170M30 40h.1M42 40h.1M54 40h.1"/><rect x="30" y="70" width="55" height="90" rx="6"/><path d="M100 78h70M100 96h52"/><rect x="100" y="118" width="70" height="42" rx="6"/></svg>
        </div>
      </div>
      <div class="layer-tabs">
        <button data-pick="0" aria-pressed="false">Antarmuka</button>
        <button data-pick="1" aria-pressed="false">Logika</button>
        <button data-pick="2" aria-pressed="false">Data</button>
      </div>
      <p class="layer-info" id="layer-info" aria-live="polite">Pilih lapisan untuk melihat bagian sistem yang saya bangun.</p>
    </div>
  </div>
</section>

<!-- ================= TENTANG ================= -->
<section class="alt" id="tentang">
  <div class="wrap about">
    <div class="photo reveal">
      <!-- Ganti teks di bawah dengan: <img src="foto.jpg" alt="Foto #NAMA_LENGKAP#"> -->
      <span><img src="foto.png" alt="Foto BINTORO"></span>
    </div>
    <div class="about-text reveal">
      <div class="head">
        <h2>Membangun Solusi Digital Melalui Teknologi dan Kreativitas</h2>
      </div>
      <p>Saya Bintoro, mahasiswa semester 5 Program Studi Sistem Informasi di Universitas Teknologi Digital Indonesia (UTDI). Saya memiliki ketertarikan dalam bidang teknologi informasi, khususnya pengembangan aplikasi, pemrograman, dan pengelolaan database.</p>
      <p>Saya terus mengembangkan kemampuan melalui pembelajaran dan proyek praktikum menggunakan berbagai teknologi seperti PHP, Java, JavaScript, Laravel, MySQL, dan Bootstrap. Saya memiliki semangat belajar yang tinggi, mampu beradaptasi, serta tertarik untuk mendapatkan pengalaman dan mengembangkan kemampuan di dunia profesional.</p>
      <dl class="facts">
        <div><dt>Program studi</dt><dd>Sistem Informasi</dd></div>
        <div><dt>Kampus</dt><dd>Universitas Teknologi Digital Indonesia</dd></div>
        <div><dt>Domisili</dt><dd>Klaten, Jawa Tengah</dd></div>
        <div><dt>Fokus</dt><dd>Web Development & Software Engineering</dd></div>
      </dl>
      <div class="code">
        <div class="code-bar"><span>profil.js</span><button id="copy-code">Salin</button></div>
<pre id="code-text"><span class="k">const</span> developer = {
  <span class="p">nama</span>: <span class="s">BINTORO</span>,
  <span class="p">peran</span>: <span class="s">Junior Full-Stack Developer</span>,
  <span class="p">minat</span>: [<span class="s"></span>, <span class="s">["Web Development", "Software Engineering"],</span>],
  <span class="p">sedangDipelajari</span>: <span class="s">"Pengembangan Aplikasi Web menggunakan Laravel, JavaScript, dan MySQL"</span>
};</pre>
      </div>
    </div>
  </div>
</section>

<!-- ================= KEAHLIAN ================= -->
<section id="keahlian" class="mq">
  <style>
    .mq{background:#08080a;color:#f2ede1;overflow:hidden}
    .mq h2.mq-title{font:500 1rem var(--mono);letter-spacing:.2em;color:#9d9ca3;max-width:none;text-align:center;margin-bottom:44px}
    .mq-rows{display:flex;flex-direction:column;gap:20px;
      -webkit-mask-image:linear-gradient(90deg,transparent,#000 12%,#000 88%,transparent);
      mask-image:linear-gradient(90deg,transparent,#000 12%,#000 88%,transparent)}
    .mq-row{overflow:hidden;padding:2px 0}
    .mq-track{display:flex;width:max-content;animation:mq-move var(--time,40s) linear infinite}
    .mq-row.right .mq-track{animation-direction:reverse}
    .mq-row:hover .mq-track{animation-play-state:paused}
    @keyframes mq-move{from{transform:translateX(0)}to{transform:translateX(-50%)}}
    .mq-group{display:flex;gap:20px;padding-right:20px;list-style:none}
    .mq-pill{
      display:flex;align-items:center;gap:14px;white-space:nowrap;padding:16px 32px;border-radius:99px;
      border:1px solid #2c2c33;background:#141418;font-size:1.15rem;transition:border-color .25s;
    }
    .mq-pill:hover{border-color:#f2ede1}
    .mq-icon{width:32px;height:32px;display:grid;place-items:center;border-radius:9px;background:#e9e7e0;color:#111;font-weight:700;font-size:.9rem}
    .mq-icon img{width:24px;height:24px}
    @media (max-width:560px){.mq-pill{padding:11px 20px;font-size:.98rem}.mq-rows,.mq-group{gap:14px}.mq-group{padding-right:14px}}
    @media (prefers-reduced-motion:reduce){
      .mq-track{width:auto}
      .mq-group{flex-wrap:wrap;justify-content:center;width:100%;padding:0 20px}
      .mq-group[aria-hidden="true"],.mq-copy{display:none}
      .mq-rows{-webkit-mask-image:none;mask-image:none}
    }
  </style>

  <h2 class="mq-title">TECH STACK</h2>
  <div class="mq-rows" id="mq-rows">
    <div class="mq-row"></div>
    <div class="mq-row right"></div>
    <div class="mq-row"></div>
  </div>

  <script>
  (function () {
    // Daftar teknologi. Format: ["Nama", "folder-ikon-devicon"]
    const items = [
      ["React", "react"],
      ["Vite", "vitejs"],
      ["TypeScript", "typescript"],
      ["JavaScript", "javascript"],
      ["HTML", "html5"],
      ["CSS", "css3"],
      ["Tailwind CSS", "tailwindcss"],
      ["Bootstrap", "bootstrap"],
      ["PHP", "php"],
      ["Laravel", "laravel"],
      ["Python", "python"],
      ["Node.js", "nodejs"],
      ["MySQL", "mysql"],
      ["MongoDB", "mongodb"],
      ["Google Colab", "googlecolab"],
      ["Tableau", "tableau"],
      ["Figma", "figma"],
      ["Git", "git"],
      ["Pandas", "pandas"],
      ["NumPy", "numpy"],
      ["Scikit-learn", "scikitlearn"],
      ["Jupyter Notebook", "jupyter"]
    ];

    const rows = [...document.querySelectorAll("#mq-rows .mq-row")];
    const size = Math.ceil(items.length / rows.length);

    function pill([name, slug], copy) {
      const li = document.createElement("li");
      li.className = copy ? "mq-pill mq-copy" : "mq-pill";
      if (copy) li.setAttribute("aria-hidden", "true");
      const box = document.createElement("span");
      box.className = "mq-icon";
      const img = new Image();
      img.alt = "";
      img.onerror = () => { box.textContent = name[0]; };
      img.src = `https://cdn.jsdelivr.net/gh/devicons/devicon@2.16.0/icons/${slug}/${slug}-original.svg`;
      box.appendChild(img);
      li.append(box, name);
      return li;
    }
    rows.forEach((row, i) => {
      const part = items.slice(i * size, (i + 1) * size);
      if (!part.length) return;
      const track = document.createElement("div");
      track.className = "mq-track";
      const repeat = Math.max(2, Math.ceil(16 / part.length));
      // Dua kelompok identik supaya putaran tidak terputus
      for (let g = 0; g < 2; g++) {
        const group = document.createElement("ul");
        group.className = "mq-group";
        if (g) group.setAttribute("aria-hidden", "true");
        for (let r = 0; r < repeat; r++) part.forEach(item => group.appendChild(pill(item, r > 0)));
        track.appendChild(group);
      }
      track.style.setProperty("--time", `${part.length * repeat * 4}s`);
      row.appendChild(track);
    });
  })();
  </script>
</section>






<!-- ================= PROYEK ================= -->
<section class="showcase" id="proyek">
  <h2 class="giant">PROJECT</h2>
  <!-- Menambah proyek: salin satu <article class="slide">, lalu tambah datanya di CONFIG.projects -->
  <div class="carousel" id="carousel" tabindex="0" aria-roledescription="carousel" aria-label="Daftar proyek">
    <div class="track">
        <article class="slide" aria-roledescription="slide">
          <div class="screen">
            <!-- Ganti <svg> ini dengan: <img src="proyek1.jpg" alt="Tampilan #NAMA_PROYEK_1#"> -->
           <img src="proyek1.jpg" alt="Tampilan Sistem Inventaris">
          </div>
          <h3>Website Ulang Tahun</h3>
        </article>
        <article class="slide" aria-roledescription="slide">
          <div class="screen">
            <!-- Ganti <svg> ini dengan: <img src="proyek2.jpg" alt="Tampilan #NAMA_PROYEK_2#"> -->
            <img src="proyek2.jpg" alt="Tampilan dashboard admin">
            <g fill="var(--surface)" stroke="var(--line)"><rect x="50" y="35" width="300" height="220" rx="12"/><rect x="72" y="85" width="78" height="90" rx="8"/><rect x="162" y="85" width="78" height="90" rx="8"/><rect x="252" y="85" width="78" height="90" rx="8"/></g>
            <path d="M72 60h100" stroke="var(--accent)" stroke-width="8" stroke-linecap="round"/><path d="M84 154h54M174 154h54M264 154h54" stroke="var(--mint)" stroke-width="7" stroke-linecap="round"/>
          </svg>
          </div>
          <h3>DASHBOARD ADMIN</h3>
        </article>
        <article class="slide" aria-roledescription="slide">
          <div class="screen">
            <!-- Ganti <svg> ini dengan: <img src="proyek3.jpg" alt="Tampilan #NAMA_PROYEK_3#"> -->
            <img src="proyek3.jpg" alt="Tampilan Toko sepatu online">
            <g fill="var(--surface)" stroke="var(--line)"><rect x="100" y="30" width="92" height="220" rx="18"/><rect x="212" y="55" width="92" height="220" rx="18"/></g>
            <circle cx="146" cy="90" r="25" fill="none" stroke="var(--gold)" stroke-width="8"/><path d="M118 140h56M118 160h40M230 90h56M230 110h40" stroke="var(--muted)" stroke-width="7" stroke-linecap="round"/><rect x="230" y="135" width="56" height="50" rx="9" fill="var(--accent)"/>
          </svg>
          </div>
          <h3>TOKO SHOESSHOEGAZE</h3>
        </article>
    </div>
    <button class="arrow prev" id="prev" aria-label="Proyek sebelumnya">‹</button>
    <button class="arrow next" id="next" aria-label="Proyek berikutnya">›</button>
  </div>
    <div class="wrap slide-info" aria-live="polite">
    <p class="si-count" id="s-count"></p>
    <h3 class="si-title" id="s-title"></h3>
    <p id="s-desc"></p>
    <ul class="chips" id="s-tech"></ul>
  </div>
  <div class="dots" id="dots"></div>
</section>

<!-- ================= PERJALANAN ================= -->
<section id="perjalanan" class="jr">
  <style>
    .jr{background:#08080a;color:#f2ede1;overflow:hidden}
    .jr h2.jr-giant{
      max-width:none;text-align:center;overflow-wrap:normal;font-weight:400;line-height:.95;
      font-family:'Bebas Neue','Oswald','Arial Narrow',sans-serif;font-size:clamp(3.4rem,15vw,13rem);
      color:transparent;-webkit-text-stroke:1.5px #f2ede1;
    }
    .jr-sub{text-align:center;color:#a9a8ae;margin:12px 0 80px;padding:0 20px}
    .jr-list{position:relative;list-style:none;width:min(1080px,100% - 40px);margin:0 auto}
    .jr-line{position:absolute;top:0;bottom:0;left:50%;width:2px;margin-left:-1px;background:#27272e}
    .jr-line i{
      position:absolute;inset:0;transform-origin:top;transform:scaleY(var(--p,1));
      background:linear-gradient(#8fa4ff,#e8c98c);box-shadow:0 0 18px rgba(143,164,255,.7);
    }
    .jr-item{position:relative;display:grid;grid-template-columns:1fr 1fr;column-gap:96px;align-items:center;margin-bottom:70px}
    .jr-item:last-child{margin-bottom:0}
    .jr-node{
      position:absolute;left:50%;top:50%;width:20px;height:20px;margin:-10px 0 0 -10px;border-radius:50%;
      background:#08080a;border:2px solid #4a4a54;transition:.4s;z-index:1;
    }
    .jr-item.lit .jr-node{background:#e8c98c;border-color:#e8c98c;box-shadow:0 0 0 7px rgba(232,201,140,.15),0 0 24px #e8c98c}
    .jr-year{
      grid-row:1;grid-column:2;font-family:'Bebas Neue','Oswald','Arial Narrow',sans-serif;
      font-size:clamp(2.6rem,7vw,5.6rem);line-height:1;color:transparent;-webkit-text-stroke:1px #6d6c75;
      transition:color .5s,-webkit-text-stroke-color .5s;
    }
    .jr-item.lit .jr-year{color:#f2ede1;-webkit-text-stroke-color:#f2ede1}
    .jr-card{
      grid-row:1;grid-column:1;position:relative;overflow:hidden;padding:30px;border-radius:26px;
      border:1px solid #2c2c33;border-top-color:#55555e;background:linear-gradient(160deg,#19191e,#0f0f12);
      box-shadow:0 30px 60px -35px #000;transition:opacity .7s,transform .7s,border-color .3s;
    }
    .jr-card::before{
      content:"";position:absolute;inset:0;opacity:0;transition:opacity .3s;pointer-events:none;
      background:radial-gradient(320px circle at var(--x,50%) var(--y,50%),rgba(143,164,255,.16),transparent 65%);
    }
    .jr-card:hover{border-color:#8fa4ff}
    .jr-card:hover::before{opacity:1}
    .jr-item:nth-of-type(even) .jr-card{grid-column:2}
    .jr-item:nth-of-type(even) .jr-year{grid-column:1;text-align:right}
    .jr-card h3{font-size:1.35rem;margin-bottom:4px}
    .jr-place{color:#e8c98c;font-weight:600;margin-bottom:12px}
    .jr-card p.jr-text{color:#a9a8ae}
    .jr-tags{display:flex;flex-wrap:wrap;gap:8px;margin-top:18px;list-style:none}
    .jr-tags li{padding:5px 13px;border:1px solid #34343c;border-radius:99px;font-size:.85rem;color:#cfcdc6}
    .jr-badge{display:inline-block;margin-bottom:14px;padding:3px 13px;border-radius:99px;font-size:.82rem;background:rgba(127,216,196,.13);color:#7fd8c4}
    .jr-sem{display:grid;grid-template-columns:repeat(8,1fr);gap:5px;margin-top:22px}
    .jr-sem span{height:6px;border-radius:9px;background:#2c2c33}
    .jr-sem span.on{background:linear-gradient(90deg,#8fa4ff,#7fd8c4)}
    .jr-sem-label{font-size:.82rem;color:#8e8d95;margin-top:8px}
    .jr.anim .jr-item:not(.seen) .jr-card{opacity:0;transform:translateY(40px)}
    @media (max-width:800px){
      .jr-line{left:9px}
      .jr-item{grid-template-columns:1fr;padding-left:40px;row-gap:12px}
      .jr-node{left:9px;top:28px}
      .jr-item .jr-year,.jr-item:nth-of-type(even) .jr-year{grid-row:1;grid-column:1;text-align:left}
      .jr-item .jr-card,.jr-item:nth-of-type(even) .jr-card{grid-row:2;grid-column:1;padding:22px}
    }
  </style>

  <h2 class="jr-giant">JOURNEY</h2>
  <p class="jr-sub">Pendidikan dan pengalaman saya</p>

  <div class="jr-list" id="jr-list">
    <div class="jr-line" aria-hidden="true"><i></i></div>

    <article class="jr-item">
      <span class="jr-node" aria-hidden="true"></span>
      <div class="jr-card">
        <h3>Siswa</h3>
        <p class="jr-place">SMA N 1 Wedi</p>
        <p class="jr-text">Menempuh pendidikan menengah atas.</p>
      </div>
      <div class="jr-year">2019 - 2022</div>
    </article>

    <article class="jr-item">
      <span class="jr-node" aria-hidden="true"></span>
      <div class="jr-card">
        <h3>Persiapan karier TNI dan PNS</h3>
        <p class="jr-place">Klaten</p>
        <p class="jr-text">Berfokus mengejar karier tetap sebagai anggota TNI atau PNS. Hasilnya belum sesuai harapan.</p>
      </div>
      <div class="jr-year">2022 - 2024</div>
    </article>

    <article class="jr-item">
      <span class="jr-node" aria-hidden="true"></span>
      <div class="jr-card">
        <span class="jr-badge">Sedang ditempuh</span>
        <h3>S1 Sistem Informasi</h3>
        <p class="jr-place">Universitas Teknologi Digital Indonesia (UTDI)</p>
        <p class="jr-text">Berfokus pada pemrograman, pengembangan aplikasi web, basis data, analisis dan perancangan sistem informasi, serta software engineering.</p>
        <ul class="jr-tags"><li>Pemrograman</li><li>Web</li><li>Basis data</li><li>Analisis sistem</li></ul>
        <div class="jr-sem" aria-hidden="true">
          <span class="on"></span><span class="on"></span><span class="on"></span><span class="on"></span><span class="on"></span><span></span><span></span><span></span>
        </div>
        <p class="jr-sem-label">Semester 5 dari 8</p>
      </div>
      <div class="jr-year">2024 - Kini</div>
    </article>
  </div>

  <script>
  (function () {
    const section = document.getElementById("perjalanan");
    const list = document.getElementById("jr-list");
    const items = [...list.querySelectorAll(".jr-item")];
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) section.classList.add("anim");

    // Garis menyala sampai posisi gulir saat ini
    function update() {
      const box = list.getBoundingClientRect();
      const mark = innerHeight * 0.65;
      list.style.setProperty("--p", Math.min(1, Math.max(0, (mark - box.top) / box.height)));
      items.forEach(item => {
        const r = item.getBoundingClientRect();
        item.classList.toggle("lit", r.top + r.height / 2 < mark);
        if (r.top < innerHeight * 0.9) item.classList.add("seen");
      });
    }
    addEventListener("scroll", update, { passive: true });
    addEventListener("resize", update);
    update();

    list.querySelectorAll(".jr-card").forEach(card => {
      card.addEventListener("pointermove", e => {
        const r = card.getBoundingClientRect();
        card.style.setProperty("--x", `${e.clientX - r.left}px`);
        card.style.setProperty("--y", `${e.clientY - r.top}px`);
      });
    });
  })();
  </script>
</section>



<!-- ================= CARA KERJA ================= -->
<section class="alt" id="proses">
  <style>
    .pr-grid{display:grid;grid-template-columns:340px minmax(0,1fr);gap:28px;align-items:stretch}
    .pr-tabs{display:flex;flex-direction:column;gap:10px}
    .pr-tab{
      position:relative;overflow:hidden;text-align:left;
      display:grid;grid-template-columns:auto 1fr;gap:2px 18px;align-items:center;
      padding:18px 20px;border:1px solid var(--line);border-radius:16px;color:var(--muted);
      transition:background .3s,border-color .3s,transform .3s;
    }
    .pr-tab:hover{border-color:var(--accent);transform:translateX(4px)}
    .pr-tab .no{grid-row:span 2;font:500 .85rem var(--mono);letter-spacing:.1em}
    .pr-tab strong{font-family:var(--display);font-size:1.05rem;color:var(--ink)}
    .pr-tab small{font-size:.88rem;line-height:1.4}
    .pr-tab[aria-selected="true"]{background:var(--surface);border-color:var(--accent);box-shadow:var(--shadow)}
    .pr-tab[aria-selected="true"] .no{color:var(--gold)}
    .pr-tab i{
      position:absolute;left:0;bottom:0;width:100%;height:2px;
      background:linear-gradient(90deg,var(--accent),var(--gold));
      transform:scaleX(0);transform-origin:left;
    }
    .pr-grid:not(.play) .pr-tab[aria-selected="true"] i{transform:scaleX(1)}
    .pr-grid.play .pr-tab[aria-selected="true"] i{animation:pr-fill 6s linear forwards}
    .pr-grid:hover .pr-tab[aria-selected="true"] i{animation-play-state:paused}
    @keyframes pr-fill{to{transform:scaleX(1)}}

    .pr-panels{display:grid}
    .pr-panel{
      grid-area:1/1;position:relative;overflow:hidden;padding:42px;
      background:var(--surface);border:1px solid var(--line);border-radius:24px;box-shadow:var(--shadow);
      opacity:0;visibility:hidden;transform:translateY(14px);
      transition:opacity .45s,transform .45s,visibility .45s;
    }
    .pr-panel.on{opacity:1;visibility:visible;transform:none}
    .pr-panel>*{position:relative}
    .pr-panel>.pr-big{
      position:absolute;right:30px;top:6px;pointer-events:none;
      font-family:'Bebas Neue','Oswald','Arial Narrow',sans-serif;
      font-size:clamp(6rem,14vw,11rem);line-height:1;
      color:transparent;-webkit-text-stroke:1px var(--line);
    }
    .pr-ico{width:56px;height:56px;margin-bottom:20px}
    .pr-ico *{
      fill:none;stroke:var(--gold);stroke-width:2;stroke-linecap:round;stroke-linejoin:round;
      stroke-dasharray:1;stroke-dashoffset:1;
    }
    .pr-panel.on .pr-ico *{animation:pr-draw 1.1s .2s ease forwards}
    @keyframes pr-draw{to{stroke-dashoffset:0}}
    .pr-panel h3{font-size:1.7rem;margin-bottom:10px}
    .pr-desc{color:var(--muted);max-width:52ch}
    .pr-cols{display:grid;grid-template-columns:1fr 1fr;gap:32px;margin-top:30px}
    .pr-cols h4{font:500 .78rem var(--mono);letter-spacing:.18em;text-transform:uppercase;color:var(--muted);margin-bottom:16px}
    .pr-list li{position:relative;padding-left:28px;margin-bottom:11px;color:var(--ink)}
    .pr-list li::before{
      content:"";position:absolute;left:2px;top:.5em;width:12px;height:7px;
      border-left:2px solid var(--mint);border-bottom:2px solid var(--mint);rotate:-45deg;
    }
    .pr-tags{display:flex;flex-wrap:wrap;gap:8px}
    .pr-tags li{
      padding:5px 14px;border:1px solid var(--line);border-radius:99px;font-size:.88rem;color:var(--ink);
      background:color-mix(in srgb,var(--accent) 10%,transparent);
    }
    @media (max-width:960px){
      .pr-grid{grid-template-columns:minmax(0,1fr)}
      .pr-tabs{flex-direction:row;overflow-x:auto;padding-bottom:4px}
      .pr-tab{min-width:230px;flex:0 0 auto}
      .pr-tab:hover{transform:none}
    }
    @media (max-width:640px){
      .pr-panel{padding:26px}
      .pr-cols{grid-template-columns:minmax(0,1fr);gap:24px}
    }
    @media (prefers-reduced-motion:reduce){
      .pr-ico *{stroke-dashoffset:0!important}
      .pr-panel{transform:none}
    }
  </style>

  <div class="wrap">
    <div class="head reveal">
      <h2>Cara saya mengerjakan sistem</h2>
      <p class="lead">Empat tahap, dari memahami masalah sampai aplikasi dipakai.</p>
    </div>

    <div class="pr-grid reveal" id="pr">
      <div class="pr-tabs" role="tablist" aria-label="Tahapan kerja" aria-orientation="vertical">
        <button class="pr-tab" role="tab" id="pr-t1" aria-controls="pr-p1" aria-selected="true">
          <span class="no">01</span><strong>Analisis</strong><small>Memahami kebutuhan dan ruang lingkup</small><i></i>
        </button>
        <button class="pr-tab" role="tab" id="pr-t2" aria-controls="pr-p2" aria-selected="false" tabindex="-1">
          <span class="no">02</span><strong>Perancangan</strong><small>Alur, basis data, dan prototipe</small><i></i>
        </button>
        <button class="pr-tab" role="tab" id="pr-t3" aria-controls="pr-p3" aria-selected="false" tabindex="-1">
          <span class="no">03</span><strong>Pengembangan</strong><small>Fitur bertahap dengan kontrol versi</small><i></i>
        </button>
        <button class="pr-tab" role="tab" id="pr-t4" aria-controls="pr-p4" aria-selected="false" tabindex="-1">
          <span class="no">04</span><strong>Uji dan rilis</strong><small>Pengujian, perbaikan, dan rilis</small><i></i>
        </button>
      </div>

      <div class="pr-panels">
        <div class="pr-panel on" id="pr-p1" role="tabpanel" aria-labelledby="pr-t1">
          <span class="pr-big" aria-hidden="true">01</span>
          <svg class="pr-ico" viewBox="0 0 48 48" aria-hidden="true"><circle pathLength="1" cx="20" cy="20" r="12"/><path pathLength="1" d="M29 29 41 41"/><path pathLength="1" d="M15 20h10M20 15v10"/></svg>
          <h3>Analisis</h3>
          <p class="pr-desc">Saya mulai dari masalahnya, bukan dari kodenya, supaya sistem yang dibangun benar-benar dipakai.</p>
          <div class="pr-cols">
            <div>
              <h4>Yang saya kerjakan</h4>
              <ul class="pr-list">
                <li>Menggali kebutuhan lewat diskusi dengan calon pengguna</li>
                <li>Memetakan proses bisnis yang sedang berjalan</li>
                <li>Menyepakati ruang lingkup dan prioritas fitur</li>
              </ul>
            </div>
            <div>
              <h4>Hasil akhir</h4>
              <ul class="pr-tags"><li>Daftar kebutuhan</li><li>Diagram alur proses</li><li>Ruang lingkup</li></ul>
            </div>
          </div>
        </div>

        <div class="pr-panel" id="pr-p2" role="tabpanel" aria-labelledby="pr-t2">
          <span class="pr-big" aria-hidden="true">02</span>
          <svg class="pr-ico" viewBox="0 0 48 48" aria-hidden="true"><rect pathLength="1" x="6" y="8" width="36" height="32" rx="5"/><path pathLength="1" d="M6 18h36"/><path pathLength="1" d="M18 18v22"/></svg>
          <h3>Perancangan</h3>
          <p class="pr-desc">Struktur dan tampilan dirancang lebih dulu, supaya pengembangan tidak berubah arah di tengah jalan.</p>
          <div class="pr-cols">
            <div>
              <h4>Yang saya kerjakan</h4>
              <ul class="pr-list">
                <li>Merancang skema basis data dan relasinya</li>
                <li>Menyusun alur pengguna dan wireframe</li>
                <li>Membuat prototipe antarmuka sebelum menulis kode</li>
              </ul>
            </div>
            <div>
              <h4>Hasil akhir</h4>
              <ul class="pr-tags"><li>Skema basis data</li><li>Wireframe</li><li>Prototipe</li></ul>
            </div>
          </div>
        </div>

        <div class="pr-panel" id="pr-p3" role="tabpanel" aria-labelledby="pr-t3">
          <span class="pr-big" aria-hidden="true">03</span>
          <svg class="pr-ico" viewBox="0 0 48 48" aria-hidden="true"><path pathLength="1" d="M18 14 8 24l10 10"/><path pathLength="1" d="m30 14 10 10-10 10"/><path pathLength="1" d="m26 10-4 28"/></svg>
          <h3>Pengembangan</h3>
          <p class="pr-desc">Fitur dibangun sedikit demi sedikit dengan kontrol versi, sehingga setiap perubahan mudah dilacak.</p>
          <div class="pr-cols">
            <div>
              <h4>Yang saya kerjakan</h4>
              <ul class="pr-list">
                <li>Membangun fitur secara bertahap, satu per satu</li>
                <li>Mencatat setiap perubahan dengan Git</li>
                <li>Memisahkan tampilan, logika, dan data agar mudah dirawat</li>
              </ul>
            </div>
            <div>
              <h4>Hasil akhir</h4>
              <ul class="pr-tags"><li>Aplikasi berfungsi</li><li>Riwayat versi</li><li>Kode terstruktur</li></ul>
            </div>
          </div>
        </div>

        <div class="pr-panel" id="pr-p4" role="tabpanel" aria-labelledby="pr-t4">
          <span class="pr-big" aria-hidden="true">04</span>
          <svg class="pr-ico" viewBox="0 0 48 48" aria-hidden="true"><path pathLength="1" d="M24 6 40 12v12c0 9-7 16-16 19C15 40 8 33 8 24V12Z"/><path pathLength="1" d="m17 24 5 5 10-11"/></svg>
          <h3>Uji dan rilis</h3>
          <p class="pr-desc">Sebelum dipakai, alur penting diuji dulu. Setelah rilis, hasilnya tetap dipantau.</p>
          <div class="pr-cols">
            <div>
              <h4>Yang saya kerjakan</h4>
              <ul class="pr-list">
                <li>Menguji alur penting dari sisi pengguna</li>
                <li>Memperbaiki temuan sebelum rilis</li>
                <li>Merilis, lalu memantau hasil awalnya</li>
              </ul>
            </div>
            <div>
              <h4>Hasil akhir</h4>
              <ul class="pr-tags"><li>Catatan pengujian</li><li>Aplikasi siap pakai</li><li>Perbaikan lanjutan</li></ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>

  <script>
  (function () {
    const root = document.getElementById("pr");
    const tabs = [...root.querySelectorAll(".pr-tab")];
    const panels = [...root.querySelectorAll(".pr-panel")];
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let stopped = false;

    function select(i, focus) {
      tabs.forEach((t, n) => {
        const on = n === i;
        t.setAttribute("aria-selected", on);
        t.tabIndex = on ? 0 : -1;
        panels[n].classList.toggle("on", on);
      });
      if (focus) tabs[i].focus();
    }
    function stop() { stopped = true; root.classList.remove("play"); }

    tabs.forEach((tab, i) => {
      tab.addEventListener("click", () => { stop(); select(i); });
      tab.addEventListener("keydown", e => {
        const move = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
        if (!move) return;
        e.preventDefault();
        stop();
        select((i + move + tabs.length) % tabs.length, true);
      });
      // Garis progres selesai, lanjut ke tahap berikutnya
      tab.querySelector("i").addEventListener("animationend", () => {
        if (root.classList.contains("play")) select((i + 1) % tabs.length);
      });
    });

    // Otomatis berpindah hanya saat bagian ini terlihat
    if (!calm) {
      new IntersectionObserver(([entry]) => {
        if (!stopped) root.classList.toggle("play", entry.isIntersecting);
      }, { threshold: 0.35 }).observe(root);
    }
    select(0);
  })();
  </script>
</section>



<!-- ================= KONTAK ================= -->
<section id="kontak" class="ct">
  <style>
    .ct{background:radial-gradient(ellipse 70% 55% at 50% 100%,#1a1a1f,#08080a 72%);color:#f2ede1;overflow:hidden;text-align:center}
    .ct h2.ct-giant{
      max-width:none;overflow-wrap:normal;font-weight:400;line-height:.95;
      font-family:'Bebas Neue','Oswald','Arial Narrow',sans-serif;font-size:clamp(3.4rem,15vw,13rem);
      color:transparent;-webkit-text-stroke:1.5px #f2ede1;
    }
    .ct-lead{color:#a9a8ae;max-width:52ch;margin:18px auto 0}
    .ct-status{display:inline-flex;align-items:center;gap:10px;margin-top:24px;padding:7px 18px;border:1px solid #2c2c33;border-radius:99px;font-size:.92rem}
    .ct-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:18px;max-width:860px;margin:52px auto 0;text-align:left}
    .ct-card{
      position:relative;display:flex;flex-direction:column;padding:28px;border-radius:26px;
      border:1px solid #2c2c33;border-top-color:#55555e;background:linear-gradient(160deg,#19191e,#0f0f12);
      transition:transform .3s,background .3s,color .3s;
    }
    .ct-card:hover,.ct-card:focus-visible{transform:translateY(-6px);background:#f2ede1;color:#111114}
    .ct-icon{width:52px;height:52px;border-radius:15px;display:grid;place-items:center;background:#2a2a31;margin-bottom:24px;color:#f2ede1}
    .ct-icon svg{width:26px;height:26px;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}
    .ct-label{font-size:.9rem;opacity:.65}
    .ct-card strong{font-size:1.08rem}
    .ct-go{position:absolute;top:26px;right:28px;font-size:1.4rem;transition:transform .3s}
    .ct-card:hover .ct-go{transform:translate(4px,-4px)}
    @media (max-width:640px){.ct-grid{grid-template-columns:minmax(0,1fr)}.ct-card{padding:22px}}
    /* Kartu kontak versi ringkas */
    .ct-grid{max-width:720px;gap:12px;margin-top:36px}
    .ct .ct-card{display:grid;grid-template-columns:44px minmax(0,1fr) auto;grid-template-rows:auto auto;column-gap:14px;align-content:center;align-items:center;min-height:0;padding:14px 18px;border-radius:16px}
    .ct .ct-card:hover,.ct .ct-card:focus-visible{transform:translateY(-3px)}
    .ct .ct-icon{grid-column:1;grid-row:1/3;width:44px;height:44px;border-radius:12px;margin:0}
    .ct .ct-icon svg{width:21px;height:21px}
    .ct .ct-label{grid-column:2;grid-row:1;font-size:.78rem;line-height:1.4}
    .ct .ct-card strong{grid-column:2;grid-row:2;font-size:.95rem;line-height:1.4;overflow-wrap:anywhere}
    .ct .ct-go{position:static;grid-column:3;grid-row:1/3;font-size:1rem;opacity:.6}
    @media (max-width:420px){.ct .ct-card{padding:12px 14px;column-gap:12px}.ct .ct-card strong{font-size:.84rem}}
  </style>

  <div class="wrap">
    <h2 class="ct-giant">CONTACT</h2>
    <p class="ct-lead"></p>
    <p class="ct-status"><span class="dot"></span></p>
    <div class="ct-grid">
      <a class="ct-card" href="mailto:Bintoroklaten1234@gmail.com">
        <span class="ct-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="m4 7 8 6 8-6"/></svg></span>
        <span class="ct-label">Email</span>
        <strong>Bintoroklaten1234@gmail.com</strong>
        <span class="ct-go" aria-hidden="true">↗</span>
      </a>
      <a class="ct-card" href="https://wa.me/6289605974473" target="_blank" rel="noopener">
        <span class="ct-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M4 20l1.5-4.5A8 8 0 1 1 8.500 18.500Z"/><path d="M9 11h.1M12 11h.1M15 11h.1"/></svg></span>
        <span class="ct-label">WhatsApp</span>
        <strong>0896-0597-4473</strong>
        <span class="ct-go" aria-hidden="true">↗</span>
      </a>
      <!-- INSTAGRAM: ganti href="#" dengan https://instagram.com/username_anda (tambahkan target="_blank"), lalu ganti #USERNAME_INSTAGRAM# -->
      <a class="ct-card" href="https://www.instagram.com/bintoroo_" data-fill="Tautan Instagram">
        <span class="ct-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><rect x="3" y="7" width="18" height="13" rx="4"/><path d="M8 7l1.500-3h5L16 7"/><circle cx="12" cy="13.500" r="3.500"/></svg></span>
        <span class="ct-label">Instagram</span>
        <strong>Bintoroo_</strong>
        <span class="ct-go" aria-hidden="true">↗</span>
      </a>
      <a class="ct-card" href="https://www.google.com/maps/search/?api=1&query=Klaten" target="_blank" rel="noopener">
        <span class="ct-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 21s7-6 7-11a7 7 0 1 0-14 0c0 5 7 11 7 11Z"/><circle cx="12" cy="10" r="2.500"/></svg></span>
        <span class="ct-label">Lokasi</span>
        <strong>Klaten, Jawa Tengah</strong>
        <span class="ct-go" aria-hidden="true">↗</span>
      </a>
    </div>
  </div>

  
</section>

</main>

<footer class="ft">
  <div class="wrap">
    <div class="ft-top">
      <div class="ft-brand">
        <a class="brand" href="#beranda">
          <svg class="brand-mark" viewBox="0 0 32 32" fill="none" stroke="var(--accent)" stroke-width="2" aria-hidden="true">
            <path d="M16 3 29 10 16 17 3 10Z"/><path d="m3 16 13 7 13-7"/><path d="m3 22 13 7 13-7" stroke="var(--gold)"/>
          </svg>
          BINTORO
        </a>
        <p>Mahasiswa Sistem Informasi yang membangun aplikasi web dengan rapi dan berguna.</p>
        <p class="ft-status"><span class="dot"></span> Terbuka untuk berdiskusi dan kolaborasi</p>
      </div>
      <nav class="ft-col" aria-label="Navigasi footer">
        <h4>Navigasi</h4>
        <a href="#beranda">Beranda</a>
        <a href="#tentang">Tentang</a>
        <a href="#keahlian">Keahlian</a>
        <a href="#proyek">Proyek</a>
        <a href="#perjalanan">Perjalanan</a>
        <a href="#kontak">Kontak</a>
      </nav>
      <div class="ft-col">
        <h4>Terhubung</h4>
        <a href="mailto:Bintoroklaten1234@gmail.com">Email</a>
        <a href="https://wa.me/6289605974473" target="_blank" rel="noopener">WhatsApp</a>
        <a href="https://www.instagram.com/bintoroo_" target="_blank" rel="noopener">Instagram</a>
      </div>
    </div>
    <div class="ft-bar">
      <span>© <span id="year"></span> BINTORO · Klaten, Jawa Tengah</span>
      <a href="#beranda">Kembali ke atas ↑</a>
    </div>
  </div>
  <div class="ft-word" aria-hidden="true">BINTORO</div>
</footer>
<script>
(function () {
  const ft = document.querySelector(".ft"), word = ft.querySelector(".ft-word");
  ft.addEventListener("pointermove", e => {
    const r = word.getBoundingClientRect();
    word.style.setProperty("--x", (e.clientX - r.left) + "px");
    word.style.setProperty("--y", (e.clientY - r.top) + "px");
  });
})();
</script>

<dialog id="modal" aria-labelledby="m-title">
  <div class="modal">
    <div class="modal-head"><h3 id="m-title"></h3><button class="icon-btn" data-close aria-label="Tutup">✕</button></div>
    <h4>Masalah</h4><p id="m-problem"></p>
    <h4>Solusi</h4><p id="m-solution"></p>
    <h4>Peran saya</h4><p id="m-role"></p>
    <h4>Hasil</h4><p id="m-result"></p>
    <div class="actions">
      <a class="btn btn-primary" id="m-demo" href="#">Buka demo</a>
      <a class="btn" id="m-repo" href="#">Lihat kode</a>
    </div>
  </div>
</dialog>

<dialog id="palette" aria-label="Menu cepat">
  <input id="cmd-input" placeholder="Ketik tujuan, lalu tekan Enter" autocomplete="off">
  <div id="cmd-list"></div>
</dialog>

<div id="toast" role="status"></div>

<script>
/* ================= PENGATURAN: ISI DI SINI ================= */
const CONFIG = {
  email: "#EMAIL_ANDA#",
  // Teks yang diketik bergantian di bawah nama
  roles: ["Full-Stack Developer", "Mahasiswa Sistem Informasi", "Program engineering"],
  // Urutan proyek sama dengan urutan slide di HTML
projects: [
    {
      title: "Website Ulang Tahun",
      desc: "Website ulang tahun interaktif dengan pemutar musik, animasi partikel, dan efek saat scroll.",
      tech: [
        ["HTML", "html5", "Frontend"],
        ["CSS", "css3", "Frontend"],
        ["JavaScript", "javascript", "Frontend"]
      ]
    },
    {
      title: "Dashboard Admin",
      desc: "Dasbor admin untuk mengelola data dan memantau transaksi terbaru, terhubung ke basis data MySQL.",
      tech: [
        ["HTML", "html5", "Frontend"],
        ["CSS", "css3", "Frontend"],
        ["JavaScript", "javascript", "Frontend"],
        ["PHP", "php", "Backend"],
        ["MySQL", "mysql", "Database"]
      ]
    },
    {
     title: "ShoeShoeGaze",
      desc: "Toko sepatu online dengan katalog produk per kategori, serta fitur login dan pendaftaran pengguna.",
      tech: [
        ["HTML", "html5", "Frontend"],
        ["CSS", "css3", "Frontend"],
        ["Bootstrap", "bootstrap", "Frontend"],
        ["PHP", "php", "Backend"],
        ["Laravel", "laravel", "Backend"],
        ["MySQL", "mysql", "Database"]
      ]
    }
  ]
};

/* ================= UTILITAS ================= */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
document.documentElement.classList.add("js");
$("#year").textContent = new Date().getFullYear();

let toastTimer;
function toast(message) {
  const el = $("#toast");
  el.textContent = message;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 2800);
}

/* Tautan yang masih "#" memberi pengingat, bukan melompat ke atas */
document.addEventListener("click", e => {
  const a = e.target.closest('a[href="#"]');
  if (!a) return;
  e.preventDefault();
  toast((a.dataset.fill || "Tautan ini") + " belum diisi.");
});

/* ================= TEMA ================= */
function setTheme(name) {
  document.documentElement.dataset.theme = name;
  $('meta[name="theme-color"]').content = name === "dark" ? "#0c1226" : "#f3f5fc";
  try { localStorage.setItem("tema", name); } catch (e) {}
}
function toggleTheme() {
  setTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark");
}
try {
  const saved = localStorage.getItem("tema");
  if (saved) setTheme(saved);
} catch (e) {}
$("#theme").addEventListener("click", toggleTheme);

/* ================= NAVIGASI ================= */
const burger = $("#burger"), menu = $("#menu");
function closeMenu() {
  menu.classList.remove("open");
  burger.setAttribute("aria-expanded", "false");
}
burger.addEventListener("click", () => {
  burger.setAttribute("aria-expanded", menu.classList.toggle("open"));
});
$$("a", menu).forEach(a => a.addEventListener("click", closeMenu));

function onScroll() {
  const max = document.documentElement.scrollHeight - innerHeight;
  $("#progress").style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
  $("#header").classList.toggle("scrolled", scrollY > 20);
  let current = "";
  $$("main section").forEach(s => {
    if (s.getBoundingClientRect().top < innerHeight * 0.4) current = s.id;
  });
  $$("a", menu).forEach(a => a.classList.toggle("active", a.hash === "#" + current));
}
addEventListener("scroll", onScroll, { passive: true });
onScroll();

/* ================= ANIMASI MUNCUL ================= */
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add("in", "seen");
    observer.unobserve(entry.target);
  });
}, { threshold: 0.08 });
$$(".reveal").forEach(el => observer.observe(el));

/* ================= EFEK KETIK ================= */
(function typing() {
  if (calm) return;
  const el = $("#typed");
  let role = 0, length = CONFIG.roles[0].length, deleting = true;
  function step() {
    const text = CONFIG.roles[role];
    length += deleting ? -1 : 1;
    el.textContent = text.slice(0, length);
    let wait = deleting ? 35 : 70;
    if (!deleting && length === text.length) { deleting = true; wait = 1800; }
    else if (deleting && length === 0) {
      deleting = false;
      role = (role + 1) % CONFIG.roles.length;
      wait = 300;
    }
    setTimeout(step, wait);
  }
  setTimeout(step, 1800);
})();

/* ================= TUMPUKAN SISTEM ================= */
const stack = $("#stack");
const layerText = [
  "Antarmuka: halaman yang responsif, jelas, dan nyaman dipakai.",
  "Logika: API, autentikasi, dan aturan bisnis yang menggerakkan aplikasi.",
  "Data: skema yang rapi agar informasi konsisten dan mudah diolah."
];
function pickLayer(index) {
  stack.classList.add("has-active");
  $$(".layer", stack).forEach(l => l.classList.toggle("on", l.dataset.layer === String(index)));
  $$("[data-pick]").forEach(b => b.setAttribute("aria-pressed", b.dataset.pick === String(index)));
  $("#layer-info").textContent = layerText[index];
}
$$("[data-pick]").forEach(b => b.addEventListener("click", () => pickLayer(+b.dataset.pick)));

/* Sudut tumpukan mengikuti gerak kursor */
if (!calm) {
  $("#beranda").addEventListener("pointermove", e => {
    if (e.pointerType !== "mouse") return;
    const x = e.clientX / innerWidth - 0.5;
    const y = e.clientY / innerHeight - 0.5;
    stack.style.setProperty("--rz", `${-42 + x * 18}deg`);
    stack.style.setProperty("--rx", `${56 - y * 10}deg`);
  });
}

/* ================= LATAR JARINGAN ================= */
(function network() {
  const canvas = $("#net"), ctx = canvas.getContext("2d");
  let w, h, nodes = [], visible = true, frame;
  function resize() {
    const ratio = Math.min(devicePixelRatio || 1, 2);
    w = canvas.clientWidth;
    h = canvas.clientHeight;
    canvas.width = w * ratio;
    canvas.height = h * ratio;
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    const count = Math.min(70, Math.floor(w / 20));
    nodes = Array.from({ length: count }, () => ({
      x: Math.random() * w, y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.25, vy: (Math.random() - 0.5) * 0.25
    }));
    draw();
  }
  function draw() {
    const color = getComputedStyle(document.documentElement).getPropertyValue("--accent").trim();
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = ctx.strokeStyle = color;
    nodes.forEach((a, i) => {
      ctx.globalAlpha = 0.55;
      ctx.beginPath();
      ctx.arc(a.x, a.y, 1.4, 0, Math.PI * 2);
      ctx.fill();
      for (let j = i + 1; j < nodes.length; j++) {
        const b = nodes[j];
        const d = Math.hypot(a.x - b.x, a.y - b.y);
        if (d > 130) continue;
        ctx.globalAlpha = (1 - d / 130) * 0.25;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }
    });
  }
  function loop() {
    nodes.forEach(n => {
      n.x += n.vx; n.y += n.vy;
      if (n.x < 0 || n.x > w) n.vx *= -1;
      if (n.y < 0 || n.y > h) n.vy *= -1;
    });
    draw();
    if (visible) frame = requestAnimationFrame(loop);
  }
  resize();
  let lastWidth = innerWidth;
  addEventListener("resize", () => {
    if (innerWidth !== lastWidth) { lastWidth = innerWidth; resize(); }
  });
  if (!calm) {
    // Animasi berhenti saat hero tidak terlihat, hemat baterai
    new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      visible = entry.isIntersecting;
      if (visible) loop();
    }).observe(canvas);
  }
})();

/* ================= TAB KEAHLIAN ================= */
const tabs = $$(".tab");
function selectTab(tab) {
  tabs.forEach(t => {
    const on = t === tab;
    t.setAttribute("aria-selected", on);
    t.tabIndex = on ? 0 : -1;
    $("#" + t.getAttribute("aria-controls")).classList.toggle("hidden", !on);
  });
}
tabs.forEach((tab, i) => {
  tab.addEventListener("click", () => selectTab(tab));
  tab.addEventListener("keydown", e => {
    const move = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
    if (!move) return;
    e.preventDefault();
    const next = tabs[(i + move + tabs.length) % tabs.length];
    selectTab(next);
    next.focus();
  });
});
selectTab(tabs[0]);

/* ================= KARUSEL PROYEK ================= */
const carousel = $("#carousel"), slides = $$(".slide"), dots = $("#dots");
let active = 0, startX = null, swiped = false;

function show(index) {
  const total = slides.length;
  active = (index + total) % total;
  slides.forEach((slide, i) => {
    const offset = (i - active + total) % total;
    const pos = offset === 0 ? "center" : offset === 1 ? "right" : offset === total - 1 ? "left" : "off";
    slide.dataset.pos = pos;
    slide.setAttribute("aria-hidden", pos !== "center");
  });
   const p = CONFIG.projects[active] || { title: "", desc: "", tech: [] };
  $("#s-count").textContent = String(active + 1).padStart(2, "0") + " / " + String(total).padStart(2, "0");
  $("#s-title").textContent = p.title;
  $("#s-desc").textContent = p.desc;
  $("#s-tech").replaceChildren(...p.tech.map(([name, slug, kind]) => {
    const li = document.createElement("li");
    li.className = "tk";
    li.dataset.kind = kind;
    const box = document.createElement("span");
    box.className = "tk-ico";
    const img = new Image();
    img.alt = "";
    img.onerror = () => { box.textContent = name[0]; };
    img.src = `https://cdn.jsdelivr.net/gh/devicons/devicon@2.16.0/icons/${slug}/${slug}-original.svg`;
    box.appendChild(img);
    const text = document.createElement("span");
    text.className = "tk-txt";
    const strong = document.createElement("strong");
    strong.textContent = name;
    const small = document.createElement("small");
    small.textContent = kind;
    text.append(strong, small);
    li.append(box, text);
    return li;
  }));
  const info = $(".slide-info");
  info.classList.remove("swap");
  void info.offsetWidth;
  info.classList.add("swap");
  [...dots.children].forEach((d, i) => d.setAttribute("aria-current", i === active));
}
slides.forEach((slide, i) => {
  const dot = document.createElement("button");
  dot.setAttribute("aria-label", `Proyek ${i + 1}`);
  dot.addEventListener("click", () => show(i));
  dots.appendChild(dot);
  slide.addEventListener("click", () => {
    if (swiped) return;
   show(i);
  });
});
$("#prev").addEventListener("click", () => show(active - 1));
$("#next").addEventListener("click", () => show(active + 1));
carousel.addEventListener("keydown", e => {
  if (e.key === "ArrowLeft") show(active - 1);
  if (e.key === "ArrowRight") show(active + 1);
});
carousel.addEventListener("pointerdown", e => { startX = e.clientX; swiped = false; });
carousel.addEventListener("pointerup", e => {
  if (startX === null) return;
  const distance = e.clientX - startX;
  startX = null;
  if (Math.abs(distance) < 50) return;
  swiped = true;
  show(active + (distance < 0 ? 1 : -1));
});

/* ================= STUDI KASUS ================= */
const modal = $("#modal");
function openCase(index) {
  const p = CONFIG.projects[index];
  if (!p) return toast("Data proyek ini belum ada di CONFIG.");
  $("#m-title").textContent = p.title;
  $("#m-problem").textContent = p.problem;
  $("#m-solution").textContent = p.solution;
  $("#m-role").textContent = p.role;
  $("#m-result").textContent = p.result;
  $("#m-demo").setAttribute("href", p.demo);
  $("#m-repo").setAttribute("href", p.repo);
  modal.showModal();
}
show(0);
$("[data-close]").addEventListener("click", () => modal.close());
[modal, $("#palette")].forEach(d => {
  d.addEventListener("click", e => { if (e.target === d) d.close(); });
});

/* ================= SALIN KODE ================= */
$("#copy-code").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText($("#code-text").textContent);
    toast("Kode disalin.");
  } catch (e) {
    toast("Tidak bisa menyalin otomatis. Blok teksnya lalu salin.");
  }
});



/* ================= MENU CEPAT (Ctrl + K) ================= */
const palette = $("#palette"), input = $("#cmd-input"), list = $("#cmd-list");
const go = id => () => $(id).scrollIntoView();
const commands = [
  ["Beranda", go("#beranda")],
  ["Tentang saya", go("#tentang")],
  ["Keahlian", go("#keahlian")],
  ["Proyek", go("#proyek")],
  ["Pendidikan dan pengalaman", go("#perjalanan")],
  ["Cara kerja", go("#proses")],
  ["Kontak", go("#kontak")],
  ["Ganti tema", toggleTheme]
];
let matches = commands, selected = 0;

function run(command) {
  palette.close();
  setTimeout(command[1], 30);
}
function renderCommands() {
  list.innerHTML = "";
  if (!matches.length) {
    list.innerHTML = '<p class="empty">Tidak ditemukan. Coba "proyek" atau "kontak".</p>';
    return;
  }
  matches.forEach((command, i) => {
    const b = document.createElement("button");
    b.textContent = command[0];
    if (i === selected) b.className = "sel";
    b.addEventListener("click", () => run(command));
    list.appendChild(b);
  });
}
function openPalette() {
  if (palette.open) return palette.close();
  if (modal.open) modal.close();
  input.value = "";
  matches = commands;
  selected = 0;
  renderCommands();
  palette.showModal();
  input.focus();
}
$("#open-palette").addEventListener("click", openPalette);
addEventListener("keydown", e => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
    e.preventDefault();
    openPalette();
  }
  if (e.key === "Escape") closeMenu();
});
input.addEventListener("input", () => {
  const q = input.value.toLowerCase();
  matches = commands.filter(c => c[0].toLowerCase().includes(q));
  selected = 0;
  renderCommands();
});
input.addEventListener("keydown", e => {
  if (!matches.length) return;
  if (e.key === "ArrowDown" || e.key === "ArrowUp") {
    e.preventDefault();
    selected = (selected + (e.key === "ArrowDown" ? 1 : -1) + matches.length) % matches.length;
    renderCommands();
  }
  if (e.key === "Enter") {
    e.preventDefault();
    run(matches[selected]);
  }
});
</script>
<script>
/* Efek tambahan portofolio Bintoro */
(function () {
  "use strict";
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const mouse = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const all = s => [...document.querySelectorAll(s)];
  const one = s => document.querySelector(s);

  /* ===== 1. PERBAIKAN BUG ===== */
  const code = one("#code-text");
  if (code) code.innerHTML = [
    '<span class="k">const</span> developer = {',
    '  <span class="p">nama</span>: <span class="s">"Bintoro"</span>,',
    '  <span class="p">peran</span>: <span class="s">"Junior Full-Stack Developer"</span>,',
    '  <span class="p">minat</span>: [<span class="s">"Web Development"</span>, <span class="s">"Software Engineering"</span>],',
    '  <span class="p">sedangDipelajari</span>: <span class="s">"Laravel, JavaScript, dan MySQL"</span>',
    '};'
  ].join("\n");

  const kbd = one("#open-palette");
  if (kbd) kbd.textContent = "Menu";
  const lead = one(".ct-lead");
  if (lead && !lead.textContent.trim()) lead.textContent = "Punya ide, proyek, atau kesempatan magang? Yuk ngobrol.";
  const status = one(".ct-status");
  if (status && !status.textContent.trim()) status.append("Terbuka untuk berdiskusi dan kolaborasi");
  all(".screen > :not(img)").forEach(el => el.remove());
  const first = one(".screen img");
  if (first) first.alt = "Tampilan Website Ulang Tahun";
  if (typeof CONFIG !== "undefined") CONFIG.roles[2] = "Software Engineering";

  /* ===== 2. GAYA ===== */
  const style = document.createElement("style");
  style.textContent = `
  .photo img{-webkit-mask-image:linear-gradient(#000 80%,transparent);mask-image:linear-gradient(#000 80%,transparent);transition:transform .25s}

  #kr-load{position:fixed;inset:0;z-index:999;background:#08080a;color:#f2ede1;display:grid;place-content:center;text-align:center;transition:transform .8s cubic-bezier(.8,0,.2,1)}
  #kr-load b{font:400 clamp(5rem,20vw,14rem)/1 'Bebas Neue',sans-serif}
  #kr-load i{display:block;height:3px;background:linear-gradient(90deg,#8fa4ff,#e8c98c);transform-origin:left;transform:scaleX(0)}
  #kr-load.out{transform:translateY(-101%)}

  .kr-aurora{position:absolute;inset:0;overflow:hidden;pointer-events:none}
  .kr-aurora span{position:absolute;width:48vmax;height:48vmax;border-radius:50%;opacity:.22;animation:kr-drift 16s ease-in-out infinite alternate}
  .kr-aurora span:nth-child(1){background:radial-gradient(circle,#6d7dff,transparent 65%);top:-20%;left:-10%}
  .kr-aurora span:nth-child(2){background:radial-gradient(circle,#e8c98c,transparent 65%);bottom:-30%;right:-10%;animation-delay:-6s}
  .kr-aurora span:nth-child(3){background:radial-gradient(circle,#7fd8c4,transparent 65%);top:30%;left:40%;animation-delay:-11s}
  @keyframes kr-drift{to{transform:translate(12vw,8vh) scale(1.25)}}

  .hero h1{font-size:clamp(3.5rem,10vw,7.5rem);background:linear-gradient(100deg,var(--ink) 30%,var(--accent),var(--gold),var(--ink) 75%);background-size:250% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;animation:kr-shine 6s linear infinite}
  @keyframes kr-shine{to{background-position:-250% 0}}

  .giant,.jr h2.jr-giant,.ct h2.ct-giant{background:linear-gradient(90deg,#f2ede1,#8fa4ff,#e8c98c) no-repeat;background-size:var(--fill,0%) 100%;-webkit-background-clip:text;background-clip:text}

  #kr-glow,#kr-ring{position:fixed;top:0;left:0;pointer-events:none;border-radius:50%}
  #kr-glow{width:500px;height:500px;margin:-250px;z-index:90;background:radial-gradient(circle,rgba(143,164,255,.11),transparent 65%)}
  #kr-ring{width:34px;height:34px;margin:-17px;z-index:998;border:1.5px solid #fff;mix-blend-mode:difference;transition:width .2s,height .2s,margin .2s}
  #kr-ring.big{width:60px;height:60px;margin:-30px}

  .kr-spark{position:fixed;width:7px;height:7px;border-radius:50%;pointer-events:none;z-index:997}
  `;
  document.head.appendChild(style);

  /* Judul raksasa terisi warna saat digulir */
  const giants = all(".giant,.jr-giant,.ct-giant");
  function fill() {
    giants.forEach(g => {
      const p = (innerHeight - g.getBoundingClientRect().top) / (innerHeight * 0.7);
      g.style.setProperty("--fill", Math.max(0, Math.min(1, p)) * 100 + "%");
    });
  }
  addEventListener("scroll", fill, { passive: true });
  fill();

  if (calm) return;

  /* ===== 3. LAYAR PEMBUKA ===== */
  const load = document.createElement("div");
  load.id = "kr-load";
  load.setAttribute("aria-hidden", "true");
  load.innerHTML = "<b>0</b><i></i>";
  document.body.appendChild(load);
  const num = load.firstChild, bar = load.lastChild, start = performance.now();
  (function count(now) {
    const p = Math.max(0, Math.min(1, (now - start) / 1200));
    num.textContent = Math.round(p * 100);
    bar.style.transform = `scaleX(${p})`;
    if (p < 1) requestAnimationFrame(count);
  })(start);
  setTimeout(() => load.classList.add("out"), 1350);
  setTimeout(() => load.remove(), 2300);

  /* ===== 4. AURORA DI HERO ===== */
  const hero = one(".hero");
  if (hero) {
    const aurora = document.createElement("div");
    aurora.className = "kr-aurora";
    aurora.innerHTML = "<span></span><span></span><span></span>";
    hero.prepend(aurora);
  }

  /* ===== 5. TEKS ACAK PADA JUDUL ===== */
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%&";
  const seen = new IntersectionObserver(entries => entries.forEach(({ isIntersecting, target }) => {
    if (!isIntersecting) return;
    seen.unobserve(target);
    const text = target.textContent;
    target.setAttribute("aria-label", text);
    let step = 0;
    const timer = setInterval(() => {
      step += text.length / 30;
      target.textContent = [...text].map((c, i) =>
        i < step || c === " " ? c : chars[Math.random() * chars.length | 0]).join("");
      if (step >= text.length) clearInterval(timer);
    }, 30);
  }), { threshold: 0.6 });
  all("main h2").forEach(h => seen.observe(h));

  /* ===== 6. PERCIKAN SAAT KLIK ===== */
  addEventListener("pointerdown", e => {
    for (let i = 0; i < 12; i++) {
      const s = document.createElement("span");
      s.className = "kr-spark";
      s.style.cssText = `left:${e.clientX}px;top:${e.clientY}px;background:${["#8fa4ff", "#e8c98c", "#7fd8c4"][i % 3]}`;
      document.body.appendChild(s);
      const a = i / 12 * Math.PI * 2, d = 40 + Math.random() * 40;
      s.animate(
        [{ transform: "translate(0,0) scale(1)", opacity: 1 },
         { transform: `translate(${Math.cos(a) * d}px,${Math.sin(a) * d}px) scale(0)`, opacity: 0 }],
        { duration: 600, easing: "ease-out" }
      ).onfinish = () => s.remove();
    }
  });

  if (!mouse) return;

  /* ===== 7. KURSOR BERCAHAYA ===== */
  const glow = document.createElement("div"), ring = document.createElement("div");
  glow.id = "kr-glow";
  ring.id = "kr-ring";
  document.body.append(glow, ring);
  let x = -999, y = -999, rx = x, ry = y;
  addEventListener("pointermove", e => {
    x = e.clientX;
    y = e.clientY;
    glow.style.transform = `translate(${x}px,${y}px)`;
    ring.classList.toggle("big", !!e.target.closest("a,button,.slide"));
  });
  (function follow() {
    rx += (x - rx) * 0.18;
    ry += (y - ry) * 0.18;
    ring.style.transform = `translate(${rx}px,${ry}px)`;
    requestAnimationFrame(follow);
  })();

  /* ===== 8. TOMBOL MAGNET ===== */
  all(".btn,.arrow,.brand").forEach(el => {
    el.addEventListener("pointermove", e => {
      const r = el.getBoundingClientRect();
      const dx = (e.clientX - r.left - r.width / 2) * 0.25;
      const dy = (e.clientY - r.top - r.height / 2) * 0.25;
      // panah sudah memakai translate -50% untuk posisi tengah
      el.style.translate = el.classList.contains("arrow") ? `${dx}px calc(-50% + ${dy}px)` : `${dx}px ${dy}px`;
    });
    el.addEventListener("pointerleave", () => { el.style.translate = ""; });
  });

  /* ===== 9. KARTU MIRING 3D ===== */
  all(".ct-card,.pr-panels,.code,.photo img").forEach(el => {
    el.addEventListener("pointermove", e => {
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      el.style.transform = `perspective(900px) rotateX(${-py * 8}deg) rotateY(${px * 8}deg)`;
    });
    el.addEventListener("pointerleave", () => { el.style.transform = ""; });
  });
})();
</script>
<script src="detail-proyek.js"></script>
</body>
</html>
