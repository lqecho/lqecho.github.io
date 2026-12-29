/* Navigation shortcuts adapted for lqecho. */
(function(){'use strict';document.addEventListener('keydown',function(event){var target=event.target;if(event.altKey||event.ctrlKey||event.metaKey||event.shiftKey||target&&(/INPUT|TEXTAREA|SELECT/.test(target.tagName)||target.isContentEditable))return;var link=document.querySelector('[data-shortcut="'+event.key.toLowerCase()+'"]');if(link){event.preventDefault();window.location.href=link.href;}});})();

(function(){function reveal(){var id=decodeURIComponent(location.hash.slice(1));var target=id&&document.getElementById(id);if(target&&target.tagName==='DETAILS')target.open=true;}window.addEventListener('hashchange',reveal);document.addEventListener('DOMContentLoaded',reveal);})();
