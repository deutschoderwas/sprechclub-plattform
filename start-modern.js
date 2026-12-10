/* start-modern.js (10.12.2026): „So funktioniert's“ (#ablauf) direkt unter den Hero */
(function(){function los(){var a=document.getElementById('ablauf'),p=document.getElementById('plattform');
if(a&&p&&a.compareDocumentPosition(p)&Node.DOCUMENT_POSITION_PRECEDING)p.parentNode.insertBefore(a,p);}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',los);else los();})();
