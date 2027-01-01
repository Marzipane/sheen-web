/*! sheen-web elements | MIT | https://github.com/Marzipane/sheen-web */
(function () {
'use strict';
if (typeof window === 'undefined' || window.sheenElements) return;
var GLYPHS = {"arrow-up":"<path d=\"M12 19V5.5\"></path><path d=\"m6 11 6-6 6 6\"></path>","back":"<path d=\"M14.5 5.5 8 12l6.5 6.5\"></path>","bed":"<path d=\"M3 18V7\"></path><path d=\"M3 14h18v4\"></path><path d=\"M21 14v-2.5A2.5 2.5 0 0 0 18.5 9H11v5\"></path><circle cx=\"7\" cy=\"11\" r=\"1.6\"></circle>","bell":"<path d=\"M6 16.5V11a6 6 0 0 1 12 0v5.5l1.5 1.5h-15Z\"></path><path d=\"M10 20.5h4\"></path>","calendar-plus":"<rect x=\"4\" y=\"5.5\" width=\"16\" height=\"14\" rx=\"1.5\"></rect><path d=\"M4 10h16\"></path><path d=\"M8.5 3.5v4\"></path><path d=\"M15.5 3.5v4\"></path><path d=\"M12 12.5v5\"></path><path d=\"M9.5 15h5\"></path>","calendar":"<rect x=\"4\" y=\"5.5\" width=\"16\" height=\"14\" rx=\"1.5\"></rect><path d=\"M4 10h16\"></path><path d=\"M8.5 3.5v4\"></path><path d=\"M15.5 3.5v4\"></path>","car":"<path d=\"M5 16.5V12l2-5h10l2 5v4.5\"></path><path d=\"M3.5 12h17v4.5h-17Z\"></path><circle cx=\"7.5\" cy=\"14.3\" r=\".8\"></circle><circle cx=\"16.5\" cy=\"14.3\" r=\".8\"></circle><path d=\"M6 16.5v2\"></path><path d=\"M18 16.5v2\"></path>","card":"<rect x=\"3\" y=\"5.5\" width=\"18\" height=\"13\" rx=\"2\"></rect><path d=\"M3 9.5h18\"></path><path d=\"M6.5 15h4\"></path>","chat":"<path d=\"M4 5.5h16v10H9.5L5 19.5v-4H4Z\"></path><path d=\"M8.5 10.5h7\"></path>","check":"<path d=\"m5 12.5 4.5 4.5L19 7.5\"></path>","chevron-down":"<path d=\"m6 9.5 6 6 6-6\"></path>","chevron":"<path d=\"m9.5 5.5 6.5 6.5-6.5 6.5\"></path>","clock":"<circle cx=\"12\" cy=\"12\" r=\"8.5\"></circle><path d=\"M12 7.5V12l3 2\"></path>","close":"<path d=\"m6.5 6.5 11 11\"></path><path d=\"m17.5 6.5-11 11\"></path>","coin":"<circle cx=\"12\" cy=\"12\" r=\"8.5\"></circle><path d=\"M14.5 9.2c-.5-.9-1.4-1.4-2.5-1.4-1.5 0-2.6.8-2.6 2s1.1 1.6 2.6 1.9 2.6.8 2.6 2-1.1 2-2.6 2c-1.1 0-2-.5-2.5-1.4\"></path><path d=\"M12 6.3v1.5\"></path><path d=\"M12 16.2v1.5\"></path>","compass":"<circle cx=\"12\" cy=\"12\" r=\"8.5\"></circle><path d=\"m15.5 8.5-2 5-5 2 2-5Z\"></path>","compose":"<path d=\"M12 4.5H6.5a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2V12\"></path><path d=\"M17.5 3.5a1.8 1.8 0 0 1 2.5 2.5L12.5 13.5 9 14.5l1-3.5Z\"></path>","copy":"<rect x=\"8.5\" y=\"8.5\" width=\"11\" height=\"11\" rx=\"2\"></rect><path d=\"M15.5 8.5v-2a2 2 0 0 0-2-2h-7a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h2\"></path>","directions":"<path d=\"M12 2.8 21.2 12 12 21.2 2.8 12Z\"></path><path d=\"M9.5 14.5v-2.5a1.5 1.5 0 0 1 1.5-1.5h3.5\"></path><path d=\"m13 8.5 2 2-2 2\"></path>","document":"<path d=\"M6 3.5h8l4 4v13H6Z\"></path><path d=\"M14 3.5v4h4\"></path><path d=\"M9 12.5h6\"></path><path d=\"M9 16h6\"></path>","door":"<path d=\"M5 20.5h14\"></path><path d=\"M7 20.5V4.5h10v16\"></path><circle cx=\"14\" cy=\"12.5\" r=\".9\"></circle>","download":"<path d=\"M12 4.5V15\"></path><path d=\"m7.5 10.5 4.5 4.5 4.5-4.5\"></path><path d=\"M5 19.5h14\"></path>","dumbbell":"<path d=\"M6.5 8v8\"></path><path d=\"M17.5 8v8\"></path><path d=\"M3.5 10v4\"></path><path d=\"M20.5 10v4\"></path><path d=\"M6.5 12h11\"></path>","eye":"<path d=\"M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z\"></path><circle cx=\"12\" cy=\"12\" r=\"3\"></circle>","filter":"<path d=\"M4 6.5h16\"></path><path d=\"M7 12h10\"></path><path d=\"M10 17.5h4\"></path>","flag":"<path d=\"M5 20.5v-16\"></path><path d=\"M5 4.5h11l-2 4 2 4H5\"></path>","globe":"<circle cx=\"12\" cy=\"12\" r=\"8.5\"></circle><path d=\"M3.5 12h17\"></path><path d=\"M12 3.5c2.4 2.4 3.5 5.2 3.5 8.5s-1.1 6.1-3.5 8.5c-2.4-2.4-3.5-5.2-3.5-8.5s1.1-6.1 3.5-8.5Z\"></path>","grid":"<rect x=\"4\" y=\"4\" width=\"7\" height=\"7\" rx=\"1.2\"></rect><rect x=\"13\" y=\"4\" width=\"7\" height=\"7\" rx=\"1.2\"></rect><rect x=\"4\" y=\"13\" width=\"7\" height=\"7\" rx=\"1.2\"></rect><rect x=\"13\" y=\"13\" width=\"7\" height=\"7\" rx=\"1.2\"></rect>","heart":"<path d=\"M12 19.5s-7.5-4.4-7.5-10A4.2 4.2 0 0 1 12 7a4.2 4.2 0 0 1 7.5 2.5c0 5.6-7.5 10-7.5 10Z\"></path>","help":"<circle cx=\"12\" cy=\"12\" r=\"8.5\"></circle><path d=\"M9.6 9.5a2.5 2.5 0 0 1 4.8.8c0 1.7-2.4 2-2.4 3.6\"></path><path d=\"M12 16.8v.3\"></path>","hourglass":"<path d=\"M7 3.5h10\"></path><path d=\"M7 20.5h10\"></path><path d=\"M8 3.5c0 4 4 5 4 8.5 0-3.5 4-4.5 4-8.5\"></path><path d=\"M8 20.5c0-4 4-5 4-8.5 0 3.5 4 4.5 4 8.5\"></path>","id-card":"<rect x=\"3\" y=\"5.5\" width=\"18\" height=\"13\" rx=\"2\"></rect><circle cx=\"8.5\" cy=\"11\" r=\"2\"></circle><path d=\"M5.8 15.5c.6-1.4 1.6-2 2.7-2s2.1.6 2.7 2\"></path><path d=\"M14 10h4\"></path><path d=\"M14 13.5h3\"></path>","image":"<rect x=\"3.5\" y=\"4.5\" width=\"17\" height=\"15\" rx=\"2.5\"></rect><circle cx=\"9\" cy=\"10\" r=\"1.8\"></circle><path d=\"m4 17.5 5-4.5 4 3.5 2.5-2 4.5 3.5\"></path>","info":"<circle cx=\"12\" cy=\"12\" r=\"8.5\"></circle><path d=\"M12 11v5\"></path><path d=\"M12 7.6v.4\"></path>","key":"<circle cx=\"8\" cy=\"12\" r=\"3.5\"></circle><path d=\"M11.5 12H20.5\"></path><path d=\"M17.5 12v3\"></path><path d=\"M20.5 12v2\"></path>","layers":"<path d=\"m12 4 8.5 4.5L12 13 3.5 8.5Z\"></path><path d=\"m3.5 12.5 8.5 4.5 8.5-4.5\"></path><path d=\"m3.5 16.5 8.5 4.5 8.5-4.5\"></path>","link":"<path d=\"M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1\"></path><path d=\"M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1\"></path>","location":"<path d=\"M20 4 4 11l7 2 2 7Z\"></path>","lock":"<rect x=\"5\" y=\"10.5\" width=\"14\" height=\"10\" rx=\"2\"></rect><path d=\"M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5\"></path>","mail":"<rect x=\"3.5\" y=\"5.5\" width=\"17\" height=\"13\" rx=\"2\"></rect><path d=\"m4 7 8 6 8-6\"></path>","map":"<path d=\"M9 4.5 3.5 6.5v13l5.5-2 6 2 5.5-2v-13l-5.5 2-6-2Z\"></path><path d=\"M9 4.5v13\"></path><path d=\"M15 6.5v13\"></path>","mic":"<rect x=\"9\" y=\"3.5\" width=\"6\" height=\"11\" rx=\"3\"></rect><path d=\"M5.5 11.5a6.5 6.5 0 0 0 13 0\"></path><path d=\"M12 18v2.5\"></path>","minus":"<path d=\"M5 12h14\"></path>","more":"<circle cx=\"6\" cy=\"12\" r=\"1.1\"></circle><circle cx=\"12\" cy=\"12\" r=\"1.1\"></circle><circle cx=\"18\" cy=\"12\" r=\"1.1\"></circle>","navigate":"<path d=\"m4 11.5 16-7-7 16-2-7Z\"></path>","passport":"<rect x=\"5.5\" y=\"3.5\" width=\"13\" height=\"17\" rx=\"1.5\"></rect><circle cx=\"12\" cy=\"11\" r=\"3.3\"></circle><path d=\"M8.7 11h6.6\"></path><path d=\"M9 16.5h6\"></path>","people":"<circle cx=\"9\" cy=\"9\" r=\"3\"></circle><path d=\"M3.5 18.5c.8-2.8 3-4.3 5.5-4.3s4.7 1.5 5.5 4.3\"></path><circle cx=\"16.5\" cy=\"9.5\" r=\"2.5\"></circle><path d=\"M16 14.3c2.2.1 3.9 1.5 4.5 4.2\"></path>","phone":"<rect x=\"6.5\" y=\"2.5\" width=\"11\" height=\"19\" rx=\"2.5\"/><path d=\"M10.5 18.5h3\"/>","pin":"<path d=\"M12 21s6.5-6.3 6.5-11A6.5 6.5 0 0 0 5.5 10c0 4.7 6.5 11 6.5 11Z\"></path><circle cx=\"12\" cy=\"10\" r=\"2.3\"></circle>","plane":"<path d=\"M10.5 13.5 4 11l1.5-1.5 7 1L17 6c1-1 2.6-1.3 3-.9.4.4.1 2-.9 3l-4.5 4.5 1 7L14 21l-2.5-6.5-3 3V20L7 21l-1-3-3-1 1-1.5h2.5Z\"></path>","plus":"<path d=\"M12 5v14\"></path><path d=\"M5 12h14\"></path>","pool":"<path d=\"M3 17c1.5 0 1.5-1.2 3-1.2s1.5 1.2 3 1.2 1.5-1.2 3-1.2 1.5 1.2 3 1.2 1.5-1.2 3-1.2 1.5 1.2 3 1.2\"></path><path d=\"M8 14V6a2 2 0 0 1 4 0\"></path><path d=\"M14 14V6a2 2 0 0 1 4 0\"></path><path d=\"M8 9h6\"></path>","refresh":"<path d=\"M19.5 12a7.5 7.5 0 1 1-2.2-5.3\"></path><path d=\"M19.5 4.5v4h-4\"></path>","room-service":"<path d=\"M4 17.5h16\"></path><path d=\"M5.5 17.5a6.5 6.5 0 0 1 13 0\"></path><path d=\"M12 9V7.5\"></path><path d=\"M10.5 7.5h3\"></path>","search":"<circle cx=\"11\" cy=\"11\" r=\"6.5\"></circle><path d=\"M16 16l4.5 4.5\"></path>","share":"<path d=\"M12 15V4.5\"></path><path d=\"m8 8.5 4-4 4 4\"></path><path d=\"M5.5 12.5v6h13v-6\"></path>","shield":"<path d=\"M12 3.5 19 6v5.5c0 4.3-3 7.8-7 9-4-1.2-7-4.7-7-9V6Z\"></path><path d=\"m9 12 2 2 4-4\"></path>","ship":"<path d=\"M3.5 13h17l-2.2 4.5H5.7Z\"></path><path d=\"M7 13V9.5h10V13\"></path><path d=\"M10.5 9.5v-3h3v3\"></path><path d=\"M3 20.5c1.5 0 1.5-1 3-1s1.5 1 3 1 1.5-1 3-1 1.5 1 3 1 1.5-1 3-1 1.5 1 3 1\"></path>","sidebar":"<rect x=\"3.5\" y=\"4.5\" width=\"17\" height=\"15\" rx=\"2.5\"></rect><path d=\"M9.5 4.5v15\"></path>","sign-out":"<path d=\"M14 4.5h4.5a1.5 1.5 0 0 1 1.5 1.5v12a1.5 1.5 0 0 1-1.5 1.5H14\"></path><path d=\"M10 16.5 5.5 12 10 7.5\"></path><path d=\"M5.5 12H15\"></path>","sliders":"<path d=\"M4 7h10\"></path><path d=\"M18 7h2\"></path><circle cx=\"16\" cy=\"7\" r=\"2\"></circle><path d=\"M4 17h2\"></path><path d=\"M10 17h10\"></path><circle cx=\"8\" cy=\"17\" r=\"2\"></circle>","spa":"<path d=\"M12 20c-4.5 0-8-2.8-8.5-7 2.8 0 5.6 1.2 8.5 4.2 2.9-3 5.7-4.2 8.5-4.2-.5 4.2-4 7-8.5 7Z\"></path><path d=\"M12 17.2c-1.8-2.4-2.5-5-1.9-8C10.6 7 11.2 5.4 12 4c.8 1.4 1.4 3 1.9 5.2.6 3-.1 5.6-1.9 8Z\"></path>","sparkle":"<path d=\"M12 3.5c.6 3.9 2.6 5.9 6.5 6.5-3.9.6-5.9 2.6-6.5 6.5-.6-3.9-2.6-5.9-6.5-6.5 3.9-.6 5.9-2.6 6.5-6.5Z\"></path><path d=\"M18.5 15.5c.3 1.6 1.1 2.4 2.5 2.7-1.4.3-2.2 1.1-2.5 2.6-.3-1.5-1.1-2.3-2.5-2.6 1.4-.3 2.2-1.1 2.5-2.7Z\"></path>","star":"<path d=\"m12 4 2.4 5 5.4.6-4 3.7 1.1 5.4L12 16l-4.9 2.7 1.1-5.4-4-3.7 5.4-.6Z\"></path>","suitcase":"<rect x=\"4\" y=\"7\" width=\"16\" height=\"12\" rx=\"1.5\"></rect><path d=\"M9 7V5h6v2\"></path><path d=\"M4 12h16\"></path>","sun":"<circle cx=\"12\" cy=\"12\" r=\"4\"></circle><path d=\"M12 2.5v2\"></path><path d=\"M12 19.5v2\"></path><path d=\"M2.5 12h2\"></path><path d=\"M19.5 12h2\"></path><path d=\"m5.3 5.3 1.4 1.4\"></path><path d=\"m17.3 17.3 1.4 1.4\"></path><path d=\"m5.3 18.7 1.4-1.4\"></path><path d=\"m17.3 6.7 1.4-1.4\"></path>","swap":"<path d=\"M7 7h11l-3-3\"></path><path d=\"M17 17H6l3 3\"></path>","tag":"<path d=\"M3.5 12.2V4.5a1 1 0 0 1 1-1h7.7l8.3 8.3a1 1 0 0 1 0 1.4l-7.3 7.3a1 1 0 0 1-1.4 0Z\"></path><circle cx=\"8\" cy=\"8\" r=\"1.4\"></circle>","trash":"<path d=\"M4.5 6.5h15\"></path><path d=\"M9.5 6.5V4.5h5v2\"></path><path d=\"M6.5 6.5l1 13h9l1-13\"></path>","user":"<circle cx=\"12\" cy=\"8.5\" r=\"3.5\"></circle><path d=\"M5 19.5c1.2-3.3 4-5 7-5s5.8 1.7 7 5\"></path>","wallet":"<rect x=\"3.5\" y=\"6\" width=\"17\" height=\"13\" rx=\"2.5\"></rect><path d=\"M3.5 10h17\"></path><path d=\"M6 6V5a1.5 1.5 0 0 1 1.5-1.5h9A1.5 1.5 0 0 1 18 5v1\"></path>","waves":"<path d=\"M3 9c1.5 0 1.5-1.5 3-1.5S7.5 9 9 9s1.5-1.5 3-1.5S13.5 9 15 9s1.5-1.5 3-1.5S19.5 9 21 9\"></path><path d=\"M3 15c1.5 0 1.5-1.5 3-1.5S7.5 15 9 15s1.5-1.5 3-1.5S13.5 15 15 15s1.5-1.5 3-1.5S19.5 15 21 15\"></path>","wifi":"<path d=\"M3 9a13 13 0 0 1 18 0\"></path><path d=\"M6.2 12.5a8.5 8.5 0 0 1 11.6 0\"></path><path d=\"M9.3 15.8a4 4 0 0 1 5.4 0\"></path><circle cx=\"12\" cy=\"19\" r=\".9\"></circle>","wrench":"<path d=\"M14.5 4a5 5 0 0 0-5.6 6.6L3.8 15.7a1.8 1.8 0 0 0 2.5 2.5l5.1-5.1A5 5 0 0 0 18 7.5l-3 3-2.5-.5-.5-2.5 3-3a5 5 0 0 0-.5-.5Z\"></path>","x-circle":"<circle cx=\"12\" cy=\"12\" r=\"8.5\"></circle><path d=\"m9 9 6 6\"></path><path d=\"m15 9-6 6\"></path>","bolt":"<path d=\"M13 3 5 13.5h6L10.5 21 19 10.5h-6L13 3Z\"/>","captions":"<rect x=\"3\" y=\"5\" width=\"18\" height=\"14\" rx=\"3\"/><path d=\"M10.5 10.3a2.2 2.2 0 1 0 0 3.4M17 10.3a2.2 2.2 0 1 0 0 3.4\"/>","command":"<path d=\"M9 9V6.5A2.5 2.5 0 1 0 6.5 9H9Zm0 0h6m-6 0v6m6-6V6.5A2.5 2.5 0 1 1 17.5 9H15Zm0 0v6m0 0h-6m6 0v2.5a2.5 2.5 0 1 0 2.5-2.5H15Zm-6 0v2.5A2.5 2.5 0 1 1 6.5 15H9Z\"/>","compare":"<rect x=\"3.5\" y=\"4.5\" width=\"17\" height=\"15\" rx=\"2.5\"/><path d=\"M12 2.5v19\"/><path d=\"m8.5 10.5-2 1.5 2 1.5M15.5 10.5l2 1.5-2 1.5\"/>","export":"<path d=\"M12 4.5v11M7.5 11 12 15.5 16.5 11\"/><path d=\"M4.5 15v2.5a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2V15\"/>","eye-off":"<path d=\"M3.5 3.5l17 17M10.6 6.1A9.8 9.8 0 0 1 12 6c5 0 8.5 4.5 9.2 6-.3.7-1.2 2-2.6 3.3M6.5 7.6C4.6 8.9 3.3 10.8 2.8 12c.7 1.5 4.2 6 9.2 6a9.6 9.6 0 0 0 4.2-1\"/><path d=\"M9.9 9.9a3 3 0 0 0 4.2 4.2\"/>","film":"<rect x=\"3.5\" y=\"4.5\" width=\"17\" height=\"15\" rx=\"2.5\"/><path d=\"M7.5 4.5v15M16.5 4.5v15M3.5 9.5h4M3.5 14.5h4M16.5 9.5h4M16.5 14.5h4\"/>","folder":"<path d=\"M3.5 7.5a2 2 0 0 1 2-2h4l2 2.5h7a2 2 0 0 1 2 2v7.5a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2Z\"/>","gauge":"<path d=\"M4.2 17a8.5 8.5 0 1 1 15.6 0\"/><path d=\"m12 13 3.8-3.8\"/><circle cx=\"12\" cy=\"13\" r=\"1.3\"/>","history":"<path d=\"M4 12a8 8 0 1 0 2.4-5.7L4 8.7\"/><path d=\"M4 4.5v4.2h4.2M12 8v4.5l3 1.8\"/>","home":"<path d=\"M4 10.5 12 4l8 6.5V19a1.5 1.5 0 0 1-1.5 1.5H15v-5.5H9v5.5H5.5A1.5 1.5 0 0 1 4 19Z\"/>","image-frame":"<rect x=\"3.5\" y=\"4.5\" width=\"17\" height=\"15\" rx=\"2.5\"/><circle cx=\"9\" cy=\"10\" r=\"1.8\"/><path d=\"m4.5 18 5.5-5 3.5 3 2.5-2 4 3.5\"/>","keyboard":"<rect x=\"2.5\" y=\"6\" width=\"19\" height=\"12\" rx=\"2.5\"/><path d=\"M6 10h.01M9.5 10h.01M13 10h.01M16.5 10h.01M8 14.5h8\"/>","list":"<path d=\"M9 6.5h11M9 12h11M9 17.5h11\"/><circle cx=\"4.8\" cy=\"6.5\" r=\".9\"/><circle cx=\"4.8\" cy=\"12\" r=\".9\"/><circle cx=\"4.8\" cy=\"17.5\" r=\".9\"/>","music":"<path d=\"M9 18V6.5l11-2v11\"/><circle cx=\"6.5\" cy=\"18\" r=\"2.5\"/><circle cx=\"17.5\" cy=\"15.5\" r=\"2.5\"/>","mute":"<path d=\"M4.5 9.5h3l4.5-4v13l-4.5-4h-3a1 1 0 0 1-1-1v-3a1 1 0 0 1 1-1Z\"/><path d=\"m16 9.5 5 5M21 9.5l-5 5\"/>","nodes":"<rect x=\"3\" y=\"4\" width=\"6.5\" height=\"5\" rx=\"1.5\"/><rect x=\"14.5\" y=\"15\" width=\"6.5\" height=\"5\" rx=\"1.5\"/><path d=\"M9.5 6.5h3a2 2 0 0 1 2 2v5a2 2 0 0 0 2 2\"/>","palette":"<path d=\"M12 3.5a8.5 8.5 0 0 0 0 17c1.1 0 1.7-.8 1.7-1.6 0-.9-.7-1.3-.7-2.2 0-1 .8-1.7 1.8-1.7H17a3.5 3.5 0 0 0 3.5-3.5c0-4.4-3.8-8-8.5-8Z\"/><circle cx=\"7.8\" cy=\"11\" r=\".9\"/><circle cx=\"10.5\" cy=\"7.5\" r=\".9\"/><circle cx=\"15\" cy=\"8\" r=\".9\"/>","pause":"<rect x=\"6.5\" y=\"5\" width=\"3.6\" height=\"14\" rx=\"1.2\"/><rect x=\"13.9\" y=\"5\" width=\"3.6\" height=\"14\" rx=\"1.2\"/>","play":"<path d=\"M7.5 5.2v13.6c0 .8.9 1.3 1.6.9l10.6-6.8c.6-.4.6-1.3 0-1.7L9.1 4.3c-.7-.4-1.6.1-1.6.9Z\"/>","quote":"<path d=\"M9.5 7.5H6a1.5 1.5 0 0 0-1.5 1.5v3A1.5 1.5 0 0 0 6 13.5h3v1a3 3 0 0 1-3 3M19.5 7.5H16a1.5 1.5 0 0 0-1.5 1.5v3a1.5 1.5 0 0 0 1.5 1.5h3v1a3 3 0 0 1-3 3\"/>","redo":"<path d=\"m15 14 4.5-4.5L15 5\"/><path d=\"M19.5 9.5h-9a5.5 5.5 0 0 0 0 11H13\"/>","scissors":"<circle cx=\"6.5\" cy=\"7\" r=\"2.6\"/><circle cx=\"6.5\" cy=\"17\" r=\"2.6\"/><path d=\"M8.6 8.6 19 17.5M8.6 15.4 19 6.5\"/>","skip-back":"<path d=\"M18 6.5v11L10 12l8-5.5Z\"/><path d=\"M6.5 6v12\"/>","skip-forward":"<path d=\"M6 6.5v11l8-5.5-8-5.5Z\"/><path d=\"M17.5 6v12\"/>","split":"<path d=\"M12 3.5v17\"/><path d=\"M4 7.5h5v9H4zM15 7.5h5v9h-5z\"/>","stack":"<path d=\"m12 4 8.5 4.5L12 13 3.5 8.5 12 4Z\"/><path d=\"m3.5 12.5 8.5 4.5 8.5-4.5M3.5 16.5 12 21l8.5-4.5\"/>","sun-moon":"<circle cx=\"12\" cy=\"12\" r=\"4\"/><path d=\"M12 2.5v2M12 19.5v2M4.6 4.6l1.4 1.4M18 18l1.4 1.4M2.5 12h2M19.5 12h2M4.6 19.4 6 18M18 6l1.4-1.4\"/>","template":"<rect x=\"3.5\" y=\"4\" width=\"17\" height=\"16\" rx=\"2.5\"/><path d=\"M3.5 9h17M9.5 9v11\"/>","text":"<path d=\"M5 6.5V5h14v1.5M12 5v14M9 19h6\"/>","timeline":"<rect x=\"3\" y=\"5\" width=\"11\" height=\"4\" rx=\"1.3\"/><rect x=\"8\" y=\"10.5\" width=\"13\" height=\"4\" rx=\"1.3\"/><rect x=\"3\" y=\"16\" width=\"8\" height=\"3.5\" rx=\"1.3\"/>","undo":"<path d=\"M9 14 4.5 9.5 9 5\"/><path d=\"M4.5 9.5h9a5.5 5.5 0 0 1 0 11H11\"/>","upload":"<path d=\"M12 15.5V4.5M7.5 9 12 4.5 16.5 9\"/><path d=\"M4.5 15v2.5a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2V15\"/>","volume":"<path d=\"M4.5 9.5h3l4.5-4v13l-4.5-4h-3a1 1 0 0 1-1-1v-3a1 1 0 0 1 1-1Z\"/><path d=\"M15.5 9a4.2 4.2 0 0 1 0 6M18.2 6.5a7.8 7.8 0 0 1 0 11\"/>","wand":"<path d=\"m4 20 11-11M13.5 7.5l3 3\"/><path d=\"M18 3.5v3M16.5 5h3M20 9.5v2M19 10.5h2M9.5 3.5v2M8.5 4.5h2\"/>","waveform":"<path d=\"M3.5 12h1.5M7 8.5v7M10.5 5v14M14 8v8M17.5 10v4M20.5 12h0\"/>","zoom-in":"<circle cx=\"10.5\" cy=\"10.5\" r=\"6.5\"/><path d=\"m20 20-4.8-4.8M10.5 8v5M8 10.5h5\"/>","zoom-out":"<circle cx=\"10.5\" cy=\"10.5\" r=\"6.5\"/><path d=\"m20 20-4.8-4.8M8 10.5h5\"/>","alert":"<path d=\"M12 4 21 19.5H3Z\"/><path d=\"M12 10v4M12 17h.01\"/>","moon":"<path d=\"M20 14.2A8.5 8.5 0 1 1 9.8 4a7.5 7.5 0 0 0 10.2 10.2Z\"/>","bed-fill":"<path d=\"M2.5 6.5a1 1 0 0 1 2 0V13h7V9.5c0-.6.4-1 1-1h5.5a3.5 3.5 0 0 1 3.5 3.5v7a1 1 0 0 1-2 0v-2h-15v2a1 1 0 0 1-2 0Z\"></path><circle cx=\"7.5\" cy=\"10\" r=\"2\"></circle>","check-circle-fill":"<path fill-rule=\"evenodd\" d=\"M12 2.5a9.5 9.5 0 1 1 0 19 9.5 9.5 0 0 1 0-19Zm4.3 6.3a.9.9 0 0 0-1.3 0l-4.3 4.6-1.8-1.8a.9.9 0 1 0-1.3 1.3l2.5 2.4c.4.4 1 .4 1.3 0l5-5.3c.3-.4.3-.9-.1-1.2Z\"></path>","compass-fill":"<path fill-rule=\"evenodd\" d=\"M12 2.4a9.6 9.6 0 1 1 0 19.2 9.6 9.6 0 0 1 0-19.2Zm4.1 5.5-5.6 2.6-2.6 5.6 5.6-2.6Z\"></path>","heart-fill":"<path d=\"M12 20.3S3.5 15.5 3.5 9.3A4.6 4.6 0 0 1 12 6.8a4.6 4.6 0 0 1 8.5 2.5c0 6.2-8.5 11-8.5 11Z\"></path>","home-fill":"<path d=\"M12 3.1 2.8 10.4a.9.9 0 0 0 .6 1.6H5v7.6c0 .8.6 1.4 1.4 1.4h3.8v-5.6h3.6V21h3.8c.8 0 1.4-.6 1.4-1.4V12h1.6a.9.9 0 0 0 .6-1.6Z\"></path>","map-fill":"<path d=\"M8.6 3.6 3.9 5.4a1.4 1.4 0 0 0-.9 1.3v12.6c0 .7.7 1.2 1.3.9l4.3-1.6Z\"></path><path d=\"M10.2 3.6v15l4.6 2V5.6Z\"></path><path d=\"M16.4 5.6v15l4.7-1.8c.5-.2.9-.7.9-1.3V4.9c0-.7-.7-1.2-1.3-.9Z\"></path>","star-fill":"<path d=\"m12 3.6 2.5 5.2 5.6.6-4.2 3.8 1.2 5.6L12 16l-5.1 2.8 1.2-5.6L3.9 9.4l5.6-.6Z\"></path>","user-fill":"<circle cx=\"12\" cy=\"7.6\" r=\"4.1\"></circle><path d=\"M3.9 20c.7-4 4.1-6.6 8.1-6.6s7.4 2.6 8.1 6.6c.1.6-.4 1.1-1 1.1H4.9c-.6 0-1.1-.5-1-1.1Z\"></path>"};
var FILLED = {"bed-fill":1,"check-circle-fill":1,"compass-fill":1,"heart-fill":1,"home-fill":1,"map-fill":1,"star-fill":1,"user-fill":1};
var TINTS = ["blue","red","green","orange","purple","teal","violet","gray"];
var TYPING_PAUSE_MS = 250;
// ---- 00-core.js
// Shared helpers for the sheen elements. Every element:
// - draws in the light DOM, so sheen.css styles it and pages can restyle it;
// - takes all of its words from attributes (already translated); it never renders text of its own;
// - mirrors for dir="rtl" (positions use inset-inline-start, keys follow the reading direction);
// - follows light/dark through the sheen tokens and stops motion under prefers-reduced-motion.
var VERSION = '0.17.1';

function define(tag, cls) {
  if (!window.customElements.get(tag)) window.customElements.define(tag, cls);
}

function emit(el, type, detail) {
  return el.dispatchEvent(new CustomEvent(type, { detail: detail, bubbles: true, cancelable: true }));
}

function h(tag, attrs) {
  var e = document.createElement(tag);
  if (attrs) {
    for (var k in attrs) {
      if (!Object.prototype.hasOwnProperty.call(attrs, k) || attrs[k] == null || attrs[k] === false) continue;
      if (k === 'text') e.textContent = attrs[k];
      else if (k.slice(0, 2) === 'on' && typeof attrs[k] === 'function') e.addEventListener(k.slice(2), attrs[k]);
      else e.setAttribute(k, attrs[k] === true ? '' : attrs[k]);
    }
  }
  for (var i = 2; i < arguments.length; i++) {
    var c = arguments[i];
    if (c == null || c === false) continue;
    e.appendChild(typeof c === 'string' ? document.createTextNode(c) : c);
  }
  return e;
}

// A sheen glyph (the Flutter sheen icons plus the media glyphs) as an inline SVG. Decorative unless label is given.
// A Flutter sheen filled icon ("check-circle-fill") is filled with the text colour instead of stroked.
// A name it doesn't have throws, so a script that asks for one learns at once; an element draws with glyphOrNone().
function hasGlyph(name) { return Object.prototype.hasOwnProperty.call(GLYPHS, name); }
function glyph(name, size, label) {
  if (!hasGlyph(name)) throw new Error('Unknown sheen glyph "' + name + '"');
  return glyphSvg(GLYPHS[name], FILLED[name], size, label);
}
function glyphSvg(body, filled, size, label) {
  var t = document.createElement('template');
  t.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" ' + (filled ? 'fill="currentColor" stroke="none">'
    : 'fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">') + body + '</svg>';
  var svg = t.content.firstChild;
  var s = String(size || 20);
  svg.setAttribute('width', s);
  svg.setAttribute('height', s);
  svg.setAttribute('class', 'sheen-glyph');
  svg.setAttribute('focusable', 'false');
  if (label) { svg.setAttribute('role', 'img'); svg.setAttribute('aria-label', label); }
  else svg.setAttribute('aria-hidden', 'true');
  return svg;
}

// The glyph an element draws for a name the page gave it (0.17.1). A name the kit doesn't have costs the page that icon and
// nothing else: the element gets null, draws the rest, and the console gets the name once. A button that shows the icon
// alone puts glyphPlace() there, an empty svg of the icon's size, so it stands in line with the buttons beside it.
var missedGlyphs = [];
function glyphOrNone(name, size, label) {
  if (hasGlyph(name)) return glyph(name, size, label);
  name = String(name);
  if (missedGlyphs.indexOf(name) < 0) {
    missedGlyphs.push(name);
    console.error('sheen-web has no glyph "' + name + '", so it is left out. sheenElements.glyphNames() lists them all.');
  }
  return null;
}
function glyphPlace(size) { return glyphSvg('', false, size); }

// A shortcut as key caps (0.16.0). A string is one cap ("Enter", "?"). A list is keys pressed together or one after the
// other, each in its own cap with a plus between them: ["G", "H"] reads "G + H" (.sheen-keys.sheen-plus).
function keyCaps(shortcut) {
  if (!Array.isArray(shortcut)) return h('kbd', { class: 'sheen-kbd', text: shortcut });
  var group = h('span', { class: 'sheen-keys sheen-plus' });
  shortcut.forEach(function (k) { group.appendChild(h('kbd', { class: 'sheen-kbd', text: k })); });
  return group;
}

// A shortcut as aria-keyshortcuts reads it (0.16.0): one key, or modifiers joined to one key with "+" (Ctrl K is
// "Control+K"). ARIA has no way to name two keys that are not modifiers: "G+B" says both at once and "G B" two shortcuts,
// G or B. Such a list gets no aria-keyshortcuts (null); its caps say it in the item's own words.
var ARIA_MODIFIERS = { Ctrl: 'Control', Control: 'Control', Shift: 'Shift', Alt: 'Alt', Option: 'Alt', Cmd: 'Meta', '⌘': 'Meta', Meta: 'Meta' };
function keyNames(shortcut) {
  if (!Array.isArray(shortcut)) return shortcut;
  var mods = shortcut.slice(0, -1);
  if (!mods.every(function (k) { return Object.prototype.hasOwnProperty.call(ARIA_MODIFIERS, k); })) return null;
  return mods.map(function (k) { return ARIA_MODIFIERS[k]; }).concat(shortcut.slice(-1)).join('+');
}

// A country's flag (0.16.0): the .sheen-flag image of an ISO 3166-1 alpha-2 code ("gb", "ae"), decorative.
function flag(code) {
  return h('span', { class: 'sheen-flag sheen-flag-' + String(code).toLowerCase(), 'aria-hidden': 'true' });
}

// Ctrl K, or ⌘K on a Mac (0.16.0). A Latin letter names the K wherever a layout puts it (Dvorak, Colemak), and another
// Latin letter is that letter's shortcut (Dvorak's T on the K's place opens a tab). A key of another script (an Arabic or
// Russian layout) counts by its place on the keyboard, KeyK; a keyboard that sends no place (some remote desktops and
// virtual keyboards) by the key code. Shift and Alt make it another shortcut.
function isCommandKey(e) {
  if (!(e.ctrlKey || e.metaKey) || e.altKey || e.shiftKey) return false;
  if (typeof e.key === 'string' && /^[a-z]$/i.test(e.key)) return e.key === 'k' || e.key === 'K';
  if (e.code && e.code !== 'Unidentified') return e.code === 'KeyK';
  return e.keyCode === 75;
}

// An SVG element with its attributes (0.11.0).
function svgEl(tag, attrs) {
  var e = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (var k in attrs) if (Object.prototype.hasOwnProperty.call(attrs, k)) e.setAttribute(k, String(attrs[k]));
  return e;
}

// The nearest lang, the element's own or an ancestor's, when Intl knows it; else undefined, the browser's own.
function nearestLang(el) {
  var holder = el.closest('[lang]'), lang = holder ? holder.getAttribute('lang') : '';
  try { new Intl.DateTimeFormat(lang || undefined); return lang || undefined; } catch (e) { return undefined; }
}

function isRtl(el) {
  var holder = el.closest('[dir]');
  return (holder ? holder.getAttribute('dir') : document.documentElement.getAttribute('dir')) === 'rtl';
}

// Places a fixed (or top-layer) box under an anchor's rectangle: lined up with the anchor's start edge (read from the
// box's own direction), or from 0.12.0 its end edge when the box has the class sheen-menu-end, on the other edge
// when that would leave the screen, and above the anchor when it doesn't fit below
// and there is more room above. A box with auto width shrinks to the room between its left and the screen's end, so it
// is measured at 0,0 first, where nothing narrows it. Returns { flip, up } for the caller's classes.
function placeUnder(box, a) {
  var rtl = isRtl(box), s = box.style, gap = 6, w = window.innerWidth, h = window.innerHeight;
  s.position = 'fixed'; s.margin = '0'; s.right = 'auto'; s.bottom = 'auto'; s.left = '0px'; s.top = '0px';
  var r = box.getBoundingClientRect(), width = r.right - r.left, height = r.bottom - r.top;
  // The anchor's right edge: its start edge in Arabic, its end edge in English.
  var atRight = rtl !== box.classList.contains('sheen-menu-end');
  var left = atRight ? a.right - width : a.left;
  var flip = left < 0 || left + width > w;
  if (flip) left = atRight ? a.left : a.right - width;
  // Wider than the room on either side (a phone): it keeps to the screen, and from 0.8.0 the minimum gap
  // (--sheen-space-min) from its edges where the screen has that much room to spare, so it never sits flush against one.
  var room = Math.max(0, w - width);
  if (left < 0 || left > room) {
    var edge = Math.min(parseFloat(cssVar(document.documentElement, '--sheen-space-min', '0')) || 0, room / 2);
    left = clamp(left, edge, room - edge);
  }
  var up = a.bottom + gap + height > h && a.top > h - a.bottom;
  s.left = left + 'px';
  s.top = (up ? Math.max(0, a.top - height - gap) : a.bottom + gap) + 'px';
  return { flip: flip, up: up };
}

// A popup opened from an anchor (0.8.0): a menu, a select's list, a calendar. popup(box, anchor, host, gone) shows box in
// the top layer (popover) where the API exists, else fixed, so no scrolling box, glass box or sticky cell cuts it off, and
// places it under anchor (placeUnder), marking it sheen-menu-flip when it lines up with the anchor's other edge and
// sheen-menu-up when it opens upward. It follows the anchor on any scroll but its own and on resize, and calls gone() on a
// press outside host, or once the anchor has wholly left the box that scrolled (or the screen). Returns { place, stop }:
// place() places it again; stop() takes it out of the top layer, hides it and drops the listeners.
function popup(box, anchor, host, gone) {
  function place() {
    box.classList.remove('sheen-menu-flip', 'sheen-menu-up');
    var at = placeUnder(box, anchor.getBoundingClientRect());
    box.classList.toggle('sheen-menu-flip', at.flip);
    box.classList.toggle('sheen-menu-up', at.up);
  }
  // Whether the anchor has wholly left this box.
  function outside(r) {
    var b = anchor.getBoundingClientRect();
    return b.bottom <= r.top || b.top >= r.bottom || b.right <= r.left || b.left >= r.right;
  }
  function onPress(e) { if (!host.contains(e.target)) gone(); }
  function onScroll(e) {
    var t = e.target;
    if (t && t.nodeType === 1 && box.contains(t)) return;
    if (outside(t && t.nodeType === 1 && t.contains(anchor) ? t.getBoundingClientRect() : { left: 0, top: 0, right: window.innerWidth, bottom: window.innerHeight })) return gone();
    place();
  }
  function stop() {
    // A removed box has already left the top layer, and hiding it again would throw.
    if (box.hasAttribute('popover') && box.isConnected && !box.hidden) box.hidePopover();
    box.hidden = true;
    document.removeEventListener('pointerdown', onPress, true);
    window.removeEventListener('scroll', onScroll, true);
    window.removeEventListener('resize', place);
  }
  box.hidden = false;
  if (typeof box.showPopover === 'function') { box.setAttribute('popover', 'manual'); box.showPopover(); }
  place();
  document.addEventListener('pointerdown', onPress, true);
  window.addEventListener('scroll', onScroll, true);
  window.addEventListener('resize', place);
  // The popup and its anchor can change size while it is open (a field whose chips wrap, a list a search shortens, a
  // month with one more week): it is placed again each time, so it never covers the field or floats away from it.
  var sized = window.ResizeObserver ? new window.ResizeObserver(function () { place(); }) : null;
  if (sized) { sized.observe(box); sized.observe(anchor); }
  var drop = stop;
  stop = function () { if (sized) sized.disconnect(); drop(); };
  return { place: place, stop: stop };
}

// The ids that name a field from its <label>s (0.8.0). A label apart from the field names it whole. A label around the
// field names it by its children outside the field (its words, a hint under it): the whole label would read the field's
// value and an open popup into the name (Chromium does). A label around the field with bare words only names it whole.
// Labels and parts without an id get one.
function labelIds(labels, field) {
  var ids = [];
  Array.prototype.forEach.call(labels || [], function (l) {
    var parts = l.contains(field) ? Array.prototype.filter.call(l.children, function (c) { return !c.contains(field); }) : [];
    (parts.length ? parts : [l]).forEach(function (p) { ids.push(p.id || (p.id = uid('sheen-label'))); });
  });
  return ids;
}

function reducedMotion() {
  return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
}

function clamp(v, lo, hi) { return Math.min(hi, Math.max(lo, v)); }

var uidCount = 0;
function uid(prefix) { uidCount += 1; return (prefix || 'sheen') + '-' + uidCount; }

// 75 → "1:15", 3725 → "1:02:05"; tenths with precise=true ("1:15.4").
function fmtTime(sec, precise) {
  if (!isFinite(sec) || sec < 0) sec = 0;
  var whole = Math.floor(sec), hrs = Math.floor(whole / 3600), mins = Math.floor((whole % 3600) / 60), s = whole % 60;
  var out = (hrs ? hrs + ':' + String(mins).padStart(2, '0') : String(mins)) + ':' + String(s).padStart(2, '0');
  if (precise) out += '.' + Math.floor((sec - whole) * 10);
  return out;
}

// "Photo @n of @all" style templates: fill('@n of @all', {n: 2, all: 5}).
function fill(template, values) {
  return String(template || '').replace(/@(\w+)/g, function (m, k) { return values[k] != null ? values[k] : m; });
}

// Arrow keys along the reading direction: +1 forward, -1 back, 0 otherwise.
function arrowStep(e, el) {
  var fwd = isRtl(el) ? 'ArrowLeft' : 'ArrowRight', back = isRtl(el) ? 'ArrowRight' : 'ArrowLeft';
  if (e.key === fwd || e.key === 'ArrowUp') return 1;
  if (e.key === back || e.key === 'ArrowDown') return -1;
  return 0;
}

// The fraction (0..1) of a pointer along an element, from its inline start.
function pointerFraction(e, el) {
  var r = el.getBoundingClientRect();
  if (!r.width) return 0;
  var f = (e.clientX - r.left) / r.width;
  return clamp(isRtl(el) ? 1 - f : f, 0, 1);
}

function cssVar(el, name, fallback) {
  var v = window.getComputedStyle(el).getPropertyValue(name).trim();
  return v || fallback;
}

// The sidebar as a drawer under 760px (0.7.1): a .sheen-nav-button inside a .sheen-sidebar-shell opens the .sheen-sidebar
// its aria-controls names, by data-nav-open on the shell, and puts focus on its first link. Esc, a press outside the
// drawer or on one of its links, or the button again closes it, and focus goes back to the button. While it is open the
// rest of the shell is inert, so Tab stays in it. The CSS makes a drawer only of a shell that holds its button and hides
// a closed drawer and the button above 760px; growing past 760px closes it. sheen.js and the elements carry this same
// code: whichever loads first marks <html data-sheen-drawer> and sets it up, the other finds it marked and adds nothing.
(function () {
  if (typeof document === 'undefined') return;
  var root = document.documentElement;
  if (root.hasAttribute('data-sheen-drawer')) return;
  root.setAttribute('data-sheen-drawer', '');
  var narrow = window.matchMedia ? window.matchMedia('(max-width:760px)') : null, open = null;
  function drawer(button) {
    var side = document.getElementById(button.getAttribute('aria-controls') || ''), shell = side && side.closest('.sheen-sidebar-shell');
    return shell && shell.contains(button) ? { button: button, side: side, shell: shell } : null;
  }
  function set(d, on, quiet) {
    d.shell.toggleAttribute('data-nav-open', on);
    d.button.setAttribute('aria-expanded', on ? 'true' : 'false');
    var page = d.shell.querySelector('.sheen-app-main');
    if (page) page.toggleAttribute('inert', on);
    open = on ? d : null;
    if (quiet) return;
    if (on) (d.side.querySelector('a[href],button:not([disabled]),[tabindex]:not([tabindex="-1"])') || d.side).focus();
    else d.button.focus();
  }
  document.addEventListener('click', function (e) {
    var t = e.target, b = t && t.nodeType === 1 && t.closest('.sheen-nav-button');
    if (b) { var d = drawer(b); if (d) set(d, !d.shell.hasAttribute('data-nav-open')); return; }
    if (open && (!open.side.contains(t) || (t.nodeType === 1 && t.closest('a[href]')))) set(open, false);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && open && !e.defaultPrevented) { e.preventDefault(); set(open, false); }
  });
  if (narrow) {
    var grown = function () { if (!narrow.matches && open) set(open, false, true); };
    if (narrow.addEventListener) narrow.addEventListener('change', grown); else if (narrow.addListener) narrow.addListener(grown);
  }
})();

// Keyboard navigation (0.7.0): Tab or Shift+Tab marks <html data-sheen-keyboard>, and only then do buttons, links, tabs
// and menu items draw their thin focus ring; the next press clears it. Esc, Enter, letters and arrows never set it, so
// closing a panel with Esc or typing in a field brings no ring back. A text field never draws one: its caret shows focus.
// The page is marked <html data-sheen-focus> by whichever of sheen.js and the elements loads first (the other finds it
// marked and adds nothing); a page with neither script keeps the browser's own :focus-visible rings.
(function () {
  if (typeof document === 'undefined') return;
  var root = document.documentElement;
  if (root.hasAttribute('data-sheen-focus')) return;
  root.setAttribute('data-sheen-focus', '');
  document.addEventListener('keydown', function (e) { if (e.key === 'Tab') root.setAttribute('data-sheen-keyboard', ''); }, true);
  document.addEventListener('pointerdown', function () { root.removeAttribute('data-sheen-keyboard'); }, true);
})();

// ---- 05-typing.js
// Typing that asks something (0.17.0): a search box, a lookup, a field whose value a server answers. One pause and one way
// with input methods for them all. This file is also the module dist/sheen-typing.mjs (build.mjs), for a page's own code
// and its tests:
//   import { TYPING_PAUSE_MS, searchAsYouType } from '@marzipane/sheen-web/dist/sheen-typing.mjs';
// TYPING_PAUSE_MS: how long the typing pauses before it asks, tokens.json's time.typingPause (--sheen-time-typing-pause).

// An element's own pause: its delay attribute in ms, or the default when it has none or a wrong one.
function typingPause(el) {
  var d = parseFloat(el.getAttribute('delay'));
  return isFinite(d) && d >= 0 ? d : TYPING_PAUSE_MS;
}

// Whether a keydown belongs to an input method: Enter there ends the word and asks for nothing.
function ofInputMethod(e) { return e.isComposing || e.keyCode === 229; }

// Calls typed() after each change a person makes in the field. While an input method composes a word nothing is called; the
// finished word is one change. A script that changes or moves the field in the middle of a word ends it with no
// compositionend; leaving the field, or a key of no input method, shows that it is over. Returns a function that stops it.
function whenTyped(field, typed) {
  var composing = false;
  function onStart() { composing = true; }
  function onEnd() { composing = false; typed(); }
  function onInput(e) { if (!composing && !e.isComposing) typed(); }
  function onOver(e) { if (composing && !ofInputMethod(e)) onEnd(); }
  field.addEventListener('compositionstart', onStart);
  field.addEventListener('compositionend', onEnd);
  field.addEventListener('blur', onOver);
  field.addEventListener('keydown', onOver);
  field.addEventListener('input', onInput);
  return function () {
    field.removeEventListener('compositionstart', onStart);
    field.removeEventListener('compositionend', onEnd);
    field.removeEventListener('blur', onOver);
    field.removeEventListener('keydown', onOver);
    field.removeEventListener('input', onInput);
  };
}

// A search box that searches as the person types: search(text) once the typing pauses (options.pause ms, TYPING_PAUSE_MS by
// default), and at once on Enter and on the field's own clear button. The text comes as typed, spaces included. Returns a
// function that stops it: the pause that is out ends without a search.
function searchAsYouType(field, search, options) {
  var pause = options && options.pause != null ? options.pause : TYPING_PAUSE_MS;
  var timer = null, entered = null;
  function now() {
    clearTimeout(timer);
    timer = null;
    search(field.value);
  }
  var stopTyped = whenTyped(field, function () {
    entered = null;
    clearTimeout(timer);
    timer = setTimeout(now, pause);
  });
  function onKey(e) {
    if (e.key !== 'Enter' || ofInputMethod(e)) return;
    now();
    entered = field.value; // read after the search, which may trim or empty the field
  }
  // Chromium and Safari fire "search" on a type="search" field for its clear button, and for Enter too, which has just asked
  // for the same text.
  function onSearch() {
    var asked = entered === field.value;
    entered = null;
    if (!asked) now();
  }
  field.addEventListener('keydown', onKey);
  field.addEventListener('search', onSearch);
  return function () {
    clearTimeout(timer);
    stopTyped();
    field.removeEventListener('keydown', onKey);
    field.removeEventListener('search', onSearch);
  };
}

// ---- 10-basics.js
// <sheen-glyph name="play" size="20" label="Play">
//   A sheen glyph. Without label it is decorative (aria-hidden); with label it is an image with that name. A name the kit
//   doesn't have draws nothing, and a label is still read out (0.17.1).
class SheenGlyph extends HTMLElement {
  static get observedAttributes() { return ['name', 'size', 'label']; }
  connectedCallback() { this.render(); }
  attributeChangedCallback() { if (this.isConnected) this.render(); }
  render() {
    var name = this.getAttribute('name');
    if (!name) return;
    var label = this.getAttribute('label'), svg = glyphOrNone(name, this.getAttribute('size') || 20, label);
    var said = !svg && label ? h('span', { class: 'sheen-visually-hidden', role: 'img', 'aria-label': label }) : null;
    this.replaceChildren.apply(this, [svg, said].filter(Boolean));
  }
}
define('sheen-glyph', SheenGlyph);

// <sheen-progress-ring value="0.42" size="56" label="Rendering" show-value indeterminate>
//   A round progress indicator. value is 0..1; without value (or with indeterminate) it spins (it holds still under
//   reduced motion). role=progressbar with aria-valuenow 0..100; label names it for screen readers.
class SheenProgressRing extends HTMLElement {
  static get observedAttributes() { return ['value', 'size', 'label', 'indeterminate', 'show-value']; }
  connectedCallback() { this.render(); }
  attributeChangedCallback() { if (this.isConnected) this.render(); }
  get value() { var v = parseFloat(this.getAttribute('value')); return isNaN(v) ? null : clamp(v, 0, 1); }
  set value(v) { this.setAttribute('value', String(v)); }
  render() {
    var size = parseFloat(this.getAttribute('size')) || 48, stroke = Math.max(3, size / 12), r = (size - stroke) / 2;
    var circ = 2 * Math.PI * r, v = this.value, spin = v == null || this.hasAttribute('indeterminate');
    this.setAttribute('role', 'progressbar');
    this.setAttribute('aria-valuemin', '0');
    this.setAttribute('aria-valuemax', '100');
    if (spin) this.removeAttribute('aria-valuenow'); else this.setAttribute('aria-valuenow', String(Math.round(v * 100)));
    if (this.getAttribute('label')) this.setAttribute('aria-label', this.getAttribute('label'));
    this.classList.toggle('sheen-spin', spin);
    this.style.setProperty('--sheen-ring-size', size + 'px');
    var dash = spin ? circ * 0.28 : circ * v;
    this.innerHTML = '<svg viewBox="0 0 ' + size + ' ' + size + '" width="' + size + '" height="' + size + '" aria-hidden="true">' +
      '<circle class="sheen-ring-track" cx="' + size / 2 + '" cy="' + size / 2 + '" r="' + r + '" stroke-width="' + stroke + '"/>' +
      '<circle class="sheen-ring-value" cx="' + size / 2 + '" cy="' + size / 2 + '" r="' + r + '" stroke-width="' + stroke +
      '" stroke-dasharray="' + dash + ' ' + circ + '"/></svg>';
    if (this.hasAttribute('show-value') && !spin) {
      this.appendChild(h('span', { class: 'sheen-ring-text sheen-num', 'aria-hidden': 'true', text: Math.round(v * 100) + '%' }));
    }
  }
}
define('sheen-progress-ring', SheenProgressRing);

// <sheen-drop-zone accept="video/*,.mkv" multiple label="Drop a video here" hint="or press Enter to choose a file">
//   A large target for dropping files or choosing them (Enter, Space or a click opens the file chooser). Fires
//   "sheen-files" with detail.files (an array of File). Children are kept and shown under the words.
class SheenDropZone extends HTMLElement {
  connectedCallback() {
    if (this.input) return;
    var self = this;
    this.input = h('input', { type: 'file', class: 'sheen-visually-hidden', tabindex: '-1', 'aria-hidden': 'true' });
    if (this.getAttribute('accept')) this.input.setAttribute('accept', this.getAttribute('accept'));
    if (this.hasAttribute('multiple')) this.input.multiple = true;
    this.input.addEventListener('change', function () { self.take(self.input.files); self.input.value = ''; });
    var extra = Array.prototype.slice.call(this.childNodes);
    var face = h('div', { class: 'sheen-drop-face' },
      glyphOrNone(this.getAttribute('glyph') || 'upload', 30),
      h('span', { class: 'sheen-drop-label', text: this.getAttribute('label') || '' }),
      this.getAttribute('hint') ? h('span', { class: 'sheen-drop-hint', text: this.getAttribute('hint') }) : null);
    extra.forEach(function (n) { face.appendChild(n); });
    this.replaceChildren(face, this.input);
    this.setAttribute('role', 'button');
    this.setAttribute('tabindex', this.getAttribute('tabindex') || '0');
    this.setAttribute('aria-label', [this.getAttribute('label'), this.getAttribute('hint')].filter(Boolean).join(', '));
    this.addEventListener('click', function (e) { if (e.target !== self.input && !self.hasAttribute('disabled')) self.input.click(); });
    this.addEventListener('keydown', function (e) {
      if ((e.key === 'Enter' || e.key === ' ') && !self.hasAttribute('disabled')) { e.preventDefault(); self.input.click(); }
    });
    this.addEventListener('dragover', function (e) { e.preventDefault(); self.classList.add('sheen-over'); });
    this.addEventListener('dragleave', function () { self.classList.remove('sheen-over'); });
    this.addEventListener('drop', function (e) {
      e.preventDefault();
      self.classList.remove('sheen-over');
      if (!self.hasAttribute('disabled') && e.dataTransfer) self.take(e.dataTransfer.files);
    });
  }
  take(list) {
    var files = Array.prototype.slice.call(list || []);
    if (!this.hasAttribute('multiple')) files = files.slice(0, 1);
    if (files.length) emit(this, 'sheen-files', { files: files });
  }
}
define('sheen-drop-zone', SheenDropZone);

// <sheen-toaster close-label="Dismiss" max="3">  — an aria-live region that queues toasts.
//   toaster.show({title, message, tone: 'info'|'success'|'warning'|'danger', timeout: ms (0 = stays),
//                 action: {label, onClick}}) → id;  toaster.dismiss(id).
//   sheenElements.toast(options) uses the first <sheen-toaster> on the page (and adds one if there is none).
//   Pointer over a toast or focus inside it pauses its timer. At most max are shown; the rest wait their turn.
//   position="top" moves to the start edge of an open <sheen-side-panel> and back when it closes (0.15.0, CSS only).
//   position="top" keeps clear of the page head (0.16.3): each new toast puts the toaster under the head actions it
//   would touch, as the page stands at that moment (see place()).
class SheenToaster extends HTMLElement {
  connectedCallback() {
    var self = this;
    // where focus was before it went into a toast: closing a toast that holds focus gives it back there (0.7.0)
    if (!this.onFocus) this.onFocus = function (e) { if (e.target && e.target.nodeType === 1 && !self.contains(e.target)) self.back = e.target; };
    document.addEventListener('focusin', this.onFocus);
    this.setAttribute('role', 'region');
    this.setAttribute('aria-live', 'polite');
    if (!this.getAttribute('aria-label') && this.getAttribute('label')) this.setAttribute('aria-label', this.getAttribute('label'));
    this.queue = this.queue || [];
  }
  show(opts) {
    opts = opts || {};
    this.queue = this.queue || [];
    var id = uid('toast'), item = { id: id, opts: opts };
    this.queue.push(item);
    this.pump();
    return id;
  }
  pump() {
    var max = parseInt(this.getAttribute('max'), 10) || 3;
    while (this.querySelectorAll('.sheen-toast').length < max && this.queue.length) this.mount(this.queue.shift());
  }
  mount(item) {
    var self = this, o = item.opts, tone = o.tone || 'info', top = this.getAttribute('position') === 'top';
    // A glyph (0.7.0) replaces the tone's dot. At the top, as Flutter sheen's toast: the action is a link, a press on the
    // toast closes it, and its close button shows only while it has keyboard focus. Esc on any toast closes it. A danger
    // toast's action (Retry) is a small button there too (0.14.0), as the app mockups draw a step that failed.
    var link = top && tone !== 'danger';
    var mark = o.glyph ? glyphOrNone(o.glyph, 18) : null;
    if (mark) mark.classList.add('sheen-toast-glyph'); else mark = h('span', { class: 'sheen-toast-dot', 'aria-hidden': 'true' });
    var node = h('div', { class: 'sheen-toast sheen-glass sheen-toast-' + tone, id: item.id, role: tone === 'danger' ? 'alert' : 'status' },
      mark,
      h('div', { class: 'sheen-toast-text' },
        o.title ? h('b', { text: o.title }) : null,
        o.message ? h('span', { class: 'sheen-secondary', text: o.message }) : null),
      o.action ? h('button', { type: 'button', class: link ? 'sheen-link-button' : 'sheen-button sheen-small', text: o.action.label,
        onclick: function () { try { o.action.onClick(); } finally { self.dismiss(item.id); } } }) : null,
      h('button', { type: 'button', class: 'sheen-icon-button sheen-toast-close' + (top ? ' sheen-focus-only' : ''), 'aria-label': this.getAttribute('close-label') || '',
        onclick: function () { self.dismiss(item.id); } }, glyph('close', 18)));
    if (top) node.addEventListener('click', function (e) { if (!e.target.closest('button')) self.dismiss(item.id); });
    node.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !e.defaultPrevented) { e.preventDefault(); self.dismiss(item.id); } });
    this.appendChild(node);
    this.place();
    var timeout = o.timeout == null ? 5000 : o.timeout;
    if (timeout > 0) {
      var left = timeout, started = Date.now(), timer = null;
      var run = function () { started = Date.now(); timer = setTimeout(function () { self.dismiss(item.id); }, left); };
      var hold = function () { clearTimeout(timer); left -= Date.now() - started; };
      node.addEventListener('pointerenter', hold);
      node.addEventListener('pointerleave', run);
      node.addEventListener('focusin', hold);
      node.addEventListener('focusout', run);
      run();
    }
  }
  // 0.16.3: where a top toaster stands, worked out each time a toast comes, from the page as it is then (scrolled or not,
  // at any width). From the toaster's own top (--sheen-toaster-top), it moves --sheen-space-m under the actions of each
  // page head its toasts would reach: a .sheen-page-head whose actions (.sheen-page-head-actions with something drawn)
  // are in the window, across the toaster's width, taken from the top down. A move that would take the toasts out of the
  // bottom of the window is left out, so a head below the fold, or a second head low in the window, never pushes them
  // off screen. The answer is --sheen-toaster-under-head on the toaster, which 28-toaster-head.css reads; with no move
  // the property goes and the toaster sits at its own top. A scroll or a resize while the toasts are up leaves them where
  // they are; the next toast places them again.
  place() {
    if (this.getAttribute('position') !== 'top') return;
    this.style.removeProperty('--sheen-toaster-under-head');
    var own = this.getBoundingClientRect(), style = getComputedStyle(this);
    var gap = parseFloat(style.getPropertyValue('--sheen-space-m')) || 0, top = parseFloat(style.top);
    if (!own.height || isNaN(top)) return;
    var view = window.innerHeight, y = own.top, heads = [];
    Array.prototype.forEach.call(document.querySelectorAll('.sheen-page-head-actions'), function (el) {
      var actions = el.getBoundingClientRect(), head = (el.closest('.sheen-page-head') || el).getBoundingClientRect();
      if (actions.height > 0 && actions.bottom > 0 && actions.top < view && head.right > own.left && head.left < own.right) {
        heads.push({ top: head.top, bottom: actions.bottom });
      }
    });
    heads.sort(function (a, b) { return a.top - b.top; });
    heads.forEach(function (r) {
      var under = r.bottom + gap;
      if (y < under && y + own.height + gap > r.top && under + own.height <= view) y = under;
    });
    // the toaster's top is from its containing block, which is the window unless a parent makes another one
    if (y > own.top) this.style.setProperty('--sheen-toaster-under-head', (y - (own.top - top)) + 'px');
  }
  disconnectedCallback() { if (this.onFocus) document.removeEventListener('focusin', this.onFocus); }
  dismiss(id) {
    var node = this.querySelector('#' + id), held = !!node && node.contains(document.activeElement);
    this.queue = (this.queue || []).filter(function (q) { return q.id !== id; });
    if (node) node.remove();
    if (held && this.back && this.back.isConnected) this.back.focus();
    this.pump();
  }
}
define('sheen-toaster', SheenToaster);

// ---- 20-command-palette.js
// <sheen-command-palette label="Command bar" placeholder="Type a command or search…" hotkey
//                        empty="Nothing found" submit-label="Run “@q”">
//   A ⌘K palette in a modal <dialog>: one text box over a grouped list. The list is a listbox the box controls
//   (aria-activedescendant), so ↑ ↓ move (and wrap), Ctrl+Home and Ctrl+End reach the ends, PageDown and PageUp move 10
//   rows, Enter picks, Esc closes. The empty box lists every item; typing filters on label, hint and keywords and lists
//   every match (0.11.1; up to 0.11.0 it drew the first 60).
//   palette.items = [{id, group, label, hint, keywords, glyph, disabled, reason, hideUntilTyped}] (reason is shown when
//   disabled; an item with hideUntilTyped shows only once something is typed).
//   palette.open(text?) / palette.close() / palette.value.
//   With submit-label, a first row runs what was typed as free text ("@q" is the text) and fires "sheen-submit"
//   {text}; picking an item fires "sheen-select" {item, text}. With hotkey, ⌘K / Ctrl+K opens and closes it anywhere, a
//   text field too: the palette listens before the page does (capture), finds the K by its place on the keyboard, so an
//   Arabic or Russian layout works, and keeps the browser's own Ctrl+K search from opening (0.16.0). A page that makes its
//   palette later, on the first press, catches that press itself with sheenElements.isCommandKey(event).
//   An item's shortcut is one cap ("?") or a list of keys pressed together or one after the other, ["G", "H"], drawn as
//   "G + H" (0.16.0).
//   Put extra content (a plan preview, sample prompts) in palette.aside: it is shown under the list.
class SheenCommandPalette extends HTMLElement {
  connectedCallback() {
    if (this.dialog) return;
    var self = this, listId = uid('cmd-list');
    this._items = this._items || [];
    this.active = 0;
    this.input = h('input', { type: 'text', class: 'sheen-cmd-input', role: 'combobox', 'aria-expanded': 'true',
      'aria-controls': listId, 'aria-autocomplete': 'list', autocomplete: 'off', spellcheck: 'false',
      placeholder: this.getAttribute('placeholder') || '', 'aria-label': this.getAttribute('label') || '' });
    this.list = h('div', { class: 'sheen-cmd-list', role: 'listbox', id: listId, 'aria-label': this.getAttribute('label') || '' });
    this.aside = h('div', { class: 'sheen-cmd-aside' });
    this.dialog = h('dialog', { class: 'sheen-cmd sheen-glass', 'aria-label': this.getAttribute('label') || '' },
      h('div', { class: 'sheen-cmd-head' }, glyph('search', 22), this.input,
        h('kbd', { class: 'sheen-kbd', 'aria-hidden': 'true', text: 'esc' })),
      this.list, this.aside);
    this.replaceChildren(this.dialog);
    this.input.addEventListener('input', function () { self.active = 0; self.render(); });
    this.input.addEventListener('keydown', function (e) { self.onKey(e); });
    this.dialog.addEventListener('click', function (e) { if (e.target === self.dialog) self.close(); });
    this.dialog.addEventListener('close', function () { emit(self, 'sheen-close', {}); });
    this.onHotkey = function (e) {
      if (isCommandKey(e)) { e.preventDefault(); self.dialog.open ? self.close() : self.open(); }
    };
    if (this.hasAttribute('hotkey')) document.addEventListener('keydown', this.onHotkey, true);
    this.render();
  }
  disconnectedCallback() { document.removeEventListener('keydown', this.onHotkey, true); }
  // Frameworks set attributes after the element is on the page: follow them.
  static get observedAttributes() { return ['label', 'placeholder', 'empty']; }
  attributeChangedCallback(name, was, now) {
    if (!this.dialog) return;
    if (name === 'label') {
      this.input.setAttribute('aria-label', now || '');
      this.list.setAttribute('aria-label', now || '');
      this.dialog.setAttribute('aria-label', now || '');
    } else if (name === 'placeholder') this.input.setAttribute('placeholder', now || '');
    else this.render();
  }
  get items() { return this._items || []; }
  set items(v) { this._items = Array.isArray(v) ? v : []; if (this.list) this.render(); }
  get value() { return this.input ? this.input.value : ''; }
  set value(v) { if (this.input) { this.input.value = v; this.active = 0; this.render(); } }
  get isOpen() { return !!(this.dialog && this.dialog.open); }
  open(text) {
    if (text != null) this.value = text;
    if (!this.dialog.open) {
      if (typeof this.dialog.showModal === 'function') this.dialog.showModal(); else this.dialog.setAttribute('open', '');
    }
    this.input.focus();
    this.input.select();
    emit(this, 'sheen-open', {});
  }
  close() {
    if (typeof this.dialog.close === 'function' && this.dialog.open) this.dialog.close(); else this.dialog.removeAttribute('open');
  }
  matches() {
    var q = this.value.trim().toLowerCase();
    var words = q ? q.split(/\s+/) : [];
    return this.items.filter(function (it) {
      if (!words.length) return !it.hideUntilTyped;
      var hay = [it.label, it.hint, it.group, (it.keywords || []).join(' ')].join(' ').toLowerCase();
      return words.every(function (w) { return hay.indexOf(w) !== -1; });
    });
  }
  rows() {
    var rows = [], q = this.value.trim();
    if (q && this.getAttribute('submit-label')) rows.push({ free: true, label: fill(this.getAttribute('submit-label'), { q: q }), glyph: 'sparkle' });
    return rows.concat(this.matches());
  }
  render() {
    var self = this, rows = this.rows(), group = null;
    this._rows = rows;
    this.active = clamp(this.active, 0, Math.max(0, rows.length - 1));
    var nodes = [];
    rows.forEach(function (r, i) {
      if (!r.free && r.group && r.group !== group) {
        group = r.group;
        nodes.push(h('div', { class: 'sheen-cmd-group', role: 'presentation', text: r.group }));
      }
      var id = self.list.id + '-' + i;
      var row = h('div', { class: 'sheen-cmd-row' + (r.free ? ' sheen-cmd-free' : ''), role: 'option', id: id,
          'aria-selected': i === self.active ? 'true' : 'false', 'aria-disabled': r.disabled ? 'true' : null },
        (r.glyph && glyphOrNone(r.glyph, 20)) || h('span', { class: 'sheen-cmd-dot', 'aria-hidden': 'true' }),
        h('span', { class: 'sheen-cmd-label' }, h('span', { text: r.label }),
          r.disabled && r.reason ? h('small', { class: 'sheen-tertiary', text: r.reason })
            : r.hint ? h('small', { class: 'sheen-secondary', text: r.hint }) : null),
        r.shortcut ? keyCaps(r.shortcut) : null);
      // The row under the pointer is in view already, so hovering it never scrolls the list.
      row.addEventListener('pointermove', function () { if (self.active !== i) { self.active = i; self.highlight(); } });
      row.addEventListener('click', function () { self.active = i; self.pick(); });
      nodes.push(row);
    });
    if (!rows.length && this.getAttribute('empty')) nodes.push(h('div', { class: 'sheen-cmd-empty sheen-secondary', text: this.getAttribute('empty') }));
    this.list.replaceChildren.apply(this.list, nodes);
    this.mark();
  }
  // The active row is the selected option and the box's active descendant.
  highlight() {
    var opts = this.list.querySelectorAll('[role="option"]'), self = this;
    opts.forEach(function (o, i) { o.setAttribute('aria-selected', i === self.active ? 'true' : 'false'); });
    var cur = opts[this.active];
    if (cur) this.input.setAttribute('aria-activedescendant', cur.id);
    else this.input.removeAttribute('aria-activedescendant');
    return cur;
  }
  // highlight(), then scroll the active row into view; a group's first row brings the group's head with it (0.11.1), so
  // Ctrl+Home or an arrow into a group doesn't leave the head above the list's top edge.
  mark() {
    var cur = this.highlight();
    if (!cur || !cur.scrollIntoView) return;
    var head = cur.previousElementSibling;
    if (head && head.classList.contains('sheen-cmd-group')) head.scrollIntoView({ block: 'nearest' });
    cur.scrollIntoView({ block: 'nearest' });
  }
  onKey(e) {
    var n = (this._rows || []).length;
    if (e.key === 'ArrowDown') { e.preventDefault(); this.active = n ? (this.active + 1) % n : 0; this.mark(); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); this.active = n ? (this.active - 1 + n) % n : 0; this.mark(); }
    else if (e.key === 'Home' && e.ctrlKey) { e.preventDefault(); this.active = 0; this.mark(); }
    else if (e.key === 'End' && e.ctrlKey) { e.preventDefault(); this.active = Math.max(0, n - 1); this.mark(); }
    // 10 rows, as the select moves, stopping at the first and the last row (0.11.1).
    else if (e.key === 'PageDown' || e.key === 'PageUp') {
      e.preventDefault();
      this.active = clamp(this.active + (e.key === 'PageDown' ? 10 : -10), 0, Math.max(0, n - 1));
      this.mark();
    }
    else if (e.key === 'Enter') { e.preventDefault(); this.pick(); }
  }
  pick() {
    var r = (this._rows || [])[this.active];
    if (!r || r.disabled) return;
    if (r.free) emit(this, 'sheen-submit', { text: this.value.trim() });
    else emit(this, 'sheen-select', { item: r, text: this.value.trim() });
  }
}
define('sheen-command-palette', SheenCommandPalette);

// ---- 30-media.js
// <sheen-video src="clip.mp4" poster="…" play-label="Play" pause-label="Pause" seek-label="Position"
//              mute-label="Mute" unmute-label="Unmute" keys>
//   A video with sheen controls: play/pause, the time, a scrubber and mute. The scrubber is a slider
//   (aria-valuetext "1:05 of 3:20"): ← → step 5 s along the reading direction, Home/End jump. In/out points
//   (video.inPoint / outPoint, in seconds) shade the kept part, and markers ([{time, label}]) draw ticks.
//   With keys, the element answers the editing keys while it (or something inside it) has focus:
//   Space or K play/pause, J back 5 s, L forward 5 s, I sets in, O sets out.
//   Events: "sheen-time" {time}, "sheen-inout" {in, out}. Methods: play(), pause(), toggle(), seek(t).
class SheenVideo extends HTMLElement {
  static get observedAttributes() { return ['src', 'poster']; }
  connectedCallback() {
    if (this.video) return;
    var self = this;
    this.inPoint = this.inPoint == null ? null : this.inPoint;
    this.outPoint = this.outPoint == null ? null : this.outPoint;
    this._markers = this._markers || [];
    this.video = h('video', { class: 'sheen-video-media', preload: 'metadata', playsinline: '' });
    this.playBtn = h('button', { type: 'button', class: 'sheen-icon-button sheen-video-play', 'aria-label': this.getAttribute('play-label') || '' }, glyph('play', 20));
    this.time = h('span', { class: 'sheen-video-time sheen-num', 'aria-hidden': 'true', text: '0:00 / 0:00' });
    this.range = h('div', { class: 'sheen-video-range' });
    this.fillBar = h('div', { class: 'sheen-video-fill' });
    this.knob = h('div', { class: 'sheen-video-knob' });
    this.ticks = h('div', { class: 'sheen-video-ticks' });
    this.scrub = h('div', { class: 'sheen-video-scrub', role: 'slider', tabindex: '0', 'aria-label': this.getAttribute('seek-label') || '',
      'aria-valuemin': '0', 'aria-valuemax': '0', 'aria-valuenow': '0' },
      h('div', { class: 'sheen-video-rail' }, this.range, this.fillBar, this.ticks), this.knob);
    this.muteBtn = h('button', { type: 'button', class: 'sheen-icon-button sheen-video-mute', 'aria-label': this.getAttribute('mute-label') || '' }, glyph('volume', 20));
    this.bar = h('div', { class: 'sheen-video-bar sheen-glass' }, this.playBtn, this.time, this.scrub, this.muteBtn);
    this.replaceChildren(this.video, this.bar);
    this.sync();
    this.playBtn.addEventListener('click', function () { self.toggle(); });
    this.video.addEventListener('click', function () { self.toggle(); });
    this.muteBtn.addEventListener('click', function () { self.video.muted = !self.video.muted; self.paint(); });
    ['timeupdate', 'loadedmetadata', 'play', 'pause', 'durationchange', 'volumechange'].forEach(function (t) {
      self.video.addEventListener(t, function () {
        if (t === 'timeupdate' && self.outPoint != null && self.video.currentTime >= self.outPoint && !self.video.paused) self.video.pause();
        self.paint();
        if (t === 'timeupdate') emit(self, 'sheen-time', { time: self.video.currentTime });
      });
    });
    var dragging = false;
    var seekAt = function (e) { self.seek(pointerFraction(e, self.scrub) * (self.duration || 0)); };
    this.scrub.addEventListener('pointerdown', function (e) {
      dragging = true;
      if (self.scrub.setPointerCapture) self.scrub.setPointerCapture(e.pointerId);
      seekAt(e);
    });
    this.scrub.addEventListener('pointermove', function (e) { if (dragging) seekAt(e); });
    this.scrub.addEventListener('pointerup', function () { dragging = false; });
    this.scrub.addEventListener('keydown', function (e) {
      var step = arrowStep(e, self.scrub);
      if (step) { e.preventDefault(); self.seek(self.currentTime + step * (e.shiftKey ? 1 : 5)); }
      else if (e.key === 'Home') { e.preventDefault(); self.seek(0); }
      else if (e.key === 'End') { e.preventDefault(); self.seek(self.duration); }
    });
    this.addEventListener('keydown', function (e) { if (self.hasAttribute('keys')) self.onKey(e); });
    this.paint();
  }
  attributeChangedCallback() { if (this.video) this.sync(); }
  sync() {
    if (this.getAttribute('src') && this.video.getAttribute('src') !== this.getAttribute('src')) this.video.setAttribute('src', this.getAttribute('src'));
    if (this.getAttribute('poster')) this.video.setAttribute('poster', this.getAttribute('poster'));
  }
  get currentTime() { return this.video ? this.video.currentTime || 0 : 0; }
  get duration() { return this.video && isFinite(this.video.duration) ? this.video.duration : (parseFloat(this.getAttribute('duration')) || 0); }
  get markers() { return this._markers || []; }
  set markers(v) { this._markers = Array.isArray(v) ? v : []; if (this.video) this.paint(); }
  play() { var p = this.video.play(); if (p && p.catch) p.catch(function () {}); }
  pause() { this.video.pause(); }
  toggle() { if (this.video.paused) this.play(); else this.pause(); }
  seek(t) {
    var d = this.duration;
    try { this.video.currentTime = clamp(t, 0, d || Math.max(0, t)); } catch (e) { /* not loaded yet */ }
    this.paint();
    emit(this, 'sheen-time', { time: this.currentTime });
  }
  setInOut(inPoint, outPoint) {
    this.inPoint = inPoint; this.outPoint = outPoint;
    this.paint();
    emit(this, 'sheen-inout', { in: inPoint, out: outPoint });
  }
  onKey(e) {
    if (e.target && /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return;
    var k = e.key.toLowerCase();
    if (k === ' ' && e.target === this.scrub) { e.preventDefault(); this.toggle(); return; }
    if (k === ' ' || k === 'k') { if (e.target.tagName === 'BUTTON' && k === ' ') return; e.preventDefault(); this.toggle(); }
    else if (k === 'j') { e.preventDefault(); this.seek(this.currentTime - 5); }
    else if (k === 'l') { e.preventDefault(); this.seek(this.currentTime + 5); }
    else if (k === 'i') { e.preventDefault(); this.setInOut(this.currentTime, this.outPoint); }
    else if (k === 'o') { e.preventDefault(); this.setInOut(this.inPoint, this.currentTime); }
  }
  paint() {
    var d = this.duration, t = this.currentTime, f = d ? t / d : 0, paused = this.video.paused;
    this.playBtn.replaceChildren(glyph(paused ? 'play' : 'pause', 20));
    this.playBtn.setAttribute('aria-label', this.getAttribute(paused ? 'play-label' : 'pause-label') || '');
    this.muteBtn.replaceChildren(glyph(this.video.muted ? 'mute' : 'volume', 20));
    this.muteBtn.setAttribute('aria-label', this.getAttribute(this.video.muted ? 'unmute-label' : 'mute-label') || '');
    this.time.textContent = fmtTime(t) + ' / ' + fmtTime(d);
    this.scrub.setAttribute('aria-valuemax', String(Math.round(d)));
    this.scrub.setAttribute('aria-valuenow', String(Math.round(t)));
    this.scrub.setAttribute('aria-valuetext', fmtTime(t) + ' / ' + fmtTime(d));
    this.fillBar.style.inlineSize = (f * 100) + '%';
    this.knob.style.insetInlineStart = (f * 100) + '%';
    var a = this.inPoint != null && d ? this.inPoint / d : 0, b = this.outPoint != null && d ? this.outPoint / d : 1;
    this.range.hidden = this.inPoint == null && this.outPoint == null;
    this.range.style.insetInlineStart = (a * 100) + '%';
    this.range.style.inlineSize = (Math.max(0, b - a) * 100) + '%';
    this.ticks.replaceChildren.apply(this.ticks, this.markers.filter(function () { return d; }).map(function (m) {
      return h('span', { class: 'sheen-video-tick', title: m.label || null, style: 'inset-inline-start:' + (m.time / d * 100) + '%' });
    }));
    this.classList.toggle('sheen-playing', !paused);
  }
}
define('sheen-video', SheenVideo);

// <sheen-waveform duration="90" label="Audio position" progress="12.5">
//   Audio peaks drawn as bars (waveform.peaks = [0..1, …]); the played part takes the accent. It is a slider:
//   a click, a drag or ← → seeks and fires "sheen-seek" {time}. Mirrors in right-to-left pages.
class SheenWaveform extends HTMLElement {
  static get observedAttributes() { return ['progress', 'duration']; }
  connectedCallback() {
    if (this.canvas) return;
    var self = this;
    this._peaks = this._peaks || [];
    this.canvas = h('canvas', { class: 'sheen-wave-canvas', 'aria-hidden': 'true' });
    this.replaceChildren(this.canvas);
    this.setAttribute('role', 'slider');
    this.setAttribute('tabindex', this.getAttribute('tabindex') || '0');
    if (this.getAttribute('label')) this.setAttribute('aria-label', this.getAttribute('label'));
    var drag = false;
    var at = function (e) { self.seekTo(pointerFraction(e, self) * self.duration); };
    this.addEventListener('pointerdown', function (e) { drag = true; at(e); });
    this.addEventListener('pointermove', function (e) { if (drag) at(e); });
    this.addEventListener('pointerup', function () { drag = false; });
    this.addEventListener('keydown', function (e) {
      var s = arrowStep(e, self);
      if (s) { e.preventDefault(); self.seekTo(self.progress + s * (e.shiftKey ? 1 : 5)); }
    });
    if (window.ResizeObserver) { this.ro = new ResizeObserver(function () { self.draw(); }); this.ro.observe(this); }
    this.draw();
  }
  disconnectedCallback() { if (this.ro) this.ro.disconnect(); }
  attributeChangedCallback() { if (this.canvas) this.draw(); }
  get peaks() { return this._peaks || []; }
  set peaks(v) { this._peaks = Array.isArray(v) ? v : []; if (this.canvas) this.draw(); }
  get duration() { return parseFloat(this.getAttribute('duration')) || 0; }
  get progress() { return parseFloat(this.getAttribute('progress')) || 0; }
  set progress(v) { this.setAttribute('progress', String(v)); }
  seekTo(t) {
    t = clamp(t, 0, this.duration);
    this.progress = t;
    emit(this, 'sheen-seek', { time: t });
  }
  draw() {
    var d = this.duration, p = this.progress;
    this.setAttribute('aria-valuemin', '0');
    this.setAttribute('aria-valuemax', String(Math.round(d)));
    this.setAttribute('aria-valuenow', String(Math.round(p)));
    this.setAttribute('aria-valuetext', fmtTime(p) + ' / ' + fmtTime(d));
    var ctx = this.canvas.getContext ? this.canvas.getContext('2d') : null;
    if (!ctx) return;
    var w = this.clientWidth || 300, hgt = this.clientHeight || 56, dpr = window.devicePixelRatio || 1;
    this.canvas.width = Math.round(w * dpr); this.canvas.height = Math.round(hgt * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, hgt);
    var peaks = this.peaks, n = peaks.length;
    if (!n) return;
    var bar = 3, gap = 2, count = Math.max(1, Math.floor(w / (bar + gap))), rtl = isRtl(this);
    var played = cssVar(this, '--sheen-accent', '#1F6FEB'), rest = cssVar(this, '--sheen-text-tertiary', '#868E9D');
    for (var i = 0; i < count; i++) {
      var v = peaks[Math.floor(i / count * n)] || 0, bh = Math.max(2, v * (hgt - 4));
      var x = i * (bar + gap); if (rtl) x = w - x - bar;
      ctx.fillStyle = d && (i / count) <= p / d ? played : rest;
      ctx.fillRect(x, (hgt - bh) / 2, bar, bh);
    }
  }
}
define('sheen-waveform', SheenWaveform);

// <sheen-compare before="in.jpg" after="out.jpg" kind="image|video" label="Compare before and after"
//                before-label="Before" after-label="After" position="50">
//   A split view: the "after" picture over the "before", cut at a handle you drag or move with ← → (a slider).
//   With kind="video" both videos play together (compare.play() / pause(); they stay in sync).
class SheenCompare extends HTMLElement {
  static get observedAttributes() { return ['before', 'after', 'position']; }
  connectedCallback() {
    if (this.handle) return;
    var self = this, video = this.getAttribute('kind') === 'video';
    var media = function (src) {
      return video ? h('video', { src: src, muted: '', playsinline: '', preload: 'metadata', class: 'sheen-compare-media' })
        : h('img', { src: src, alt: '', class: 'sheen-compare-media' });
    };
    this.before = media(this.getAttribute('before'));
    this.after = media(this.getAttribute('after'));
    if (video) { this.before.muted = true; this.after.muted = true; }
    this.afterWrap = h('div', { class: 'sheen-compare-after' }, this.after);
    this.handle = h('div', { class: 'sheen-compare-handle', role: 'slider', tabindex: '0', 'aria-label': this.getAttribute('label') || '',
      'aria-valuemin': '0', 'aria-valuemax': '100' }, h('span', { class: 'sheen-compare-grip sheen-glass' }, glyph('compare', 18)));
    // replaceChildren(null) would insert the text "null": only real nodes go in
    this.replaceChildren.apply(this, [this.before, this.afterWrap, this.handle,
      this.getAttribute('before-label') ? h('span', { class: 'sheen-compare-tag sheen-glass-clear sheen-compare-tag-before', text: this.getAttribute('before-label') }) : null,
      this.getAttribute('after-label') ? h('span', { class: 'sheen-compare-tag sheen-glass-clear sheen-compare-tag-after', text: this.getAttribute('after-label') }) : null].filter(Boolean));
    var drag = false;
    this.addEventListener('pointerdown', function (e) { drag = true; self.position = pointerFraction(e, self) * 100; });
    this.addEventListener('pointermove', function (e) { if (drag) self.position = pointerFraction(e, self) * 100; });
    window.addEventListener('pointerup', function () { drag = false; });
    this.handle.addEventListener('keydown', function (e) {
      var s = arrowStep(e, self.handle);
      if (s) { e.preventDefault(); self.position = self.position + s * (e.shiftKey ? 10 : 2); }
    });
    if (video) {
      // Chromium paints nothing until the first seek: show each video's first frame once it can
      [this.before, this.after].forEach(function (m) {
        m.addEventListener('loadedmetadata', function () { if (!m.currentTime) m.currentTime = 0.001; });
      });
      this.before.addEventListener('timeupdate', function () {
        if (Math.abs(self.after.currentTime - self.before.currentTime) > 0.15) self.after.currentTime = self.before.currentTime;
      });
    }
    this.paint();
  }
  attributeChangedCallback(name) {
    if (!this.handle) return;
    if (name === 'before') this.before.setAttribute('src', this.getAttribute('before'));
    if (name === 'after') this.after.setAttribute('src', this.getAttribute('after'));
    this.paint();
  }
  get position() { var v = parseFloat(this.getAttribute('position')); return isNaN(v) ? 50 : clamp(v, 0, 100); }
  set position(v) { this.setAttribute('position', String(clamp(v, 0, 100))); emit(this, 'sheen-change', { position: this.position }); }
  play() { [this.before, this.after].forEach(function (m) { if (m.play) { var p = m.play(); if (p && p.catch) p.catch(function () {}); } }); }
  pause() { [this.before, this.after].forEach(function (m) { if (m.pause) m.pause(); }); }
  paint() {
    var p = this.position;
    this.style.setProperty('--sheen-compare', p + '%');
    this.handle.setAttribute('aria-valuenow', String(Math.round(p)));
    this.handle.setAttribute('aria-valuetext', Math.round(p) + '%');
  }
}
define('sheen-compare', SheenCompare);

// ---- 40-editing.js
// <sheen-timeline duration="90" playhead="12" label="Timeline" zoom-in-label="Zoom in" zoom-out-label="Zoom out"
//                 split-label="Split at the playhead">
//   A simple multi-track timeline (not a full editor). timeline.tracks =
//     [{id, label, kind: 'video'|'audio'|'captions'|'overlay', peaks?: [0..1], clips: [{id, start, end, label}]}]
//   Clips sit on lanes by time; the playhead is a line. Click a lane or the ruler to seek ("sheen-seek" {time}).
//   Each clip is a button with trim handles at both ends (drag them). Keyboard on a focused clip:
//     Alt+← → trims its start, Shift+← → trims its end (0.5 s; with Ctrl 0.1 s), S splits it at the playhead,
//     Delete removes it. ← → alone move the playhead by 1 s.
//   Events: "sheen-clipchange" {track, clip}, "sheen-split" {track, clip, time}, "sheen-clipdelete" {track, clip},
//   "sheen-seek" {time}. The element changes its own tracks first, so listeners can save timeline.tracks.
class SheenTimeline extends HTMLElement {
  static get observedAttributes() { return ['playhead', 'duration']; }
  connectedCallback() {
    if (this.scroller) return;
    var self = this;
    this._tracks = this._tracks || [];
    this.zoom = 1;
    var tool = function (g, attr, fn) {
      return h('button', { type: 'button', class: 'sheen-icon-button sheen-small-icon', 'aria-label': self.getAttribute(attr) || '', title: self.getAttribute(attr) || null, onclick: fn }, glyph(g, 18));
    };
    this.toolbar = h('div', { class: 'sheen-tl-tools', role: 'toolbar', 'aria-label': this.getAttribute('label') || '' },
      tool('zoom-out', 'zoom-out-label', function () { self.setZoom(self.zoom / 1.5); }),
      tool('zoom-in', 'zoom-in-label', function () { self.setZoom(self.zoom * 1.5); }),
      tool('split', 'split-label', function () { self.splitAt(self.playhead); }));
    this.canvasWrap = h('div', { class: 'sheen-tl-body' });
    this.scroller = h('div', { class: 'sheen-tl-scroll' }, this.canvasWrap);
    this.replaceChildren(this.toolbar, this.scroller);
    this.setAttribute('role', 'group');
    if (this.getAttribute('label')) this.setAttribute('aria-label', this.getAttribute('label'));
    this.scroller.addEventListener('pointerdown', function (e) {
      if (e.target.closest('.sheen-tl-clip')) return;
      var lane = e.target.closest('.sheen-tl-lane, .sheen-tl-ruler');
      if (lane) self.seek(self.timeAt(e, lane));
    });
    if (window.ResizeObserver) { this.ro = new ResizeObserver(function () { self.render(); }); this.ro.observe(this); }
    this.render();
  }
  disconnectedCallback() { if (this.ro) this.ro.disconnect(); }
  attributeChangedCallback(name) { if (!this.scroller) return; if (name === 'playhead') this.paintHead(); else this.render(); }
  get tracks() { return this._tracks || []; }
  set tracks(v) { this._tracks = Array.isArray(v) ? v : []; if (this.scroller) this.render(); }
  get duration() { return parseFloat(this.getAttribute('duration')) || 0; }
  get playhead() { return parseFloat(this.getAttribute('playhead')) || 0; }
  set playhead(v) { this.setAttribute('playhead', String(clamp(v, 0, this.duration))); }
  pps() {
    // at zoom 1 the whole duration fits beside the track names
    var head = parseFloat(cssVar(this, '--sheen-tl-head-size', '96')) || 96, w = (this.scroller.clientWidth || 600) - head - 8;
    return this.duration ? (Math.max(80, w) / this.duration) * this.zoom : 10;
  }
  setZoom(z) { this.zoom = clamp(z, 1, 40); this.render(); emit(this, 'sheen-zoom', { zoom: this.zoom }); }
  timeAt(e, lane) {
    var r = lane.getBoundingClientRect(), x = isRtl(this) ? r.right - e.clientX : e.clientX - r.left;
    return clamp(x / this.pps(), 0, this.duration);
  }
  seek(t) { this.playhead = t; emit(this, 'sheen-seek', { time: this.playhead }); }
  find(clipId) {
    for (var i = 0; i < this.tracks.length; i++) {
      var c = (this.tracks[i].clips || []).filter(function (x) { return x.id === clipId; })[0];
      if (c) return { track: this.tracks[i], clip: c };
    }
    return null;
  }
  splitAt(time, clipId) {
    var self = this, done = false;
    this.tracks.forEach(function (tr) {
      (tr.clips || []).slice().forEach(function (c) {
        if (done || (clipId && c.id !== clipId) || !(time > c.start + 0.05 && time < c.end - 0.05)) return;
        if (!clipId && tr.kind !== 'video') return;
        var right = Object.assign({}, c, { id: c.id + '-' + Math.round(time * 1000), start: time });
        c.end = time;
        tr.clips.splice(tr.clips.indexOf(c) + 1, 0, right);
        done = true;
        self.render();
        emit(self, 'sheen-split', { track: tr, clip: c, time: time });
      });
    });
    return done;
  }
  trim(track, clip, edge, delta) {
    var i = track.clips.indexOf(clip), prev = track.clips[i - 1], next = track.clips[i + 1];
    if (edge === 'start') clip.start = clamp(clip.start + delta, prev ? prev.end : 0, clip.end - 0.2);
    else clip.end = clamp(clip.end + delta, clip.start + 0.2, next ? next.start : this.duration);
  }
  render() {
    var self = this, pps = this.pps(), width = Math.max(1, this.duration * pps);
    var step = [0.5, 1, 2, 5, 10, 15, 30, 60, 120, 300].filter(function (s) { return s * pps >= 64; })[0] || 600;
    var ruler = h('div', { class: 'sheen-tl-ruler', 'aria-hidden': 'true', style: 'inline-size:' + width + 'px' });
    for (var t = 0; t < this.duration - step * 0.4; t += step) {   // no label hanging over the end
      ruler.appendChild(h('span', { class: 'sheen-tl-mark sheen-num', style: 'inset-inline-start:' + t * pps + 'px', text: fmtTime(t) }));
    }
    var rows = this.tracks.map(function (tr) {
      var lane = h('div', { class: 'sheen-tl-lane sheen-tl-' + (tr.kind || 'video'), style: 'inline-size:' + width + 'px' });
      if (tr.peaks && tr.peaks.length) lane.appendChild(self.peaksCanvas(tr.peaks, width));
      (tr.clips || []).forEach(function (c) { lane.appendChild(self.clipNode(tr, c, pps)); });
      return h('div', { class: 'sheen-tl-track', role: 'group', 'aria-label': tr.label || '' },
        h('div', { class: 'sheen-tl-head', 'aria-hidden': 'true' }, h('span', { class: 'sheen-ellipsis', text: tr.label || '' })), lane);
    });
    this.head = h('div', { class: 'sheen-tl-playhead', 'aria-hidden': 'true' });
    this.canvasWrap.replaceChildren.apply(this.canvasWrap, [h('div', { class: 'sheen-tl-track sheen-tl-ruler-row' },
      h('div', { class: 'sheen-tl-head' }), ruler)].concat(rows, [this.head]));
    this.paintHead();
  }
  paintHead() {
    if (!this.head) return;
    this.head.style.insetInlineStart = 'calc(var(--sheen-tl-head-size) + ' + (this.playhead * this.pps()) + 'px)';
  }
  peaksCanvas(peaks, width) {
    var cv = h('canvas', { class: 'sheen-tl-peaks', 'aria-hidden': 'true' });
    var ctx = cv.getContext ? cv.getContext('2d') : null;
    if (!ctx) return cv;
    var hgt = 40, rtl = isRtl(this);
    cv.width = Math.min(8000, Math.round(width)); cv.height = hgt;
    ctx.fillStyle = cssVar(this, '--sheen-text-tertiary', '#868E9D');
    for (var x = 0; x < cv.width; x += 3) {
      var v = peaks[Math.floor(x / cv.width * peaks.length)] || 0, bh = Math.max(1, v * (hgt - 4));
      ctx.fillRect(rtl ? cv.width - x - 2 : x, (hgt - bh) / 2, 2, bh);
    }
    return cv;
  }
  clipNode(tr, c, pps) {
    var self = this;
    var node = h('button', { type: 'button', class: 'sheen-tl-clip', 'data-clip': c.id,
      'aria-label': (c.label || '') + ' ' + fmtTime(c.start, true) + ' – ' + fmtTime(c.end, true),
      style: 'inset-inline-start:' + c.start * pps + 'px;inline-size:' + Math.max(4, (c.end - c.start) * pps) + 'px' },
      h('span', { class: 'sheen-tl-grip sheen-tl-grip-start', 'data-edge': 'start', 'aria-hidden': 'true' }),
      h('span', { class: 'sheen-tl-clip-label sheen-ellipsis', text: c.label || '' }),
      h('span', { class: 'sheen-tl-grip sheen-tl-grip-end', 'data-edge': 'end', 'aria-hidden': 'true' }));
    node.addEventListener('pointerdown', function (e) {
      var edge = e.target.getAttribute('data-edge');
      if (!edge) return;
      e.preventDefault();
      var x0 = e.clientX, start = c[edge], dir = isRtl(self) ? -1 : 1;
      var move = function (ev) {
        var d = (ev.clientX - x0) * dir / pps;
        self.trim(tr, c, edge, start + d - c[edge]);
        node.style.insetInlineStart = c.start * pps + 'px';
        node.style.inlineSize = Math.max(4, (c.end - c.start) * pps) + 'px';
      };
      var up = function () {
        window.removeEventListener('pointermove', move);
        window.removeEventListener('pointerup', up);
        emit(self, 'sheen-clipchange', { track: tr, clip: c });
      };
      window.addEventListener('pointermove', move);
      window.addEventListener('pointerup', up);
    });
    node.addEventListener('click', function () { emit(self, 'sheen-select', { track: tr, clip: c }); });
    node.addEventListener('keydown', function (e) {
      var s = arrowStep(e, self), amount = e.ctrlKey ? 0.1 : 0.5;
      if (s && (e.altKey || e.shiftKey) && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) {
        e.preventDefault();
        self.trim(tr, c, e.altKey ? 'start' : 'end', s * amount);
        self.render();
        self.focusClip(c.id);
        emit(self, 'sheen-clipchange', { track: tr, clip: c });
      } else if (s && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) {
        e.preventDefault();
        self.seek(self.playhead + s);
      } else if (e.key === 's' || e.key === 'S') {
        e.preventDefault();
        if (self.splitAt(self.playhead, c.id)) self.focusClip(c.id);
      } else if (e.key === 'Delete' || e.key === 'Backspace') {
        e.preventDefault();
        tr.clips.splice(tr.clips.indexOf(c), 1);
        self.render();
        emit(self, 'sheen-clipdelete', { track: tr, clip: c });
      }
    });
    return node;
  }
  focusClip(id) { var n = this.querySelector('[data-clip="' + id + '"]'); if (n) n.focus(); }
}
define('sheen-timeline', SheenTimeline);

// <sheen-transcript label="Transcript" current="12.4" removed-label="cut" follow>
//   Text-based editing. transcript.words = [{text, start, end, kind: 'word'|'filler'|'pause', removed}] (a pause
//   token's text is given by the page, e.g. "1.4 s"). It is a multi-select listbox: click a word to jump there
//   ("sheen-seek" {time}), Shift+click or Shift+← → to select a run, Delete or Backspace to cut the selection (or put
//   it back if all of it was cut). Fillers and long pauses are highlighted; transcript.removeKind('filler') cuts all of
//   a kind at once. Every change fires "sheen-edit" {removed: [index…], restored: [index…]} after updating words.
//   The word at the current time is marked; with follow it is kept in view.
class SheenTranscript extends HTMLElement {
  static get observedAttributes() { return ['current']; }
  connectedCallback() {
    if (this.listId) return;
    var self = this;
    this.listId = uid('transcript');
    this._words = this._words || [];
    this.active = 0; this.anchor = 0; this.selected = new Set();
    this.setAttribute('role', 'listbox');
    this.setAttribute('aria-multiselectable', 'true');
    this.setAttribute('tabindex', '0');
    if (this.getAttribute('label')) this.setAttribute('aria-label', this.getAttribute('label'));
    this.addEventListener('click', function (e) {
      var w = e.target.closest('[data-i]');
      if (!w) return;
      var i = +w.getAttribute('data-i');
      if (e.shiftKey) self.selectRange(self.anchor, i); else { self.anchor = i; self.selectRange(i, i); emit(self, 'sheen-seek', { time: self.words[i].start }); }
      self.active = i; self.mark();
    });
    this.addEventListener('keydown', function (e) { self.onKey(e); });
    this.render();
  }
  attributeChangedCallback() { if (this.listId) this.paintNow(); }
  get words() { return this._words || []; }
  set words(v) { this._words = Array.isArray(v) ? v : []; if (this.listId) { this.selected = new Set(); this.render(); } }
  selectRange(a, b) {
    this.selected = new Set();
    for (var i = Math.min(a, b); i <= Math.max(a, b); i++) this.selected.add(i);
    this.mark();
  }
  onKey(e) {
    var n = this.words.length, s = arrowStep(e, this);
    if (!n) return;
    if (s && (e.key === 'ArrowLeft' || e.key === 'ArrowRight' || e.key === 'ArrowUp' || e.key === 'ArrowDown')) {
      e.preventDefault();
      this.active = clamp(this.active + s, 0, n - 1);
      if (e.shiftKey) this.selectRange(this.anchor, this.active); else { this.anchor = this.active; this.selectRange(this.active, this.active); }
    } else if (e.key === 'Home' || e.key === 'End') {
      e.preventDefault();
      this.active = e.key === 'Home' ? 0 : n - 1;
      if (e.shiftKey) this.selectRange(this.anchor, this.active); else { this.anchor = this.active; this.selectRange(this.active, this.active); }
    } else if (e.key === 'Enter') {
      e.preventDefault();
      emit(this, 'sheen-seek', { time: this.words[this.active].start });
    } else if (e.key === 'Delete' || e.key === 'Backspace') {
      e.preventDefault();
      this.toggleCut(this.selected.size ? Array.from(this.selected) : [this.active]);
    }
  }
  toggleCut(indices) {
    var words = this.words, allCut = indices.every(function (i) { return words[i] && words[i].removed; });
    var changed = indices.filter(function (i) { return words[i] && !!words[i].removed === allCut; });
    changed.forEach(function (i) { words[i].removed = !allCut; });
    this.render();
    emit(this, 'sheen-edit', allCut ? { removed: [], restored: changed } : { removed: changed, restored: [] });
    return changed;
  }
  removeKind(kind) {
    var idx = [];
    this.words.forEach(function (w, i) { if (w.kind === kind && !w.removed) idx.push(i); });
    if (!idx.length) return [];
    idx.forEach(function (i) { this.words[i].removed = true; }, this);
    this.render();
    emit(this, 'sheen-edit', { removed: idx, restored: [] });
    return idx;
  }
  render() {
    var self = this, cut = this.getAttribute('removed-label');
    var nodes = this.words.map(function (w, i) {
      var label = w.removed && cut ? w.text + ', ' + cut : null;
      return h('span', { class: 'sheen-word sheen-word-' + (w.kind || 'word') + (w.removed ? ' sheen-removed' : ''),
        role: 'option', id: self.listId + '-' + i, 'data-i': String(i), 'aria-selected': 'false', 'aria-label': label, dir: 'auto',
        title: fmtTime(w.start, true), text: w.text });
    });
    var frag = [];
    nodes.forEach(function (n) { frag.push(n, document.createTextNode(' ')); });
    this.replaceChildren.apply(this, frag);
    this.mark();
    this.paintNow();
  }
  mark() {
    var self = this;
    this.querySelectorAll('[data-i]').forEach(function (n) {
      var i = +n.getAttribute('data-i');
      n.setAttribute('aria-selected', self.selected.has(i) ? 'true' : 'false');
      n.classList.toggle('sheen-active', i === self.active);
    });
    if (this.words.length) this.setAttribute('aria-activedescendant', this.listId + '-' + this.active);
  }
  paintNow() {
    var t = parseFloat(this.getAttribute('current')), now = null;
    if (isNaN(t)) return;
    this.querySelectorAll('.sheen-now').forEach(function (n) { n.classList.remove('sheen-now'); });
    for (var i = 0; i < this.words.length; i++) {
      var w = this.words[i];
      if (t >= w.start && t < w.end) { now = this.querySelector('[data-i="' + i + '"]'); break; }
    }
    if (now) {
      now.classList.add('sheen-now');
      if (this.hasAttribute('follow') && now.scrollIntoView) now.scrollIntoView({ block: 'nearest', behavior: reducedMotion() ? 'auto' : 'smooth' });
    }
  }
}
define('sheen-transcript', SheenTranscript);

// ---- 50-node-graph.js
// <sheen-node-graph label="Pipeline" connect-label="Connect from @name: choose a node and press Enter"
//                   connected-label="Connected @from to @to" remove-label="Remove">
//   A small node-graph canvas. graph.nodes = [{id, label, sub, glyph, x, y}] (x, y in px from the inline start and the
//   top), graph.edges = [{from, to}]. Drag a node to move it; drag from its out-port (inline end) to another node to
//   connect them. Each node is a button, so the keyboard works too: ← → ↑ ↓ move the focused node (Shift: farther),
//   C starts a connection from it (then Tab to the target and press Enter; Esc cancels), Delete removes it.
//   A focused edge (Tab reaches them after the nodes) is removed with Delete.
//   Every change fires "sheen-graphchange" {nodes, edges}; "sheen-nodeopen" {node} on double-click.
class SheenNodeGraph extends HTMLElement {
  connectedCallback() {
    if (this.svg) return;
    var self = this;
    this._nodes = this._nodes || []; this._edges = this._edges || [];
    this.svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    this.svg.setAttribute('class', 'sheen-graph-edges');
    this.layer = h('div', { class: 'sheen-graph-nodes' });
    this.live = h('div', { class: 'sheen-visually-hidden', 'aria-live': 'polite' });
    this.replaceChildren(this.svg, this.layer, this.live);
    this.setAttribute('role', 'group');
    if (this.getAttribute('label')) this.setAttribute('aria-label', this.getAttribute('label'));
    this.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && self.connecting) { self.connecting = null; self.classList.remove('sheen-connecting'); self.say(''); }
    });
    this.render();
  }
  get nodes() { return this._nodes || []; }
  set nodes(v) { this._nodes = Array.isArray(v) ? v : []; if (this.svg) this.render(); }
  get edges() { return this._edges || []; }
  set edges(v) { this._edges = Array.isArray(v) ? v : []; if (this.svg) this.render(); }
  say(t) { this.live.textContent = t; }
  changed() { emit(this, 'sheen-graphchange', { nodes: this.nodes, edges: this.edges }); }
  node(id) { return this.nodes.filter(function (n) { return n.id === id; })[0]; }
  connect(from, to) {
    if (!from || !to || from === to) return false;
    if (this.edges.some(function (e) { return e.from === from && e.to === to; })) return false;
    // a pipeline node has one way in and one way out: a new edge replaces the old ones at both ends
    this._edges = this.edges.filter(function (e) { return e.from !== from && e.to !== to; });
    this._edges.push({ from: from, to: to });
    this.render();
    this.say(fill(this.getAttribute('connected-label'), { from: this.node(from).label, to: this.node(to).label }));
    this.changed();
    return true;
  }
  remove(id) {
    this._nodes = this.nodes.filter(function (n) { return n.id !== id; });
    this._edges = this.edges.filter(function (e) { return e.from !== id && e.to !== id; });
    this.render();
    this.changed();
  }
  render() {
    var self = this;
    this.layer.replaceChildren.apply(this.layer, this.nodes.map(function (n) { return self.nodeEl(n); }));
    this.drawEdges();
  }
  nodeEl(n) {
    var self = this;
    var el = h('button', { type: 'button', class: 'sheen-graph-node sheen-glass', 'data-node': n.id,
        style: 'inset-inline-start:' + (n.x || 0) + 'px;inset-block-start:' + (n.y || 0) + 'px' },
      h('span', { class: 'sheen-graph-port sheen-graph-in', 'aria-hidden': 'true' }),
      n.glyph ? glyphOrNone(n.glyph, 20) : null,
      h('span', { class: 'sheen-graph-text' }, h('b', { class: 'sheen-ellipsis', text: n.label || '' }),
        n.sub ? h('small', { class: 'sheen-secondary sheen-ellipsis', text: n.sub }) : null),
      h('span', { class: 'sheen-graph-port sheen-graph-out', 'data-port': 'out', 'aria-hidden': 'true' }));
    el.addEventListener('dblclick', function () { emit(self, 'sheen-nodeopen', { node: n }); });
    el.addEventListener('pointerdown', function (e) {
      var port = e.target.getAttribute('data-port') === 'out', x0 = e.clientX, y0 = e.clientY, nx = n.x || 0, ny = n.y || 0;
      var dir = isRtl(self) ? -1 : 1, moved = false, ghost = null;
      e.preventDefault();
      el.focus();
      var move = function (ev) {
        moved = true;
        if (port) {
          if (!ghost) { ghost = document.createElementNS('http://www.w3.org/2000/svg', 'path'); ghost.setAttribute('class', 'sheen-graph-ghost'); self.svg.appendChild(ghost); }
          var r = self.getBoundingClientRect(), a = self.portPoint(n, 'out');
          var bx = isRtl(self) ? r.right - ev.clientX : ev.clientX - r.left;
          ghost.setAttribute('d', self.curve(a.x, a.y, bx, ev.clientY - r.top));
        } else {
          n.x = Math.max(0, nx + (ev.clientX - x0) * dir); n.y = Math.max(0, ny + ev.clientY - y0);
          el.style.insetInlineStart = n.x + 'px'; el.style.insetBlockStart = n.y + 'px';
          self.drawEdges();
        }
      };
      var up = function (ev) {
        window.removeEventListener('pointermove', move);
        window.removeEventListener('pointerup', up);
        if (ghost) ghost.remove();
        if (port) {
          var target = document.elementFromPoint ? document.elementFromPoint(ev.clientX, ev.clientY) : null;
          var t = target && target.closest ? target.closest('[data-node]') : null;
          if (t) self.connect(n.id, t.getAttribute('data-node'));
        } else if (moved) self.changed();
      };
      window.addEventListener('pointermove', move);
      window.addEventListener('pointerup', up);
    });
    el.addEventListener('keydown', function (e) {
      var big = e.shiftKey ? 40 : 10, dir = isRtl(self) ? -1 : 1, dx = 0, dy = 0;
      if (e.key === 'ArrowLeft') dx = -big * dir; else if (e.key === 'ArrowRight') dx = big * dir;
      else if (e.key === 'ArrowUp') dy = -big; else if (e.key === 'ArrowDown') dy = big;
      if (dx || dy) {
        e.preventDefault();
        n.x = Math.max(0, (n.x || 0) + dx); n.y = Math.max(0, (n.y || 0) + dy);
        el.style.insetInlineStart = n.x + 'px'; el.style.insetBlockStart = n.y + 'px';
        self.drawEdges(); self.changed();
      } else if (e.key === 'c' || e.key === 'C') {
        e.preventDefault();
        self.connecting = n.id; self.classList.add('sheen-connecting');
        self.say(fill(self.getAttribute('connect-label'), { name: n.label }));
      } else if (e.key === 'Enter' && self.connecting && self.connecting !== n.id) {
        e.preventDefault();
        var from = self.connecting; self.connecting = null; self.classList.remove('sheen-connecting');
        self.connect(from, n.id);
        self.focusNode(n.id);
      } else if (e.key === 'Delete' || e.key === 'Backspace') {
        e.preventDefault();
        self.remove(n.id);
      }
    });
    return el;
  }
  focusNode(id) { var el = this.querySelector('[data-node="' + id + '"]'); if (el) el.focus(); }
  size(n) {
    var el = this.querySelector('[data-node="' + n.id + '"]');
    return { w: (el && el.offsetWidth) || 180, h: (el && el.offsetHeight) || 56 };
  }
  portPoint(n, which) {
    var s = this.size(n);
    return { x: (n.x || 0) + (which === 'out' ? s.w : 0), y: (n.y || 0) + s.h / 2 };
  }
  curve(ax, ay, bx, by) {
    var c = Math.max(40, Math.abs(bx - ax) / 2);
    return 'M' + ax + ',' + ay + ' C' + (ax + c) + ',' + ay + ' ' + (bx - c) + ',' + by + ' ' + bx + ',' + by;
  }
  drawEdges() {
    var self = this, w = 0, hh = 0;
    this.nodes.forEach(function (n) { var s = self.size(n); w = Math.max(w, (n.x || 0) + s.w + 60); hh = Math.max(hh, (n.y || 0) + s.h + 40); });
    this.svg.setAttribute('width', String(w)); this.svg.setAttribute('height', String(hh));
    this.layer.style.minBlockSize = hh + 'px';
    this.layer.style.minInlineSize = w + 'px';
    var paths = this.edges.map(function (e) {
      var a = self.node(e.from), b = self.node(e.to);
      if (!a || !b) return null;
      var p1 = self.portPoint(a, 'out'), p2 = self.portPoint(b, 'in');
      var path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      path.setAttribute('d', self.curve(p1.x, p1.y, p2.x, p2.y));
      path.setAttribute('class', 'sheen-graph-edge');
      path.setAttribute('tabindex', '0');
      path.setAttribute('role', 'button');
      path.setAttribute('aria-label', (a.label || '') + ' → ' + (b.label || '') + (self.getAttribute('remove-label') ? ' (' + self.getAttribute('remove-label') + ')' : ''));
      path.addEventListener('keydown', function (ev) {
        if (ev.key === 'Delete' || ev.key === 'Backspace') {
          ev.preventDefault();
          self._edges = self.edges.filter(function (x) { return x !== e; });
          self.drawEdges(); self.changed();
        }
      });
      return path;
    }).filter(Boolean);
    this.svg.replaceChildren.apply(this.svg, paths);
  }
  // the nodes in pipeline order: follow the edges from the node nothing points to (unlinked nodes go last, by x)
  order() {
    var edges = this.edges, next = {}, hasIn = {};
    edges.forEach(function (e) { next[e.from] = e.to; hasIn[e.to] = true; });
    var seen = {}, out = [];
    var starts = this.nodes.filter(function (n) { return !hasIn[n.id]; }).sort(function (a, b) { return (a.x || 0) - (b.x || 0); });
    starts.forEach(function (s) { for (var id = s.id; id && !seen[id]; id = next[id]) { seen[id] = true; out.push(id); } });
    this.nodes.forEach(function (n) { if (!seen[n.id]) out.push(n.id); });
    return out;
  }
}
define('sheen-node-graph', SheenNodeGraph);

// ---- 60-tour.js
// <sheen-tour label="Welcome tour" next-label="Next" back-label="Back" done-label="Done" skip-label="Skip"
//             step-label="@n of @all">
//   A short guided tour. tour.steps = [{target: 'CSS selector', title, text}]; tour.start() / tour.stop().
//   Each step dims the page around its target and shows a glass card beside it (a non-modal dialog that keeps focus
//   inside while open): Enter or Next moves on, Back goes back, Esc or Skip ends. A step whose target is missing is
//   shown in the middle. Targets with display: contents have no box, so point at a child instead.
//   Fires "sheen-tour-step" {index} and "sheen-tour-end" {completed: true|false}.
class SheenTour extends HTMLElement {
  connectedCallback() {
    if (this.card) return;
    var self = this;
    this._steps = this._steps || [];
    this.index = 0;
    this.spot = h('div', { class: 'sheen-tour-spot', 'aria-hidden': 'true' });
    this.titleEl = h('h2', { class: 'sheen-headline', id: uid('tour-title') });
    this.textEl = h('p', { class: 'sheen-secondary' });
    this.countEl = h('span', { class: 'sheen-footnote sheen-tertiary sheen-num' });
    this.back = h('button', { type: 'button', class: 'sheen-button sheen-small', text: this.getAttribute('back-label') || '', onclick: function () { self.go(self.index - 1); } });
    this.next = h('button', { type: 'button', class: 'sheen-button sheen-small sheen-glass-prominent', onclick: function () { self.go(self.index + 1); } });
    this.skip = h('button', { type: 'button', class: 'sheen-button sheen-small sheen-tour-skip', text: this.getAttribute('skip-label') || '', onclick: function () { self.stop(false); } });
    this.card = h('div', { class: 'sheen-tour-card sheen-glass', role: 'dialog', 'aria-modal': 'false', 'aria-labelledby': this.titleEl.id, tabindex: '-1' },
      this.countEl, this.titleEl, this.textEl, h('div', { class: 'sheen-row sheen-tour-actions' }, this.skip, h('span', { class: 'sheen-tour-gap' }), this.back, this.next));
    this.replaceChildren(this.spot, this.card);
    this.hidden = true;
    this.card.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { e.preventDefault(); self.stop(false); }
      else if (e.key === 'Enter' && e.target === self.card) { e.preventDefault(); self.go(self.index + 1); }
      else if (e.key === 'Tab') {
        var f = Array.prototype.slice.call(self.card.querySelectorAll('button:not([hidden])'));
        if (!f.length) return;
        if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
        else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
      }
    });
    this.onResize = function () { if (!self.hidden) self.place(); };
    window.addEventListener('resize', this.onResize);
  }
  disconnectedCallback() { window.removeEventListener('resize', this.onResize); }
  get steps() { return this._steps || []; }
  set steps(v) { this._steps = Array.isArray(v) ? v : []; }
  get running() { return !this.hidden; }
  start(i) { this.hidden = false; this.go(i || 0); }
  stop(completed) {
    if (this.hidden) return;
    this.hidden = true;
    emit(this, 'sheen-tour-end', { completed: !!completed });
  }
  go(i) {
    if (i >= this.steps.length) { this.stop(true); return; }
    this.index = clamp(i, 0, this.steps.length - 1);
    var s = this.steps[this.index];
    this.titleEl.textContent = s.title || '';
    this.textEl.textContent = s.text || '';
    this.countEl.textContent = fill(this.getAttribute('step-label') || '', { n: this.index + 1, all: this.steps.length });
    this.back.hidden = this.index === 0;
    this.next.textContent = this.getAttribute(this.index === this.steps.length - 1 ? 'done-label' : 'next-label') || '';
    var t = s.target ? document.querySelector(s.target) : null;
    if (t && t.scrollIntoView) t.scrollIntoView({ block: 'center', behavior: reducedMotion() ? 'auto' : 'smooth' });
    this.place();
    this.card.focus();
    emit(this, 'sheen-tour-step', { index: this.index });
  }
  place() {
    var s = this.steps[this.index] || {}, t = s.target ? document.querySelector(s.target) : null;
    var r = t ? t.getBoundingClientRect() : null, pad = 8;
    if (!r || (!r.width && !r.height)) {
      this.spot.hidden = true;
      this.card.classList.add('sheen-tour-center');
      this.card.style.top = ''; this.card.style.insetInlineStart = '';
      return;
    }
    this.spot.hidden = false;
    this.card.classList.remove('sheen-tour-center');
    this.spot.style.top = (r.top - pad) + 'px';
    this.spot.style.insetInlineStart = (isRtl(this) ? window.innerWidth - r.right - pad : r.left - pad) + 'px';
    this.spot.style.width = (r.width + pad * 2) + 'px';
    this.spot.style.height = (r.height + pad * 2) + 'px';
    // below the target, else above it, else beside it (after, then before), else over a target that fills the screen;
    // start/end are measured from the inline-start side of the window, so the same rules hold right to left
    var cardH = this.card.offsetHeight || 180, cardW = this.card.offsetWidth || 360, W = window.innerWidth, H = window.innerHeight;
    var gap = 16, rtl = isRtl(this), start = rtl ? W - r.right : r.left, end = rtl ? W - r.left : r.right, top, at;
    if (r.bottom + gap + cardH < H) { top = r.bottom + gap; at = start; }
    else if (r.top - gap - cardH > 0) { top = r.top - gap - cardH; at = start; }
    else if (end + gap + cardW < W) { top = r.top; at = end + gap; }
    else if (start - gap - cardW > 0) { top = r.top; at = start - gap - cardW; }
    else { top = H - cardH - 24; at = (W - cardW) / 2; }
    this.card.style.top = clamp(top, 12, Math.max(12, H - cardH - 12)) + 'px';
    this.card.style.insetInlineStart = clamp(at, 12, Math.max(12, W - cardW - 12)) + 'px';
  }
}
define('sheen-tour', SheenTour);

// ---- 70-hover-card.js
// <sheen-hover-card label="Customer details" delay="350"> … </sheen-hover-card>
//   A card of facts and quick actions beside a link. card.attach(trigger) joins it to one element at a time.
//   Hover opens it after the delay, so moving across a table sends nothing; focus and Space open it with no pointer; a
//   touch never does. It stays while the pointer is over it, and Esc closes it from anywhere while it is open (WCAG
//   1.4.13), giving focus back to the trigger when focus was inside the card. It closes when the keyboard leaves it.
//   It is placed again when its content changes size, and never grows taller than the window. A click on the trigger
//   closes it and drops a pending open, so what the click opens gets the next Esc.
//   Fires "sheen-hover-open" {trigger} just before it shows, which is when to load the facts, and "sheen-hover-close".
var HOVER_LEAVE_MS = 200;
var HOVER_DELAY_MS = 350;
var HOVER_GAP = 8;
var HOVER_MARGIN = 12;

class SheenHoverCard extends HTMLElement {
  connectedCallback() {
    if (!this.wired) this.wire();
    if (this.pending) { var t = this.pending; this.pending = null; this.attach(t); }
  }
  // Listeners on the card itself are added once, so moving the card in the page adds no second set.
  wire() {
    var self = this;
    this.wired = true;
    this.hidden = true;
    this.classList.add('sheen-glass');
    this.setAttribute('role', 'dialog');
    this.setAttribute('aria-modal', 'false');
    this.setAttribute('aria-label', this.getAttribute('label') || '');
    this.tabIndex = -1;
    this.addEventListener('pointerenter', function () { window.clearTimeout(self.leaveTimer); });
    this.addEventListener('pointerleave', function () { self.leaveSoon(); });
    this.addEventListener('focusout', function (e) { self.focusLeft(e); });
    // While open, Esc closes it wherever focus is. Capture runs before any layer the card sits in, and the handled
    // key is marked, so one Esc closes only this card.
    this.onDocKey = function (e) {
      if (e.key !== 'Escape' || e.defaultPrevented || self.hidden) return;
      e.preventDefault();
      var inside = self.contains(document.activeElement);
      self.close();
      if (inside && self.trigger) self.trigger.focus();
    };
  }
  static get observedAttributes() { return ['label']; }
  attributeChangedCallback(name, was, now) { this.setAttribute('aria-label', now || ''); }
  get delay() {
    var d = parseInt(this.getAttribute('delay'), 10);
    return isNaN(d) || d < 0 ? HOVER_DELAY_MS : d;
  }
  get ready() { return this.isConnected && this.wired; }
  attach(trigger) {
    if (!this.ready) { this.pending = trigger; return; }
    var self = this;
    this.detach();
    this.trigger = trigger;
    trigger.setAttribute('aria-haspopup', 'dialog');
    trigger.setAttribute('aria-expanded', 'false');
    this.onEnter = function (e) {
      if (e.pointerType === 'touch') return;
      window.clearTimeout(self.leaveTimer);
      window.clearTimeout(self.openTimer);
      self.openTimer = window.setTimeout(function () { self.open(); }, self.delay);
    };
    this.onLeave = function () { window.clearTimeout(self.openTimer); self.leaveSoon(); };
    this.onKey = function (e) {
      if (e.key === ' ' && self.hidden) {
        e.preventDefault();
        self.open();
        var first = self.querySelector('a[href],button:not([disabled]),input,select,textarea');
        (first || self).focus();
      }
    };
    this.onBlur = function (e) { self.focusLeft(e); };
    // A click on the trigger chose the record: the card gives way to whatever the click opens.
    this.onPress = function () { self.close(); };
    trigger.addEventListener('pointerenter', this.onEnter);
    trigger.addEventListener('click', this.onPress);
    trigger.addEventListener('pointerleave', this.onLeave);
    trigger.addEventListener('keydown', this.onKey);
    trigger.addEventListener('focusout', this.onBlur);
  }
  // Leaves the old trigger as it found it: closed, no pending open, no popup attributes, no listeners.
  detach() {
    window.clearTimeout(this.openTimer);
    window.clearTimeout(this.leaveTimer);
    if (!this.trigger) return;
    this.close();
    this.trigger.removeEventListener('pointerenter', this.onEnter);
    this.trigger.removeEventListener('pointerleave', this.onLeave);
    this.trigger.removeEventListener('keydown', this.onKey);
    this.trigger.removeEventListener('focusout', this.onBlur);
    this.trigger.removeEventListener('click', this.onPress);
    this.trigger.removeAttribute('aria-expanded');
    this.trigger.removeAttribute('aria-haspopup');
    this.trigger = null;
  }
  // Moving the card in the page keeps its trigger: it is joined again when the card is back on the page.
  disconnectedCallback() {
    var t = this.trigger;
    this.detach();
    if (t) this.pending = t;
  }
  // Focus went somewhere that is neither the card nor its trigger: the keyboard has left, so the card closes.
  focusLeft(e) {
    var to = e.relatedTarget;
    if (this.hidden || !to) return;
    if (this.contains(to) || (this.trigger && this.trigger.contains(to))) return;
    this.close();
  }
  leaveSoon() {
    var self = this;
    window.clearTimeout(this.leaveTimer);
    this.leaveTimer = window.setTimeout(function () { self.close(); }, HOVER_LEAVE_MS);
  }
  open() {
    if (!this.hidden) return;
    var self = this;
    emit(this, 'sheen-hover-open', { trigger: this.trigger });
    this.hidden = false;
    if (this.trigger) this.trigger.setAttribute('aria-expanded', 'true');
    document.addEventListener('keydown', this.onDocKey, true);
    // The facts usually arrive after sheen-hover-open, so the card is placed again whenever its size changes.
    if (window.ResizeObserver) {
      this.sizeWatch = new window.ResizeObserver(function () { self.place(); });
      this.sizeWatch.observe(this);
    }
    this.place();
  }
  close() {
    window.clearTimeout(this.openTimer);
    if (this.hidden) return;
    this.hidden = true;
    document.removeEventListener('keydown', this.onDocKey, true);
    if (this.sizeWatch) { this.sizeWatch.disconnect(); this.sizeWatch = null; }
    if (this.trigger) this.trigger.setAttribute('aria-expanded', 'false');
    emit(this, 'sheen-hover-close', {});
  }
  // Where a fixed card's top-start corner sits on screen when its top and start are 0. That is the window's corner,
  // unless an ancestor holds fixed children itself (backdrop-filter on .sheen-glass, a transform, a filter).
  origin(rtl) {
    this.style.top = '0px';
    this.style.insetInlineStart = '0px';
    var b = this.getBoundingClientRect();
    if (!b.width && !b.height) return { top: 0, start: 0 }; // no layout to measure: nothing to correct
    return { top: b.top, start: rtl ? window.innerWidth - b.right : b.left };
  }
  place() {
    if (!this.trigger) return;
    var r = this.trigger.getBoundingClientRect(), W = window.innerWidth, H = window.innerHeight;
    var w = this.offsetWidth || 300, hh = this.offsetHeight || 200, rtl = isRtl(this);
    var start = rtl ? W - r.right : r.left;
    var top = r.bottom + HOVER_GAP + hh < H ? r.bottom + HOVER_GAP : r.top - HOVER_GAP - hh;
    var o = this.origin(rtl);
    this.style.top = (clamp(top, HOVER_MARGIN, Math.max(HOVER_MARGIN, H - hh - HOVER_MARGIN)) - o.top) + 'px';
    this.style.insetInlineStart = (clamp(start, HOVER_MARGIN, Math.max(HOVER_MARGIN, W - w - HOVER_MARGIN)) - o.start) + 'px';
  }
}
define('sheen-hover-card', SheenHoverCard);

// ---- 71-side-panel.js
// <sheen-side-panel label="Booking" close-label="Close"> … </sheen-side-panel>
//   A panel on the end edge (the left in Arabic) with no backdrop, so the page behind keeps its scroll, filters and
//   selection. panel.open() and panel.close(). It takes focus when it opens, and Esc or the close button gives it back
//   to what had focus before the first open(). Children added at any time go into its body, whatever the loading order.
//   heading="Filters" puts that title and the close button on one row above the body (0.7.0).
//   modal dims the page behind it: a press on the dim closes it, Tab stays inside while it is open, and focus that lands
//   outside comes back in (0.7.0). Hidden by its attribute, it takes its dim away too; moved while open, it keeps one.
//   --sheen-panel-size sets its width (440px by default); class="sheen-small" makes it 400px wide, for filters and editors;
//   class="sheen-large" 880px (0.14.0), for a form beside its preview.
//   While it is open, a <sheen-toaster position="top"> sits at its start edge, from its size token (0.15.0, CSS only).
//   closable="false" leaves the close button out, for a panel whose own buttons close it (an editor with Cancel); Esc, a press
//   on the dim and close() still close it (0.16.2).
//   Fires "sheen-panel-close".
class SheenSidePanel extends HTMLElement {
  connectedCallback() {
    if (this.body) { if (!this.hidden && this.hasAttribute('modal')) this.shade(); return; }
    var self = this;
    this.body = h('div', { class: 'sheen-panel-body' });
    this.closeButton = h('button', { type: 'button', class: 'sheen-button sheen-small sheen-panel-close', 'aria-label': this.getAttribute('close-label') || '', onclick: function () { self.close(); } }, glyph('close', 18));
    this.top = h('div', { class: 'sheen-panel-top' });
    this.adopt();
    this.frame();
    this.appendChild(this.body);
    // Children that arrive later (the parser after an early script, or a page filling it in) move into the body too.
    if (window.MutationObserver) {
      this.watch = new window.MutationObserver(function () { self.adopt(); });
      this.watch.observe(this, { childList: true });
    }
    this.classList.add('sheen-glass');
    this.setAttribute('role', 'dialog');
    this.setAttribute('aria-modal', 'false');
    this.setAttribute('aria-label', this.getAttribute('label') || '');
    this.tabIndex = -1;
    this.hidden = true;
    // An inner layer (a menu, a hover card) that handled Esc marks it, so one Esc closes only that layer.
    this.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !e.defaultPrevented) { e.preventDefault(); self.close(); }
      else if (e.key === 'Tab' && self.hasAttribute('modal')) self.trap(e);
    });
  }
  disconnectedCallback() { this.undim(); }
  adopt() {
    var self = this;
    Array.prototype.slice.call(this.childNodes).forEach(function (n) {
      if (n !== self.closeButton && n !== self.body && n !== self.top) self.body.appendChild(n);
    });
  }
  // With a heading: the title and the close button on one row. Without: the close button alone, as before 0.7.0.
  // An empty heading is no heading. The headed look keys on sheen-headed, which only a real heading sets. closable="false"
  // leaves the close button out of either (0.16.2).
  frame() {
    var heading = this.getAttribute('heading');
    var closable = this.getAttribute('closable') !== 'false';
    this.classList.toggle('sheen-headed', !!heading);
    if (!closable && this.closeButton.parentNode) this.closeButton.remove();
    if (heading) {
      var title = h('h2', { class: 'sheen-panel-title', text: heading });
      if (closable) this.top.replaceChildren(title, this.closeButton); else this.top.replaceChildren(title);
      this.insertBefore(this.top, this.firstChild);
    } else {
      if (this.top.parentNode) this.top.remove();
      if (closable) this.insertBefore(this.closeButton, this.firstChild);
    }
  }
  static get observedAttributes() { return ['label', 'close-label', 'heading', 'hidden', 'closable']; }
  attributeChangedCallback(name, was, now) {
    if (name === 'hidden') { if (now !== null) this.undim(); }
    else if (name === 'label') this.setAttribute('aria-label', now || '');
    else if (!this.closeButton) return;
    else if (name === 'heading' || name === 'closable') this.frame();
    else this.closeButton.setAttribute('aria-label', now || '');
  }
  open() {
    // Opened again from inside (a next-record button), it keeps the first opener.
    if (this.hidden) this.opener = document.activeElement;
    this.hidden = false;
    this.setAttribute('aria-modal', this.hasAttribute('modal') ? 'true' : 'false');
    if (this.hasAttribute('modal')) this.shade();
    // A modal panel puts focus on its first control (the close button); otherwise the panel itself takes it (0.4.0).
    var first = this.hasAttribute('modal') ? this.focusables()[0] : null;
    (first || this).focus();
  }
  // The dim behind a modal panel, and a guard that brings focus landing outside back in. Another dialog or popover keeps
  // the focus it takes.
  shade() {
    var self = this;
    if (!this.dim) {
      this.dim = h('div', { class: 'sheen-panel-dim', 'aria-hidden': 'true', onclick: function () { self.close(); } });
      this.parentNode.insertBefore(this.dim, this);
    }
    if (!this.guard) {
      this.guard = function (e) {
        var t = e.target;
        if (self.contains(t) || (t && t.nodeType === 1 && t.closest('[role="dialog"],dialog,[popover]'))) return;
        (self.focusables()[0] || self).focus();
      };
      document.addEventListener('focusin', this.guard);
    }
  }
  close() {
    this.undim();
    if (this.hidden) return;
    this.hidden = true;
    emit(this, 'sheen-panel-close', {});
    if (this.opener && this.opener.focus) this.opener.focus();
  }
  undim() {
    if (this.dim) { this.dim.remove(); this.dim = null; }
    if (this.guard) { document.removeEventListener('focusin', this.guard); this.guard = null; }
  }
  // The controls Tab stops on, in order: not disabled, hidden or taken out with tabindex -1, and one radio per group (its
  // checked radio, or its first while none is checked). Tab from the last goes to the first, Shift+Tab from the first to
  // the last.
  focusables() {
    var all = Array.prototype.slice.call(this.querySelectorAll('button,[href],input,select,textarea,[tabindex]')).filter(function (el) {
      return !el.disabled && el.tabIndex >= 0 && el.type !== 'hidden' && !el.closest('[hidden]') &&
        (typeof el.checkVisibility !== 'function' || el.checkVisibility({ visibilityProperty: true }));
    });
    var stop = {};
    all.forEach(function (el) { if (el.type === 'radio' && el.name && (el.checked || !(el.name in stop))) stop[el.name] = el; });
    return all.filter(function (el) { return el.type !== 'radio' || !el.name || stop[el.name] === el; });
  }
  trap(e) {
    var all = this.focusables();
    if (!all.length) return;
    var first = all[0], last = all[all.length - 1], at = document.activeElement;
    if (e.shiftKey && (at === first || at === this)) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && at === last) { e.preventDefault(); first.focus(); }
  }
}
define('sheen-side-panel', SheenSidePanel);

// ---- 72-scope-picker.js
// <sheen-scope-picker label="Zones" all-label="All" chosen-label="Only these" except-label="All except"
//                     search-label="Search" empty-label="Nothing found" remove-label="Remove @label"
//                     loading-label="Searching…" error-label="Couldn't search" result="Applies to 43 of 46 zones"
//                     hint="New items stay out until added">
//   Chooses a rule, not a list. picker.groups = [{id, label, items: [{id, label}], total}].
//   picker.value = {mode: 'all'|'only'|'all_except', include: [ids], exclude: [ids]}. A whole group is stored as the
//   group's id, so something added to that group later joins the rule. The page works out the result line and its hint
//   and sets them. A value carries only the list its mode reads (none for all); the picks of the other modes are kept
//   inside, so switching back restores them. Fires "sheen-scope-change" with the value.
//   0.10.0, the look of the mockups: the modes are a segmented bar (still one radio group: arrows move, Tab enters once),
//   a chip per pick under the search (a press removes it; remove-label, "@label" filled, names it), each group row ends
//   in its count ("1 / 3"), and the foot holds the result in bold over the hint. select-shown-label adds the "Select all
//   shown" button of 0.4.0; without it the button stays hidden.
//   Lists that grow: a group's total is how many members it has in all, so a group the page loaded only in part still
//   counts "1 / 12" and picking every row it shows never turns into the whole group. Typing fires sheen-scope-query
//   {query, signal, respond} once the person stops for delay ms (TYPING_PAUSE_MS by default, 05-typing.js; the first ask goes at once). A handler
//   that calls respond(groups), or respond with a promise of them, during the event takes the search over: the picker
//   shows the groups it is given and no longer filters its own. An async handler that answers after an await calls
//   event.preventDefault() first. A newer ask aborts the signal and drops the older answer. While an answer is
//   out the list is aria-busy and loading-label shows; a promise that rejects shows error-label, and Enter asks again.
//   Without a handler the picker filters groups itself, as before. An empty search shows groups again without asking.
//   The picker counts and names only what it was given (groups and every answer), so the page gives it each picked item
//   in its group; a group picked whole whose members it doesn't all know keeps its rows ticked and locked. Setting groups
//   again replaces the members of each group it carries in full, so a member that moved stops counting where it was.
class SheenScopePicker extends HTMLElement {
  connectedCallback() {
    // Back on the page (moved by a framework): leaving it aborted the ask that was out, so its loading line goes.
    if (this.list) { this.draw(); return; }
    var self = this, name = uid('scope');
    this._groups = this._groups || [];
    this._value = this._value || { mode: 'all', include: [], exclude: [] };
    this.know(this._groups);
    this.query = '';
    this.asked = '';
    this.answer = null;
    this.seq = 0;
    this.radios = [['all', 'all-label'], ['only', 'chosen-label'], ['all_except', 'except-label']].map(function (m) {
      return h('label', { class: 'sheen-scope-mode' }, h('input', { type: 'radio', name: name, value: m[0], onchange: function () { self.setMode(m[0]); } }), h('span', { text: self.getAttribute(m[1]) || '' }));
    });
    this.search = h('input', { type: 'search', class: 'sheen-scope-search', autocomplete: 'off', 'aria-label': this.getAttribute('search-label') || '', placeholder: this.getAttribute('search-label') || '',
      onkeydown: function (e) { if (e.key === 'Enter' && self.failed && !ofInputMethod(e)) { e.preventDefault(); self.ask(); } } });
    whenTyped(this.search, function () { self.askSoon(self.search.value); });
    this.shown = h('button', { type: 'button', class: 'sheen-button sheen-small sheen-scope-shown', text: this.getAttribute('select-shown-label') || '', onclick: function () { self.selectShown(); } });
    this.shown.hidden = !this.getAttribute('select-shown-label');
    this.tools = h('div', { class: 'sheen-scope-tools' }, this.search, this.shown);
    this.chips = h('div', { class: 'sheen-scope-chips' });
    this.note = h('p', { class: 'sheen-scope-note', 'aria-live': 'polite' });
    this.list = h('div', { class: 'sheen-scope-list' });
    this.body = h('div', { class: 'sheen-scope-body' }, this.tools, this.chips, this.note, this.list);
    this.result = h('b', { class: 'sheen-scope-result', text: this.getAttribute('result') || '' });
    this.hint = h('small', { class: 'sheen-scope-hint', text: this.getAttribute('hint') || '' });
    this.status = h('p', { class: 'sheen-scope-foot', role: 'status' }, this.result, this.hint);
    var bar = h('div', { class: 'sheen-scope-segments' }, this.radios[0], this.radios[1], this.radios[2]);
    this.replaceChildren(h('fieldset', { class: 'sheen-scope-modes' }, h('legend', { text: this.getAttribute('label') || '' }), bar), this.body, this.status);
    this.draw();
  }
  disconnectedCallback() { this.halt(); this.busy = false; }
  static get observedAttributes() { return ['result', 'hint', 'label', 'all-label', 'chosen-label', 'except-label', 'search-label', 'select-shown-label', 'empty-label', 'remove-label', 'loading-label', 'error-label']; }
  attributeChangedCallback(name, was, now) {
    if (!this.status) return;
    var text = now || '';
    if (name === 'result') { this.result.textContent = text; this.drawFoot(); }
    else if (name === 'hint') { this.hint.textContent = text; this.drawFoot(); }
    else if (name === 'label') this.querySelector('legend').textContent = text;
    else if (name === 'search-label') { this.search.setAttribute('aria-label', text); this.search.placeholder = text; }
    else if (name === 'select-shown-label') { this.shown.textContent = text; this.shown.hidden = !text; }
    else if (name === 'empty-label' || name === 'remove-label' || name === 'loading-label' || name === 'error-label') this.draw();
    else this.radios[['all-label', 'chosen-label', 'except-label'].indexOf(name)].lastChild.textContent = text;
  }
  get groups() { return this._groups || []; }
  set groups(v) { this._groups = Array.isArray(v) ? v : []; this.know(this._groups); if (this.list) this.draw(); }
  get value() { return this.rule(); }
  set value(v) { this._value = { mode: v.mode, include: (v.include || []).slice(), exclude: (v.exclude || []).slice() }; if (this.list) this.draw(); }
  // In "only" the picks live in include, in "all except" in exclude.
  get picks() { return this._value.mode === 'only' ? this._value.include : this._value.exclude; }
  set picks(v) { if (this._value.mode === 'only') this._value.include = v; else this._value.exclude = v; }
  // The page's groups set what the picker knows of each group they carry in full, so a member that left a group stops
  // counting there (a framework sets groups again after every change). A group loaded in part, with fewer items than its
  // total, adds to the members the answers brought.
  know(groups) {
    this.known = this.known || {};
    (groups || []).forEach(function (g) {
      if (g && g.id != null && (g.total == null || (g.items || []).length >= g.total)) delete this.known[g.id];
    }, this);
    this.learn(groups);
  }
  // What the picker knows of each group, from groups and every answer: its label, its total and the members it has seen;
  // and the name of every pick it has seen, which a chip keeps after the search that brought it clears.
  learn(groups) {
    var known = this.known = this.known || {}, names = this.names = this.names || {};
    (groups || []).forEach(function (g) {
      if (!g || g.id == null) return;
      var k = known[g.id] || (known[g.id] = { label: g.label, total: 0, members: {}, order: [] });
      k.label = names[g.id] = g.label;
      (g.items || []).forEach(function (i) { if (!(i.id in k.members)) k.order.push(i.id); k.members[i.id] = names[i.id] = i.label; });
      if (g.total != null) k.total = g.total;
    });
  }
  members(group) { var k = this.known[group.id]; return k ? k.order : group.items.map(function (i) { return i.id; }); }
  // The page's total when it gave one, else the members the picker has seen.
  total(group) {
    var k = this.known[group.id];
    if (group.total != null) return group.total;
    return k && k.total ? k.total : this.members(group).length;
  }
  whole(group) { return this.picks.indexOf(group.id) >= 0; }
  picked(group, item) { return this.whole(group) || (item != null && this.picks.indexOf(item.id) >= 0); }
  // How many of the group's members the rule picks.
  count(group) {
    if (this.whole(group)) return this.total(group);
    var picks = this.picks;
    return this.members(group).filter(function (id) { return picks.indexOf(id) >= 0; }).length;
  }
  // A group picked whole can be split into its other members only when the picker knows every one of them.
  locked(group) { return this.whole(group) && this.members(group).length < this.total(group); }
  label(id) { return this.names && id in this.names ? this.names[id] : String(id); }
  setMode(mode) {
    this._value.mode = mode;
    this.draw();
    this.changed();
  }
  rule() {
    var v = this._value;
    return { mode: v.mode, include: v.mode === 'only' ? v.include.slice() : [], exclude: v.mode === 'all_except' ? v.exclude.slice() : [] };
  }
  changed() { emit(this, 'sheen-scope-change', this.rule()); }
  // The groups on screen: the page's answer to the search, or groups filtered here.
  current() { return this.answer || this.groups; }
  visible(group) {
    if (this.answer) return group.items || [];
    var q = this.query;
    if (!q || group.label.toLowerCase().indexOf(q) >= 0) return group.items;
    return group.items.filter(function (i) { return i.label.toLowerCase().indexOf(q) >= 0; });
  }
  setGroup(group, on) {
    var inGroup = this.members(group).concat(group.id);
    var rest = this.picks.filter(function (p) { return inGroup.indexOf(p) < 0; });
    this.picks = on ? rest.concat(group.id) : rest;
  }
  setItem(group, item, on) {
    if (this.locked(group)) return;
    var picks = this.picks, whole = this.whole(group);
    var ids = this.members(group).filter(function (id) { return whole || picks.indexOf(id) >= 0; });
    ids = on ? (ids.indexOf(item.id) < 0 ? ids.concat(item.id) : ids) : ids.filter(function (id) { return id !== item.id; });
    // Every member picked turns into the group, but only when the picker knows them all: a group loaded in part keeps
    // its rows by name.
    if (ids.length === this.total(group) && this.members(group).length >= this.total(group)) { this.setGroup(group, true); return; }
    this.setGroup(group, false);
    this.picks = this.picks.concat(ids);
  }
  selectShown() {
    this.current().forEach(function (group) {
      var shown = this.visible(group);
      if (!shown.length) return; // a group with nothing on screen is never picked unseen
      if (shown.length === this.total(group) && this.members(group).length >= this.total(group)) this.setGroup(group, true);
      else shown.forEach(function (i) { this.setItem(group, i, true); }, this);
    }, this);
    this.draw();
    this.changed();
  }
  // A chip's press: the pick goes, and drawing moves focus to the next chip (or the search box after the last one). The
  // chip takes focus first, as a press doesn't focus a button in every browser.
  unpick(id, chip) {
    chip.focus();
    this.picks = this.picks.filter(function (p) { return p !== id; });
    this.draw();
    this.changed();
  }
  // ---- the search the page answers
  askSoon(text) {
    this.query = text.trim().toLowerCase();
    this.asked = text.trim();
    this.halt();
    this.failed = false;
    if (!this.asked) { this.answer = null; this.busy = false; this.draw(); return; }
    if (!this.remote) { if (!this.ask()) this.draw(); return; }
    var self = this;
    this.busy = true;
    this.draw();
    this.timer = setTimeout(function () { self.timer = null; self.ask(); }, typingPause(this));
  }
  // Fires one ask; true when a handler took it: it answered (at once or with a promise), or it called preventDefault()
  // and will answer later, as an async handler does after its await.
  ask() {
    var self = this, seq = ++this.seq, ctl = typeof AbortController === 'function' ? new AbortController() : null, said = false;
    this.drop();
    this.ctl = ctl;
    this.failed = false;
    var ev = new CustomEvent('sheen-scope-query', { bubbles: true, cancelable: true, detail: { query: this.asked, signal: ctl && ctl.signal, respond: function (answer) { said = true; self.take(seq, ctl, answer); } } });
    this.dispatchEvent(ev);
    if (!said && ev.defaultPrevented) {
      said = this.remote = this.busy = true;
      this.draw();
    }
    return said;
  }
  take(seq, ctl, answer) {
    var self = this;
    if (seq !== this.seq || (ctl && ctl.signal.aborted)) return;
    this.remote = true;
    if (answer && typeof answer.then === 'function') {
      this.busy = true;
      this.draw();
      answer.then(function (a) { self.take(seq, ctl, a); }, function () {
        if (seq !== self.seq || (ctl && ctl.signal.aborted)) return;
        self.busy = false;
        self.failed = true;
        self.draw();
      });
      return;
    }
    var groups = Array.isArray(answer) ? answer : [];
    this.busy = false;
    this.learn(groups);
    this.answer = this.asked ? groups : null;
    this.draw();
  }
  // Stops the wait before the next ask and the ask that is out.
  halt() {
    if (this.timer) { clearTimeout(this.timer); this.timer = null; }
    this.drop();
  }
  // Aborts the ask that is out, so its answer never shows.
  drop() {
    if (this.ctl) { this.ctl.abort(); this.ctl = null; }
  }
  // ---- drawing
  box(group, id, label, checked, change, cls) {
    var input = h('input', { type: 'checkbox', value: id, 'data-group': group.id, onchange: change });
    input.checked = checked;
    return { input: input, row: h('label', { class: cls }, input, h('span', { text: label })) };
  }
  drawFoot() { this.status.hidden = !this.result.textContent && !this.hint.textContent; }
  drawChips() {
    var self = this, words = this.getAttribute('remove-label');
    this.chips.replaceChildren();
    this.picks.forEach(function (id) {
      var label = self.label(id);
      self.chips.appendChild(h('button', { type: 'button', class: 'sheen-scope-chip', 'data-value': id, 'aria-label': words ? fill(words, { label: label }) : null, title: words ? fill(words, { label: label }) : null, onclick: function (e) { self.unpick(id, e.currentTarget); } },
        h('span', { text: label }), glyph('close', 12)));
    });
    this.chips.hidden = !this.chips.children.length;
  }
  draw() {
    var self = this, mode = this._value.mode, choosing = mode !== 'all';
    var a = document.activeElement, focused = this.list.contains(a) ? { value: a.value, group: a.getAttribute('data-group') } : null;
    var chip = a && a.parentNode === this.chips ? { value: a.getAttribute('data-value'), index: Array.prototype.indexOf.call(this.chips.children, a) } : null;
    this.radios.forEach(function (r) { var i = r.querySelector('input'); i.checked = i.value === mode; });
    this.body.hidden = !choosing;
    this.list.replaceChildren();
    this.drawFoot();
    if (!choosing) { this.chips.replaceChildren(); this.note.hidden = true; return; }
    this.drawChips();
    // Drawing replaces the chips too (a framework sets value again after every change), so a focused chip keeps focus:
    // the same pick, else the chip now in its place, else the search box once none is left.
    if (chip) {
      var chips = this.chips.children;
      var same = Array.prototype.find.call(chips, function (c) { return c.getAttribute('data-value') === chip.value; });
      (same || chips[Math.min(chip.index, chips.length - 1)] || this.search).focus();
    }
    var waiting = this.busy && this.getAttribute('loading-label'), failed = this.failed && this.getAttribute('error-label');
    this.note.textContent = failed || waiting || '';
    this.note.hidden = !this.note.textContent;
    this.note.classList.toggle('sheen-danger', !!failed);
    if (this.busy) this.list.setAttribute('aria-busy', 'true'); else this.list.removeAttribute('aria-busy');
    this.current().forEach(function (group) {
      var shown = self.visible(group);
      if (!shown.length) return;
      var count = self.count(group), total = self.total(group), locked = self.locked(group);
      var head = self.box(group, group.id, group.label, total > 0 && count === total, function (e) { self.setGroup(group, e.target.checked); self.draw(); self.changed(); }, 'sheen-scope-group');
      head.input.indeterminate = count > 0 && count < total;
      head.row.appendChild(h('small', { class: 'sheen-scope-count', dir: 'ltr', text: count + ' / ' + total }));
      var items = h('div', { class: 'sheen-scope-items' });
      shown.forEach(function (item) {
        var row = self.box(group, item.id, item.label, self.picked(group, item), function (e) {
          var still = self.locked(group);
          if (!still) self.setItem(group, item, e.target.checked);
          self.draw();
          if (!still) self.changed();
        }, 'sheen-scope-item');
        row.input.disabled = locked;
        items.appendChild(row.row);
      });
      self.list.appendChild(h('div', { class: 'sheen-scope-group-box', role: 'group', 'aria-label': group.label }, head.row, items));
    });
    if (!this.list.children.length && !this.busy && !this.failed) this.list.appendChild(h('p', { class: 'sheen-scope-empty', role: 'status', text: this.getAttribute('empty-label') || '' }));
    // Drawing replaces every row, so the row a keyboard user just ticked gets its focus back: the same id in the same
    // group, since one id may sit in two groups.
    if (focused) {
      var back = Array.prototype.find.call(this.list.querySelectorAll('input'), function (input) { return input.value === focused.value && input.getAttribute('data-group') === focused.group; });
      if (back) back.focus();
    }
  }
}
define('sheen-scope-picker', SheenScopePicker);

// ---- 73-menu-button.js
// <sheen-menu-button label="Export"></sheen-menu-button>
// <sheen-menu-button label="More actions" glyph="more"></sheen-menu-button>
//   A button with a menu. class="sheen-small" on the element makes its button the small size. With glyph, the button shows only that sheen glyph and label becomes its accessible name.
//   variant="control" draws the button as a find-row control (36px, outlined; square with a glyph);
//   icon="star" puts a glyph before the label, chevron a chevron after it, compact keeps only the icon in a narrow list kit.
//   align="end" (0.12.0) lines the menu up with the button's end edge instead of its start edge, as a bar's or a head's
//   menu at the end of its row does; it still takes the other edge where the screen has no room.
//   flag="gb" (0.16.0) draws the button as an icon button showing that country's flag (.sheen-flag), as a language picker
//   does; label is its accessible name, as with glyph.
//   menu.items = [{id, label, disabled, hint, note, shortcut, danger, glyph, flag, accent, checked}], plus {separator: true}
//   and {heading: 'Words'} between them. hint is a second line (why an item is off, who can do it); note (0.14.0) is a few
//   words at the end of the label's own line ("Soon"), so the item stays one line tall and a long menu of them still fits;
//   shortcut shows at the end, one cap or a list of keys drawn as "G + H" (0.16.0); glyph before the label, or flag, a
//   country code, for its flag (0.16.0). checked (0.16.0) makes the item one choice of several (menuitemradio): true marks
//   the current one with aria-checked and a check at the end of its line, as a language or a theme picker shows what is
//   on now. Up and Down move and skip disabled items, separators and
//   headings, Enter picks, Esc closes; focus goes back to the button. A press outside or focus leaving closes it and leaves focus where it went.
//   It stays on screen and above everything around it: it opens in the top layer (popover), so no scrolling box, glass
//   (backdrop-filter) box or sticky cell can cut it off, shift it or paint over it; where the popover API is missing it is
//   placed fixed instead. It sits under its button, lines up with the button's other edge near the screen edge, opens
//   upward near the bottom, scrolls when long, follows its button on scroll and resize, and closes once its button
//   scrolls out of the box it sits in. A danger item never takes the first focus.
//   Fires "sheen-menu-select" {id}.
class SheenMenuButton extends HTMLElement {
  connectedCallback() {
    if (this.menu) return;
    var self = this, menuId = uid('menu');
    this._items = this._items || [];
    this.button = h('button', { type: 'button', 'aria-haspopup': 'menu', 'aria-expanded': 'false', 'aria-controls': menuId, onclick: function () { if (self.menu.hidden) self.open(); else self.close(); } });
    this.look();
    // tabindex -1: a menu with nothing to pick takes focus itself, so its keys still work.
    this.menu = h('div', { role: 'menu', id: menuId, tabindex: '-1', class: 'sheen-menu sheen-glass', 'aria-label': this.getAttribute('label') || '' });
    this.menu.hidden = true;
    this.name(this.getAttribute('label') || '');
    this.replaceChildren(this.button, this.menu);
    this.button.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowDown') { e.preventDefault(); self.open(); }
      else if (e.key === 'Escape' && !self.menu.hidden && !e.defaultPrevented) { e.preventDefault(); self.close(); }
    });
    // A handled Esc is marked, so a panel or card around the menu stays open: one Esc closes one layer.
    this.menu.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); self.move(e.key === 'ArrowDown' ? 1 : -1); }
      else if ((e.key === 'Enter' || e.key === ' ') && e.target !== self.menu) { e.preventDefault(); e.target.click(); }
      else if (e.key === 'Escape' && !e.defaultPrevented) { e.preventDefault(); self.close(); }
    });
    this.addEventListener('focusout', function (e) {
      if (!self.menu.hidden && e.relatedTarget && !self.contains(e.relatedTarget)) self.hide();
    });
    this.draw();
  }
  disconnectedCallback() { if (this.menu) this.hide(); }
  static get observedAttributes() { return ['label', 'glyph', 'flag', 'variant', 'icon', 'chevron', 'compact', 'tone']; }
  attributeChangedCallback(name, was, now) {
    if (!this.menu) return;
    this.look();
    if (!this.hasAttribute('glyph') && !this.hasAttribute('flag')) this.button.removeAttribute('aria-label');
    this.name(this.getAttribute('label') || '');
  }
  // The button's class from variant: the tonal button (or the 0.5.1 icon button with a glyph), the control, and for a
  // picker in a table cell (0.8.0) the cell's words (text) or a status pill (pill) in its tone: tone="success", "warning",
  // "danger" or "info" (0.11.0); any other tone keeps the plain pill.
  look() {
    var variant = this.getAttribute('variant'), tone = this.getAttribute('tone');
    var pill = 'sheen-pill' + (['success', 'warning', 'danger', 'info'].indexOf(tone) >= 0 ? ' sheen-' + tone : '');
    this.button.className = variant === 'control' ? 'sheen-control' : variant === 'text' ? 'sheen-cell-button' : variant === 'pill' ? pill : this.hasAttribute('glyph') || this.hasAttribute('flag') ? 'sheen-icon-button' : 'sheen-button';
    this.button.classList.toggle('sheen-compact-glyph', this.hasAttribute('compact'));
  }
  // The visible text, or for a glyph button the glyph and an accessible name. An icon or a chevron puts the words in a span
  // and names the button by its label, so it keeps a name when compact hides the words.
  name(label) {
    var g = this.getAttribute('glyph'), icon = this.getAttribute('icon'), f = this.getAttribute('flag');
    if (g) { this.button.replaceChildren(glyphOrNone(g, 20) || glyphPlace(20)); this.button.setAttribute('aria-label', label); }
    else if (f) { this.button.replaceChildren(flag(f)); this.button.setAttribute('aria-label', label); }
    else if (icon || this.hasAttribute('chevron')) {
      var chev = this.hasAttribute('chevron') ? glyph('chevron-down', 16) : null;
      if (chev) chev.classList.add('sheen-control-chevron');
      this.button.replaceChildren.apply(this.button, [icon ? glyphOrNone(icon, 16) : null, h('span', { text: label }), chev].filter(Boolean));
      this.button.setAttribute('aria-label', label);
    }
    else this.button.textContent = label;
    this.menu.setAttribute('aria-label', label);
  }
  get items() { return this._items || []; }
  set items(v) { this._items = Array.isArray(v) ? v : []; if (this.menu) this.draw(); }
  rows() { return Array.prototype.slice.call(this.menu.querySelectorAll('[role="menuitem"]:not([aria-disabled="true"]),[role="menuitemradio"]:not([aria-disabled="true"])')); }
  draw() {
    var self = this;
    this.menu.replaceChildren();
    this.items.forEach(function (item) {
      if (item.separator) { self.menu.appendChild(h('div', { role: 'separator', class: 'sheen-menu-separator' })); return; }
      if (item.heading) { self.menu.appendChild(h('div', { role: 'presentation', class: 'sheen-menu-heading', text: item.heading })); return; }
      var choice = typeof item.checked === 'boolean';
      var row = h('button', { type: 'button', role: choice ? 'menuitemradio' : 'menuitem', tabindex: '-1', class: 'sheen-menu-item' + (item.danger ? ' sheen-danger' : '') + (item.accent ? ' sheen-accent' : ''), 'aria-checked': choice ? String(item.checked) : null, 'aria-disabled': item.disabled ? 'true' : null, 'aria-keyshortcuts': item.shortcut ? keyNames(item.shortcut) : null, 'data-id': item.id, onclick: function () { if (!item.disabled) self.pick(item); } });
      // A plain item is its label alone; a glyph or a flag goes before it, a hint (why it is off, who can) under it, a note,
      // a shortcut and the check of the current choice at the end of its line.
      if (item.hint || item.note || item.shortcut || item.glyph || item.flag || choice) {
        var sign = item.glyph ? glyphOrNone(item.glyph, 16) : item.flag ? flag(item.flag) : null;
        if (sign) row.appendChild(sign);
        var words = h('span', { class: 'sheen-menu-words' }, h('span', { text: item.label }));
        if (item.hint) words.appendChild(h('small', { class: 'sheen-menu-hint', text: item.hint }));
        row.appendChild(words);
        if (item.note) row.appendChild(h('small', { class: 'sheen-menu-note', text: item.note }));
        if (item.shortcut) row.appendChild(keyCaps(item.shortcut));
        if (item.checked === true) { var mark = glyph('check', 16); mark.classList.add('sheen-menu-check'); row.appendChild(mark); }
      } else row.textContent = item.label;
      self.menu.appendChild(row);
    });
  }
  // The menu opens as a popup (00-core.js): in the top layer under the button, following it on scroll and resize, closed by
  // a press outside or once the button scrolls out of its box.
  open() {
    var self = this;
    this.button.setAttribute('aria-expanded', 'true');
    this.menu.classList.toggle('sheen-menu-end', this.getAttribute('align') === 'end');
    if (!this.shown) this.shown = popup(this.menu, this.button, this, function () { self.hide(); });
    // The first item that is safe to land on: never a danger one, so Enter right after opening can't delete.
    var first = this.rows().filter(function (row) { return !row.classList.contains('sheen-danger'); })[0];
    (first || this.menu).focus();
  }
  // Closes and leaves focus where it is: for a press outside or focus that has moved on.
  hide() {
    if (this.shown) { this.shown.stop(); this.shown = null; }
    this.menu.hidden = true;
    this.button.setAttribute('aria-expanded', 'false');
  }
  // Closes and gives focus back to the button: for Esc, a pick or the button itself.
  close() {
    this.hide();
    this.button.focus();
  }
  move(by) {
    var rows = this.rows(), at = rows.indexOf(document.activeElement);
    if (rows.length) rows[(at + by + rows.length) % rows.length].focus();
  }
  pick(item) {
    this.close();
    emit(this, 'sheen-menu-select', { id: item.id });
  }
}
define('sheen-menu-button', SheenMenuButton);

// ---- 74-avatar.js
// <sheen-avatar name="Maria Santos" size="s" letters="1" tint-key="p-1024" image="/photos/a.jpg" label="Maria Santos">
//   (0.8.0) A person's initials in a circle, as Flutter sheen's SheenAvatar. It shows the image once it loads, else the
//   initials (the first letter of the first two words of name; letters sets how many words) on the tint the key picks,
//   else the filled user glyph. The key is tint-key when set (a record's ID keeps the colour when the name changes),
//   else the name. size: "s" or "xs" (the stylesheet maps them to the size tokens); 40 without. With label it is an
//   image with that name; without, screen readers skip it (the name sits beside it). It follows later changes to every
//   attribute.
//   (0.14.0) glyph="phone" shows that sheen glyph instead of the initials; tint="green" (a tint name, or "accent") sets the
//   fill where the key would pick one, with or without a name; shape="square" (the stylesheet) makes it a tile:
//   <sheen-avatar shape="square" size="s" glyph="phone" tint="green"></sheen-avatar>. A glyph or tint it doesn't know is
//   left out, as if the attribute weren't there; the console gets an unknown glyph's name once (0.17.1).

// "Maria Santos" → "MS": the first code point of each of the first n words, in capitals.
function avatarInitials(name, n) {
  return name.split(/\s+/).filter(Boolean).slice(0, n)
    .map(function (w) { return String.fromCodePoint(w.codePointAt(0)).toUpperCase(); }).join('');
}

// FNV-1a (32 bits) over the UTF-16 code units of the trimmed, lower-cased key picks one of TINTS, as Flutter sheen's
// SheenAvatar.tintOf, so a person gets the same colour in the app and on the web.
function avatarTint(key) {
  var s = key.trim().toLowerCase(), h = 0x811c9dc5;
  for (var i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 0x01000193) >>> 0;
  return TINTS[h % TINTS.length];
}

class SheenAvatar extends HTMLElement {
  static get observedAttributes() { return ['name', 'letters', 'tint-key', 'image', 'label', 'glyph', 'tint']; }
  connectedCallback() { this.render(); }
  attributeChangedCallback() { if (this.isConnected) this.render(); }
  render() {
    var self = this, name = (this.getAttribute('name') || '').trim(), key = (this.getAttribute('tint-key') || '').trim();
    var letters = parseInt(this.getAttribute('letters'), 10), label = this.getAttribute('label'), src = this.getAttribute('image') || '';
    var tint = (this.getAttribute('tint') || '').trim(), mark = (this.getAttribute('glyph') || '').trim();
    var fill = tint === 'accent' || TINTS.indexOf(tint) >= 0 ? tint : name ? avatarTint(key || name) : '';
    this.classList.add('sheen-avatar');
    if (fill) this.setAttribute('data-tint', fill); else this.removeAttribute('data-tint');
    if (label) {
      this.setAttribute('role', 'img');
      this.setAttribute('aria-label', label);
      this.removeAttribute('aria-hidden');
    } else {
      this.removeAttribute('role');
      this.removeAttribute('aria-label');
      this.setAttribute('aria-hidden', 'true');
    }
    // The photo stays hidden until it loads, so the initials show meanwhile. One that fails is dropped and not asked for
    // again; a photo that stays the same is kept, so a change of name doesn't load it again.
    if (!src || src === this.failed) this.photo = null;
    else if (!this.photo || this.photo.getAttribute('src') !== src) {
      var img = h('img', { alt: '' });
      img.hidden = true;
      img.addEventListener('load', function () { img.hidden = false; });
      img.addEventListener('error', function () {
        self.failed = img.getAttribute('src');
        img.remove();
        if (self.photo === img) self.photo = null;
      });
      img.setAttribute('src', src);
      this.photo = img;
    }
    var face = (mark && glyphOrNone(mark, 20)) || (name ? h('span', { text: avatarInitials(name, letters > 0 ? letters : 2) }) : glyph('user-fill', 22));
    if (this.photo) this.replaceChildren(face, this.photo); else this.replaceChildren(face);
  }
}
define('sheen-avatar', SheenAvatar);

// ---- 75-select.js
// <sheen-select placeholder="All areas"><select name="area">…options and optgroups…</select></sheen-select> (0.8.0)
//   A select whose list the page draws with its own tokens (light, dark, Arabic) instead of the browser's. The native
//   select inside stays the form control: name, multiple, required, disabled (its own or a fieldset's), form, form reset
//   and FormData work as before, and a framework binds it as it binds any select (Angular's formControlName, (change)).
//   Without the script it shows as it is.
//   Without an inner select it makes one from its own name, multiple and required attributes, and
//   el.options = [{value, label, disabled, hint, meta, group}] writes its options (inside <optgroup label> for group).
//   placeholder shows while nothing is chosen; label names it when no <label> names the select; data-hint on an option is
//   a second line under its label, and data-meta (0.9.1) a short text at the row's end edge, as a Filters panel option's
//   count; variant="control" is the find-row look of a Filters panel.
//   el.select is the native select; el.value and el.values (every chosen value) read and set it; open(), close(), sync().
//   A choice the person makes fires input then change on the native select, as a native select does. Nothing fires when
//   the page sets the value itself, by property or attribute: the element just redraws.
//   Keys, as a select-only combobox: Down, Up, Enter, Space and Alt+Down open; Home and End open on the first and last
//   option; a letter opens on the next option that starts with the letters typed (type-ahead). While open: Down, Up,
//   Home, End, PageDown and PageUp move; Enter or Space picks (a multiple list toggles and stays open); Esc closes and is
//   marked handled; Tab closes and moves on; Alt+Up picks and closes. Focus stays on the trigger, never in the list.
//   76-select-more.js adds the search box, the clear button and the chips through the hooks setupMore, drawChosen,
//   drawClear, onOpen, onClose and keyMore; the element works without them.

// The prototypes this file put under one element each, to tell them from the browser's.
var selectWraps = new WeakSet();

// The browser's own accessor of a property, past the wrapper this file put under an element.
function selectAccessor(el, name) {
  for (var p = Object.getPrototypeOf(el); p; p = Object.getPrototypeOf(p)) {
    if (selectWraps.has(p)) continue;
    var d = Object.getOwnPropertyDescriptor(p, name);
    if (d) return d;
  }
  return null;
}

// Sets a property through the browser's own accessor, so no redraw runs for it.
function selectRaw(el, name, v) { selectAccessor(el, name).set.call(el, v); }

// Wraps properties of this one element: reads and writes go to the browser's accessors, and a write then calls after().
// A framework that sets select.value or option.selected is seen this way; nothing else tells. The wrappers sit on a
// prototype of the element's own, put between it and the browser's, so no other element changes. (Own properties would
// do in a browser, but jsdom refuses a write through an accessor that a select holds itself, and apps test in jsdom.)
function selectFollow(el, names, after) {
  var base = Object.getPrototypeOf(el);
  if (selectWraps.has(base)) return;
  var wrap = Object.create(base);
  names.forEach(function (name) {
    var d = selectAccessor(el, name);
    if (!d || !d.set) return;
    Object.defineProperty(wrap, name, { configurable: true, enumerable: d.enumerable,
      get: function () { return d.get.call(this); },
      set: function (v) { d.set.call(this, v); after(); } });
  });
  selectWraps.add(wrap);
  Object.setPrototypeOf(el, wrap);
}

// Sets an attribute, or removes it for null.
function selectPut(el, name, v) {
  if (v == null) el.removeAttribute(name);
  else el.setAttribute(name, v);
}

// The words type-ahead compares: no case, no accents or other marks (É to e, مَ to م).
function selectFold(s) { return String(s).normalize('NFD').replace(/\p{M}+/gu, '').toLocaleLowerCase(); }

class SheenSelect extends HTMLElement {
  static get observedAttributes() { return ['placeholder', 'label', 'name', 'multiple', 'required']; }

  connectedCallback() {
    if (this.trigger) { this.watch(); this.sync(); return; }
    var self = this;
    // A property a framework set before this element was defined sits on the instance and hides the accessor: set it again.
    ['options', 'values', 'value'].forEach(function (p) {
      if (!Object.prototype.hasOwnProperty.call(self, p)) return;
      var v = self[p];
      delete self[p];
      self[p] = v;
    });
    if (this.querySelector('select')) this.build();
    // Angular appends the children of an element that is already in the page, so the select may come right after:
    // wait one microtask before making one.
    else Promise.resolve().then(function () { if (self.isConnected && !self.trigger) self.build(); });
  }

  disconnectedCallback() {
    if (!this.trigger) return;
    this.hide();
    this.unwatch();
  }

  attributeChangedCallback(name) {
    if (!this.trigger) return;
    // A select this element made follows its name, multiple and required; the page's own select keeps its own.
    if (this.made && name === 'name') selectPut(this.native, 'name', this.getAttribute('name'));
    else if (this.made && (name === 'multiple' || name === 'required')) this.native.toggleAttribute(name, this.hasAttribute(name));
    this.sync();
  }

  // The frame around the native select: the trigger (role=combobox), the chevron and the popup with the listbox.
  build() {
    var native = this.querySelector('select');
    if (!native) {
      native = h('select', { name: this.getAttribute('name'), multiple: this.hasAttribute('multiple'), required: this.hasAttribute('required') });
      this.made = true;
      this.prepend(native);
    }
    this.native = native;
    native.classList.add('sheen-select-native');
    native.setAttribute('tabindex', '-1');
    native.setAttribute('aria-hidden', 'true');
    var listId = uid('sheen-select-list');
    this.trigger = h('button', { type: 'button', class: 'sheen-select-trigger', role: 'combobox', 'aria-haspopup': 'listbox', 'aria-expanded': 'false', 'aria-controls': listId });
    var chevron = glyph('chevron-down', 18);
    chevron.classList.add('sheen-select-chevron');
    this.list = h('div', { class: 'sheen-select-list', role: 'listbox', id: listId, tabindex: '-1' });
    this.pop = h('div', { class: 'sheen-select-pop sheen-menu sheen-glass', id: uid('sheen-select-pop') }, this.list);
    this.pop.hidden = true;
    this.append(this.trigger, chevron, this.pop);
    this.items = [];
    this.listen();
    // What the page set before the build: the options first, then the value.
    if (this._options) this.writeOptions();
    if (this._values) this.choose(this._values);
    else if (this._value != null) selectRaw(native, 'value', this._value);
    var self = this;
    selectFollow(native, ['value', 'selectedIndex'], function () { self.redraw(); });
    this.drawList();
    this.name();
    // The hooks of 76-select-more.js run on the whole frame, the field last.
    if (this.setupMore) this.setupMore();
    this.redraw();
    this.watch();
  }

  listen() {
    var self = this;
    this.trigger.addEventListener('keydown', function (e) { if (!(self.keyMore && self.keyMore(e))) self.onKey(e); });
    // A button clicks on the keyup of Space; the keydown already acted.
    this.trigger.addEventListener('keyup', function (e) { if (e.key === ' ') e.preventDefault(); });
    this.addEventListener('click', function (e) { self.press(e); });
    // A press in the popup keeps focus where it is (the trigger or the search box): focus never moves into the list.
    this.pop.addEventListener('mousedown', function (e) { if (!e.target.closest('.sheen-select-input')) e.preventDefault(); });
    // The mouse moves the active option; a move without the pointer moving (the list scrolled under it) does not.
    this.list.addEventListener('mousemove', function (e) {
      if (e.clientX === self.mouseX && e.clientY === self.mouseY) return;
      self.mouseX = e.clientX;
      self.mouseY = e.clientY;
      var item = self.itemOf(e.target.closest('.sheen-select-option'));
      if (item && !item.disabled && item !== self.active) self.mark(item);
    });
    // A <label> or a form check puts focus on the native select: it belongs on the trigger.
    this.native.addEventListener('focus', function () { self.trigger.focus(); });
    // Focus leaving the whole field closes the list, and the native select hears blur and focusout as if it had held the
    // focus, so a form marks it touched (Angular's select accessor listens for blur). The focusout it fires bubbles back
    // here and is let through.
    this.addEventListener('focusout', function (e) {
      if (e.target === self.native) return;
      if (e.relatedTarget && self.contains(e.relatedTarget)) return;
      if (self.isOpen() && e.relatedTarget) self.hide();
      self.native.dispatchEvent(new FocusEvent('blur'));
      self.native.dispatchEvent(new FocusEvent('focusout', { bubbles: true }));
    });
    this.onReset = function (e) {
      // The browser resets the options after the reset event: redraw once it has.
      if (e.target === self.native.form) setTimeout(function () { self.redraw(); }, 0);
    };
  }

  // Watches the native select: options and groups added, removed or renamed, its own attributes, and the fieldsets around
  // it (disabled). Undone while the element is out of the page.
  watch() {
    var self = this;
    if (!this.watcher && window.MutationObserver) this.watcher = new MutationObserver(function (records) { self.changed(records); });
    if (this.watcher) {
      this.watcher.observe(this.native, { childList: true, subtree: true, characterData: true, attributes: true });
      for (var f = this.native.parentElement; f; f = f.parentElement) {
        if (f.tagName === 'FIELDSET') this.watcher.observe(f, { attributes: true, attributeFilter: ['disabled'] });
      }
    }
    document.addEventListener('reset', this.onReset, true);
  }

  unwatch() {
    if (this.watcher) this.watcher.disconnect();
    document.removeEventListener('reset', this.onReset, true);
  }

  // A change inside the select (an option or a group) builds the list again; one on the select itself (disabled,
  // required, aria-invalid, a framework's classes) or a fieldset only redraws, so an open, searched list stays as it is.
  changed(records) {
    var native = this.native;
    var deep = records.some(function (r) { return r.type !== 'attributes' || (r.target !== native && native.contains(r.target)); });
    if (deep) this.sync();
    else this.redraw();
  }

  // Draws everything again from the native select: the list, the names, the field and the states.
  sync() {
    if (!this.trigger) return;
    this.drawList();
    this.name();
    this.redraw();
  }

  // The rows: one role=option per option (a hidden option has none, as in a native list), and one role=group with its
  // heading per optgroup, in document order. this.items lists them; the active option stays active when it is still there.
  drawList() {
    var self = this, was = this.active && this.active.option, rows = [];
    this.items = [];
    this.active = null;
    Array.prototype.forEach.call(this.native.children, function (c) {
      if (c.tagName === 'OPTION') rows.push(self.row(c, null, null));
      else if (c.tagName === 'OPTGROUP') rows.push(self.group(c));
    });
    this.list.replaceChildren.apply(this.list, rows.filter(Boolean));
    var again = this.items.filter(function (i) { return i.option === was; })[0];
    if (this.isOpen()) this.mark(again && !again.disabled ? again : null);
  }

  group(optgroup) {
    var id = uid('sheen-select-heading');
    var box = h('div', { class: 'sheen-select-group', role: 'group', 'aria-labelledby': id },
      h('div', { class: 'sheen-menu-heading sheen-select-heading', id: id, role: 'presentation', text: optgroup.label }));
    for (var o = optgroup.firstElementChild; o; o = o.nextElementSibling) {
      if (o.tagName !== 'OPTION') continue;
      var row = this.row(o, optgroup, box);
      if (row) box.appendChild(row);
    }
    return box;
  }

  row(option, optgroup, box) {
    var self = this;
    selectFollow(option, ['selected'], function () { self.redraw(); });
    if (option.hidden) return null;
    var label = option.label, hint = option.getAttribute('data-hint') || '', meta = option.getAttribute('data-meta') || '';
    var disabled = option.disabled || !!(optgroup && optgroup.disabled);
    var row = h('div', { class: 'sheen-select-option', role: 'option', id: uid('sheen-select-option'), 'aria-selected': 'false', 'aria-disabled': disabled ? 'true' : null },
      h('span', { class: 'sheen-select-check', 'aria-hidden': 'true' }),
      h('span', { class: 'sheen-select-words' }, h('span', { class: 'sheen-select-label', text: label }), hint ? h('small', { class: 'sheen-select-hint', text: hint }) : null),
      meta ? h('small', { class: 'sheen-select-meta', text: meta }) : null);
    this.items.push({ option: option, row: row, value: option.value, label: label, hint: hint, disabled: disabled, group: box });
    return row;
  }

  // aria-labelledby lists the native select's <label>s, by labelIds() (00-core.js): a <label> around the field by its
  // parts outside the field. Without one, the label attribute is the aria-label. The trigger and the listbox carry the
  // same name.
  name() {
    var ids = labelIds(this.native.labels, this).join(' ');
    var label = ids ? null : this.getAttribute('label');
    [this.trigger, this.list].forEach(function (el) {
      selectPut(el, 'aria-labelledby', ids || null);
      selectPut(el, 'aria-label', label);
    });
  }

  // The field, the rows' aria-selected and the states, from the native select as it is now. A select that became disabled
  // closes.
  redraw() {
    if (!this.trigger) return;
    var n = this.native, off = n.matches(':disabled');
    this.toggleAttribute('data-multiple', n.multiple);
    this.toggleAttribute('data-disabled', off);
    this.trigger.disabled = off;
    selectPut(this.trigger, 'aria-required', n.required ? 'true' : null);
    selectPut(this.trigger, 'aria-invalid', n.getAttribute('aria-invalid') === 'true' ? 'true' : null);
    selectPut(this.list, 'aria-multiselectable', n.multiple ? 'true' : null);
    this.items.forEach(function (i) { i.row.setAttribute('aria-selected', i.option.selected ? 'true' : 'false'); });
    this.drawField();
    if (off) this.hide();
  }

  // The trigger's content: the chosen label (a multiple list joins them, or "more" draws chips), else the placeholder.
  // data-chosen marks a choice the clear button can take away: in a multiple list any chosen option, in a single list a
  // chosen option with a value (the "" option, "All areas", is no choice).
  drawField() {
    var n = this.native, picked = this.picked(), t = this.trigger;
    this.toggleAttribute('data-chosen', n.multiple ? picked.length > 0 : !!(picked[0] && picked[0].value !== ''));
    var text = picked.map(function (o) { return o.label; }).filter(Boolean).join(', ');
    t.replaceChildren();
    if (n.multiple && picked.length && this.drawChosen) this.drawChosen(t);
    else if (text) t.appendChild(h('span', { class: 'sheen-select-value', text: text }));
    else t.appendChild(h('span', { class: 'sheen-select-placeholder', text: this.getAttribute('placeholder') || '' }));
    if (this.drawClear) this.drawClear();
  }

  picked() { return Array.prototype.filter.call(this.native.options, function (o) { return o.selected; }); }

  // Writes this._options into the native select: an option per entry, inside one <optgroup label> per group name, in the
  // order the groups first appear. The values chosen before stay chosen where they are still offered.
  writeOptions() {
    var n = this.native, keep = this.picked().map(function (o) { return o.value; }), groups = Object.create(null), nodes = [];
    this._options.forEach(function (o) {
      var option = h('option', { value: o.value == null ? '' : String(o.value), disabled: !!o.disabled, 'data-hint': o.hint || null,
        'data-meta': o.meta == null || o.meta === '' ? null : String(o.meta), text: o.label == null ? '' : String(o.label) });
      if (o.group == null || o.group === '') { nodes.push(option); return; }
      if (!groups[o.group]) nodes.push(groups[o.group] = h('optgroup', { label: String(o.group) }));
      groups[o.group].appendChild(option);
    });
    n.replaceChildren.apply(n, nodes);
    var offered = Array.prototype.map.call(n.options, function (o) { return o.value; });
    keep = keep.filter(function (v) { return offered.indexOf(v) >= 0; });
    if (keep.length) this.choose(keep);
  }

  // Chooses exactly these values, through the browser's own accessors (the caller redraws once).
  choose(values) {
    var n = this.native, want = values.map(String);
    if (n.multiple) {
      Array.prototype.forEach.call(n.options, function (o) { selectRaw(o, 'selected', want.indexOf(o.value) >= 0); });
      return;
    }
    var hit = Array.prototype.filter.call(n.options, function (o) { return want.indexOf(o.value) >= 0; })[0];
    selectRaw(n, 'selectedIndex', hit ? hit.index : -1);
  }

  get select() { return this.native || null; }
  get value() { return this.native ? this.native.value : (this._value != null ? String(this._value) : ''); }
  set value(v) {
    if (this.native) { this.native.value = v; return; }
    this._value = v;
    this._values = null;
  }
  get values() {
    if (this.native) return this.picked().map(function (o) { return o.value; });
    return this._values ? this._values.slice() : [];
  }
  set values(list) {
    var want = Array.isArray(list) ? list.map(String) : [];
    if (!this.native) { this._values = want; this._value = null; return; }
    this.choose(want);
    this.redraw();
  }
  set options(list) {
    this._options = Array.isArray(list) ? list : [];
    if (!this.trigger) return;
    this.writeOptions();
    // Drawn at once, so the page can set the value right after; the observer's records of this write are dropped.
    if (this.watcher) this.watcher.takeRecords();
    this.sync();
  }

  itemOf(row) { return row ? this.items.filter(function (i) { return i.row === row; })[0] || null : null; }

  // The options the arrows reach: enabled, and not hidden by the search of "more" (the row or its group).
  visibleItems() {
    return this.items.filter(function (i) { return !i.disabled && !i.row.hidden && !(i.group && i.group.hidden); });
  }

  // The active option: the one the arrows or the mouse reached, marked sheen-active and named by aria-activedescendant on
  // what has focus: the search box of "more" while the list is open, else the trigger.
  mark(item) {
    var input = this.pop.querySelector('.sheen-select-input');
    if (this.active) this.active.row.classList.remove('sheen-active');
    this.active = item || null;
    this.trigger.removeAttribute('aria-activedescendant');
    if (input) input.removeAttribute('aria-activedescendant');
    if (!item) return;
    item.row.classList.add('sheen-active');
    (input && this.isOpen() ? input : this.trigger).setAttribute('aria-activedescendant', item.row.id);
  }

  activate(item) {
    this.mark(item);
    if (item && item.row.scrollIntoView) item.row.scrollIntoView({ block: 'nearest' });
  }

  isOpen() { return !!this.shown; }

  // Opens as a popup (00-core.js) under the field, at least as wide as the field, on the chosen option (the first chosen
  // one in a multiple list), else on the first enabled one.
  open() {
    if (!this.trigger || this.isOpen() || this.native.matches(':disabled')) return;
    var self = this;
    this.pop.style.setProperty('--sheen-select-anchor-size', this.getBoundingClientRect().width + 'px');
    this.setAttribute('data-open', '');
    this.trigger.setAttribute('aria-expanded', 'true');
    this.shown = popup(this.pop, this, this, function () { self.hide(); });
    if (document.activeElement !== this.trigger) this.trigger.focus();
    var reach = this.visibleItems();
    this.activate(reach.filter(function (i) { return i.option.selected; })[0] || reach[0] || null);
    if (this.onOpen) this.onOpen();
  }

  // Closes and leaves focus where it is: for a press outside, Tab, or focus that moved on.
  hide() {
    if (!this.shown) return;
    this.shown.stop();
    this.shown = null;
    this.removeAttribute('data-open');
    this.trigger.setAttribute('aria-expanded', 'false');
    this.mark(null);
    this.typed = '';
    if (this.onClose) this.onClose();
  }

  // Closes and gives focus back to the trigger: for Esc, a pick or the trigger itself.
  close() {
    this.hide();
    if (this.trigger) this.trigger.focus();
  }

  // A press on the field box (the trigger, the chevron, the padding) opens or closes; a press on a row picks it. Either is
  // marked handled, so a <label> around the field does nothing more. The clear button and a chip's remove mark are
  // "more"'s, and a click a <label> sends to the native select is left alone.
  press(e) {
    var t = e.target;
    if (t === this.native) return;
    if (this.pop.contains(t)) {
      e.preventDefault();
      var item = this.itemOf(t.closest('.sheen-select-option'));
      if (item) this.pick(item);
      return;
    }
    if (t.closest('.sheen-select-clear, .sheen-select-chip-remove')) return;
    e.preventDefault();
    if (this.isOpen()) this.close();
    else this.open();
  }

  // Picks an option as a person does. A single list closes (focus back on the trigger), then fires input and change
  // unless the option was already chosen; closing first lets a change handler move focus on. A multiple list toggles the
  // option and stays open. A disabled option does nothing.
  pick(item) {
    if (!item || item.disabled) return;
    var o = item.option;
    if (this.native.multiple) {
      selectRaw(o, 'selected', !o.selected);
      this.commit();
      return;
    }
    var same = o.selected;
    if (!same) selectRaw(o, 'selected', true);
    this.close();
    if (!same) this.commit();
  }

  // After a person changed the native options: input then change on the native select, as a native select fires them,
  // then the field and the rows.
  commit() {
    this.native.dispatchEvent(new Event('input', { bubbles: true, composed: true }));
    this.native.dispatchEvent(new Event('change', { bubbles: true }));
    this.redraw();
  }

  move(by) {
    var reach = this.visibleItems(), at = reach.indexOf(this.active);
    if (!reach.length) return;
    this.activate(reach[at < 0 ? (by > 0 ? 0 : reach.length - 1) : clamp(at + by, 0, reach.length - 1)]);
  }

  // Whether letters typed in the last 500 ms are still being added up.
  typing() { return !!this.typed && Date.now() - this.typedAt < 500; }

  // Type-ahead: the letters typed less than 500 ms apart move to the next option whose label starts with them, case- and
  // accent-blind, from the active one on; one letter typed again and again steps through the options that start with it.
  typeAhead(ch) {
    var now = Date.now();
    this.typed = (this.typing() ? this.typed : '') + selectFold(ch);
    this.typedAt = now;
    var typed = this.typed, reach = this.visibleItems(), at = reach.indexOf(this.active);
    var one = Array.from(typed).every(function (c) { return c === typed[0]; });
    var find = one ? typed[0] : typed, start = one ? at + 1 : Math.max(at, 0);
    for (var i = 0; i < reach.length; i++) {
      var item = reach[(start + i) % reach.length];
      if (selectFold(item.label).indexOf(find) === 0) { this.activate(item); return; }
    }
  }

  // The keys, from the trigger and (through "more") from the search box, where Home and End move the caret, Space types a
  // space and letters search.
  onKey(e) {
    if (e.defaultPrevented || e.isComposing || !this.trigger) return;
    var k = e.key, inInput = e.target !== this.trigger;
    var letter = /^.$/u.test(k) && !e.ctrlKey && !e.metaKey && !e.altKey;
    if (!this.isOpen()) {
      if (inInput) return;
      if (k === 'ArrowDown' || k === 'ArrowUp' || k === 'Enter' || k === ' ') { e.preventDefault(); this.open(); }
      else if (k === 'Home' || k === 'End') { e.preventDefault(); this.open(); this.ends(k); }
      else if (letter) {
        this.open();
        // With a search box ("more") focus is in it now, and the letter, not held, lands there and searches.
        if (document.activeElement === this.pop.querySelector('.sheen-select-input')) return;
        e.preventDefault();
        this.typeAhead(k);
      }
      return;
    }
    if (k === 'ArrowDown' || (k === 'ArrowUp' && !e.altKey)) { e.preventDefault(); this.move(k === 'ArrowDown' ? 1 : -1); }
    else if (k === 'ArrowUp') {
      e.preventDefault();
      if (this.native.multiple || !this.active) this.close();
      else this.pick(this.active);
    }
    else if ((k === 'Home' || k === 'End') && !inInput) { e.preventDefault(); this.ends(k); }
    else if (k === 'PageDown' || k === 'PageUp') { e.preventDefault(); this.move(k === 'PageDown' ? 10 : -10); }
    else if (k === 'Enter' || (k === ' ' && !inInput && !this.typing())) { e.preventDefault(); if (this.active) this.pick(this.active); }
    else if (k === 'Escape') { e.preventDefault(); this.close(); }
    else if (k === 'Tab') this.hide();
    // A space while letters are being typed is part of them ("Al B").
    else if (letter && !inInput) { e.preventDefault(); this.typeAhead(k); }
  }

  // Home or End: the first or the last option the arrows reach.
  ends(k) {
    var reach = this.visibleItems();
    this.activate(k === 'Home' ? reach[0] : reach[reach.length - 1]);
  }
}
define('sheen-select', SheenSelect);

// ---- 76-select-more.js
// <sheen-select search="Search areas" empty="No matches" clear="Clear" remove="Remove @label"> (0.8.0): the rest of the select.
//   search: the list opens with a search box at its top, focused, the value as its placeholder and name. Typing hides the
//   options whose label doesn't hold the query (case- and accent-blind, as type-ahead; in Arabic hamza seats and short
//   vowels too), hides a group left with none, makes the first visible option active, and shows the empty line (empty)
//   while nothing is left. Closing empties the query. The box never submits a form, and its own input and change events
//   stay inside the element.
//   clear: a round button in the field while something is chosen: a single select goes to its "" option (or none without
//   one), a multiple one to none. Delete or Backspace on the closed trigger of a single select does the same. Focus stays on
//   the trigger.
//   multiple: one chip per chosen option inside the field, in document order, each with a remove mark (remove, "@label"
//   filled, is its tooltip); Backspace on the closed trigger removes the last one. A chosen disabled option keeps its chip
//   without a mark, and neither clear nor Backspace takes it away, as the list can't either.
//   Every change fires input then change on the native select, as a pick in the list does.
//   0.9.0: the parts are methods, so <sheen-lookup> (78-lookup.js) builds on them: hasSearch() says whether the search box
//   comes, buildMore() builds the parts, searched(e) answers the typing, filter() applies the query to the rows, and
//   chipItems() lists the chosen options the chips show. <sheen-select> works as in 0.8.0.
if (typeof SheenSelect === 'function' && typeof selectFold === 'function') (function (P) {
  function enabled(self) { return !self.native.matches(':disabled'); }

  // The chosen options the person can take away: in a multiple select the enabled ones (the list can't change a
  // disabled one either), in a single select the chosen one unless it is the "" option.
  function removable(self) {
    if (!enabled(self)) return [];
    if (!self.native.multiple) {
      var one = self.native.options[self.native.selectedIndex];
      return one && one.value !== '' ? [one] : [];
    }
    return self.chipItems().filter(function (it) { return !it.disabled; }).map(function (it) { return it.option; });
  }

  function name(self) {
    var words = self.getAttribute('search') || '';
    self.searchInput.setAttribute('placeholder', words);
    self.searchInput.setAttribute('aria-label', words);
  }

  function unchoose(self, options) {
    if (!options.length) return false;
    options.forEach(function (o) { o.selected = false; });
    self.commit();
    return true;
  }

  // Whether the list gets a search box: with the search attribute.
  P.hasSearch = function () { return this.hasAttribute('search'); };

  // Builds the parts whose attributes are set, once each. setupMore, drawClear and onOpen all call it, so an attribute
  // set after the element was built still gets its part.
  P.buildMore = function () {
    if (this.hasSearch() && !this.searchInput) this.buildSearch();
    if (this.hasAttribute('empty') && !this.emptyLine) {
      this.emptyLine = h('div', { class: 'sheen-select-empty', text: this.getAttribute('empty') });
      this.emptyLine.hidden = true;
      this.pop.insertBefore(this.emptyLine, this.list.nextSibling);
    }
    if (this.hasAttribute('clear') && !this.clearButton) this.buildClear();
  };

  P.buildSearch = function () {
    var self = this;
    var input = h('input', { type: 'text', class: 'sheen-select-input', role: 'combobox', 'aria-expanded': 'true',
      'aria-autocomplete': 'list', 'aria-controls': this.list.id, autocomplete: 'off', spellcheck: 'false' });
    input.addEventListener('keydown', function (e) {
      // A key that ends a composition (IME) belongs to the input method.
      if (ofInputMethod(e)) return;
      self.onKey(e);
      // A search box inside a form never submits it, even with nothing to pick.
      if (e.key === 'Enter') e.preventDefault();
    });
    // The page listens to the native select; the query's own events stop here.
    input.addEventListener('input', function (e) {
      e.stopPropagation();
      self.searched(e);
    });
    input.addEventListener('change', function (e) { e.stopPropagation(); });
    this.searchInput = input;
    this.pop.insertBefore(h('div', { class: 'sheen-select-search' }, glyph('search', 15), input), this.list);
    name(this);
  };

  P.buildClear = function () {
    var self = this;
    var b = h('button', { type: 'button', class: 'sheen-select-clear', tabindex: '-1' }, glyph('close', 16));
    b.hidden = true;
    // A press keeps focus where it is; the click then puts it on the trigger.
    b.addEventListener('mousedown', function (e) { e.preventDefault(); });
    b.addEventListener('click', function (e) {
      e.preventDefault();
      self.clear();
      self.trigger.focus();
    });
    this.clearButton = b;
    this.insertBefore(b, this.trigger.nextSibling);
  };

  // The typing in the search box: the query applies to the rows, and the first option left becomes active.
  P.searched = function () {
    this.filter();
    this.activate(this.visibleItems()[0] || null);
  };

  // Shows the options whose label holds the query, and the groups and the empty line that go with them.
  P.filter = function () {
    var q = this.searchInput ? selectFold(this.searchInput.value).trim() : '', any = false;
    this.items.forEach(function (it) {
      it.row.hidden = q !== '' && selectFold(it.label).indexOf(q) < 0;
      if (!it.row.hidden) any = true;
    });
    Array.prototype.forEach.call(this.list.querySelectorAll('.sheen-select-group'), function (g) {
      g.hidden = q !== '' && !g.querySelector('.sheen-select-option:not([hidden])');
    });
    if (this.emptyLine) {
      this.emptyLine.textContent = this.getAttribute('empty') || '';
      this.emptyLine.hidden = q === '' || any || !this.hasAttribute('empty');
    }
  };

  // The chosen options the chips show, as list items, in the list's order.
  P.chipItems = function () { return this.items.filter(function (it) { return it.option.selected; }); };

  P.setupMore = function () { this.buildMore(); };

  // Clears the choice as the clear button does; false when there was nothing to clear.
  P.clear = function () {
    var gone = removable(this);
    if (!gone.length) return false;
    if (this.native.multiple) return unchoose(this, gone);
    var none = Array.prototype.filter.call(this.native.options, function (o) { return o.value === ''; })[0];
    if (none) none.selected = true;
    else this.native.selectedIndex = -1;
    this.commit();
    return true;
  };

  P.drawChosen = function (into) {
    var self = this, live = enabled(this), words = this.getAttribute('remove');
    var box = h('span', { class: 'sheen-select-chips' });
    this.chipItems().forEach(function (it) {
      var mark = null;
      if (live && !it.disabled) {
        mark = h('span', { class: 'sheen-select-chip-remove', 'aria-hidden': 'true', title: words ? fill(words, { label: it.label }) : null }, glyph('close', 14));
        mark.addEventListener('click', function (e) {
          e.preventDefault();
          if (enabled(self) && it.option.selected) unchoose(self, [it.option]);
        });
      }
      box.appendChild(h('span', { class: 'sheen-select-chip', 'data-value': it.value }, h('span', { text: it.label }), mark));
    });
    if (box.firstChild) into.appendChild(box);
  };

  // Called after every redraw. A sync while the list is open and searched (options that arrived late) drew every row
  // again: the query applies to the new rows, and the active option moves off a row it hides.
  P.drawClear = function () {
    this.buildMore();
    if (this.searchInput && this.searchInput.value && this.isOpen()) {
      this.filter();
      var at = this.list.querySelector('.sheen-select-option.sheen-active');
      if (!at || at.hidden || at.closest('.sheen-select-group[hidden]')) this.activate(this.visibleItems()[0] || null);
    }
    var b = this.clearButton;
    if (!b) return;
    b.setAttribute('aria-label', this.getAttribute('clear') || '');
    b.hidden = !this.hasAttribute('clear') || !removable(this).length;
  };

  P.onOpen = function () {
    this.buildMore();
    var input = this.searchInput;
    if (!input) return;
    name(this);
    input.value = '';
    this.filter();
    input.focus();
  };

  P.onClose = function () {
    if (!this.searchInput) return;
    this.searchInput.value = '';
    this.filter();
  };

  P.keyMore = function (e) {
    if (this.isOpen() || e.altKey || e.ctrlKey || e.metaKey) return false;
    var done = false;
    if (this.native.multiple) {
      if (e.key === 'Backspace') done = unchoose(this, removable(this).slice(-1));
    } else if ((e.key === 'Delete' || e.key === 'Backspace') && this.hasAttribute('clear')) {
      done = this.clear();
    }
    if (done) e.preventDefault();
    return done;
  };

  // The core defines the element before this file runs, so a select already in the page was built without these hooks:
  // it gets its parts and its field now.
  Array.prototype.forEach.call(document.querySelectorAll('sheen-select'), function (el) {
    if (el instanceof SheenSelect && el.trigger) { el.buildMore(); el.drawField(); }
  });
})(SheenSelect.prototype);

// ---- 77-date-field.js
// <sheen-date-field placeholder="Pick a date" prev="Previous month" next="Next month">
//   <input type="date" name="due" min="2026-01-01">
// </sheen-date-field>
// <sheen-date-range placeholder="Any dates" prev="…" next="…" from="From" to="To" [apply="Apply" cancel="Cancel" note="…"]>
//   <input type="date" name="from"><input type="date" name="to">
// </sheen-date-range>
//   The kit's own date field (0.8.0) around the page's native date input(s), which stay the form value: name, min, max,
//   required, disabled (its own or a fieldset's), form reset and FormData are the native input's, and a framework binds the
//   input as it binds any date input. Values are ISO yyyy-mm-dd. The element draws a button that shows the date, formatted
//   by Intl.DateTimeFormat for the nearest lang (month and weekday names and digits are the locale's), and a calendar popup.
//   Words come from attributes only: placeholder, label (the name when no <label> names the input), prev, next, clear (a
//   footer button that empties the value), and for a range from and to (the two ends under the calendar), apply and cancel
//   (picks wait for Apply), note (a line in the footer) and custom (the preset row checked when no preset matches).
//   first-day (1 Monday … 7 Sunday) overrides the locale's first day of the week; weekdays="Mo Tu We Th Fr Sa Su" (from
//   Monday) overrides Intl's narrow weekday names; today="yyyy-mm-dd" sets the day marked as today (a market's own time).
//   variant="control" draws the find-row control (a calendar glyph, the value, a chevron); compact keeps only the glyph in a
//   narrow list kit. A range takes presets = [{label, start, end}], shown beside the calendar.
//   formatDate = (iso) => words (0.11.0) writes each date the field shows, in the field and a range's two ends, in the
//   page's own format ("Sat 14 Nov"); a range joins its two ends with a dash. Without it the field writes the day, short
//   month and year for the nearest lang ("Nov 14, 2026"), as before. The calendar's names for screen readers stay Intl's.
//   In the grid: arrows move by day and week (mirrored in Arabic), PageUp and PageDown by month (with Shift by year), Home
//   and End to the week's ends, Enter or Space picks, Esc closes (marked handled: one Esc closes one layer), Tab stays in
//   the popup. A range's second pick before its first swaps them. A pick sets the native input(s) and fires input then
//   change on each one that changed, bubbling, as the browser's own field does; nothing fires when the page sets a value.
var NATIVE_PROPS = ['value', 'valueAsDate', 'valueAsNumber'];
var NATIVE_VALUE = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value');
var DAY_MS = 864e5;
var A_MONDAY = '2024-01-01';

function isoTime(s) {
  var m = /^(\d{4,})-(\d{2})-(\d{2})$/.exec(s || '');
  return m ? Date.UTC(+m[1], +m[2] - 1, +m[3]) : null;
}
function isoOf(t) {
  var d = new Date(t);
  return String(d.getUTCFullYear()).padStart(4, '0') + '-' + String(d.getUTCMonth() + 1).padStart(2, '0') + '-' + String(d.getUTCDate()).padStart(2, '0');
}
function isoDate(s) { return isoTime(s) == null ? '' : s; }
function addDays(iso, n) { return isoOf(isoTime(iso) + n * DAY_MS); }
function monthDays(y, m) { return new Date(Date.UTC(y, m + 1, 0)).getUTCDate(); }
// The same day n months on, or the month's last day when it is shorter (31 Jan + 1 → 28 Feb).
function addMonths(iso, n) {
  var d = new Date(isoTime(iso)), y = d.getUTCFullYear(), m = d.getUTCMonth() + n;
  var ty = y + Math.floor(m / 12), tm = ((m % 12) + 12) % 12;
  return isoOf(Date.UTC(ty, tm, Math.min(d.getUTCDate(), monthDays(ty, tm))));
}
function monthOf(iso) { return iso.slice(0, 8) + '01'; }
function lastOfMonth(iso) { var d = new Date(isoTime(iso)); return isoOf(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), monthDays(d.getUTCFullYear(), d.getUTCMonth()))); }
function isoWeekday(iso) { return new Date(isoTime(iso)).getUTCDay() || 7; }
function fire(input, type) { input.dispatchEvent(new Event(type, { bubbles: true })); }
function mark(el, off) { if (off) el.setAttribute('aria-disabled', 'true'); else el.removeAttribute('aria-disabled'); }

class SheenDateBase extends HTMLElement {
  static get observedAttributes() { return ['placeholder', 'label', 'prev', 'next', 'clear', 'apply', 'cancel', 'note', 'from', 'to', 'custom', 'first-day', 'weekdays', 'today', 'variant', 'compact', 'lang']; }
  connectedCallback() {
    if (this.trigger) return;
    var self = this;
    // A property a framework set before this element was defined sits on the instance and hides the accessor: set it again.
    ['presets', 'formatDate'].forEach(function (p) {
      if (!Object.prototype.hasOwnProperty.call(self, p)) return;
      var v = self[p];
      delete self[p];
      self[p] = v;
    });
    if (!this.found()) {
      // A framework may connect the element before it appends the input(s): wrap them once they arrive.
      if (!this.waiting) {
        this.waiting = new MutationObserver(function () { if (self.found()) { self.waiting.disconnect(); self.waiting = null; self.build(); } });
        this.waiting.observe(this, { childList: true, subtree: true });
      }
      return;
    }
    this.build();
  }
  disconnectedCallback() { if (this.shown) this.hide(); }
  attributeChangedCallback() { if (this.trigger) this.refresh(); }
  // The page's native date inputs, in order: one for a field, two for a range.
  found() {
    var list = Array.prototype.filter.call(this.querySelectorAll('input'), function (i) { return !i.closest('.sheen-date-pop'); });
    return list.length >= this.ends ? list.slice(0, this.ends) : null;
  }
  build() {
    var self = this;
    this.inputs = this.found();
    this._presets = this._presets || [];
    this.text = h('span', { class: 'sheen-date-text', id: uid('date-value') });
    this.trigger = h('button', { type: 'button', id: uid('date-trigger'), 'aria-haspopup': 'dialog', 'aria-expanded': 'false' });
    // tabindex -1: a press on the popup's padding keeps focus inside it.
    this.pop = h('div', { class: 'sheen-date-pop sheen-menu sheen-glass', role: 'dialog', id: uid('date-pop'), tabindex: '-1' });
    this.pop.hidden = true;
    this.trigger.setAttribute('aria-controls', this.pop.id);
    this.appendChild(this.trigger);
    this.appendChild(this.pop);
    this.inputs.forEach(function (input) { self.wrap(input); });
    // A press on a <label> of the inputs would focus the hidden input first (and blur it at once): the button takes it.
    this.inputs.forEach(function (input) {
      Array.prototype.forEach.call(input.labels || [], function (label) {
        label.addEventListener('click', function (e) {
          if (self.contains(e.target)) return;
          e.preventDefault();
          if (!self.trigger.disabled) self.trigger.focus();
        });
      });
    });
    var fieldset = this.closest('fieldset');
    this.watcher = new MutationObserver(function () { self.sync(); });
    this.inputs.forEach(function (input) { self.watcher.observe(input, { attributes: true, attributeFilter: ['disabled', 'readonly', 'required', 'min', 'max', 'aria-invalid', 'value'] }); });
    if (fieldset) this.watcher.observe(fieldset, { attributes: true, attributeFilter: ['disabled'] });
    this.trigger.addEventListener('click', function () { if (self.shown) self.close(); else self.open(); });
    this.trigger.addEventListener('keydown', function (e) {
      if ((e.key === 'ArrowDown' || e.key === 'ArrowUp') && !self.shown) { e.preventDefault(); self.open(); }
    });
    this.pop.addEventListener('click', function (e) { self.press(e); });
    this.pop.addEventListener('keydown', function (e) { self.key(e); });
    this.pop.addEventListener('pointerover', function (e) {
      var cell = e.target.closest && e.target.closest('.sheen-cal-day');
      if (self.picking === 1 && cell && self.hover !== cell.dataset.date) { self.hover = cell.dataset.date; self.paint(); }
    });
    this.pop.addEventListener('pointerleave', function () { if (self.hover) { self.hover = null; self.paint(); } });
    // Focus leaving the whole field closes it and blurs the native input(s), so a form marks them touched.
    this.addEventListener('focusin', function () { self.inside = true; });
    this.addEventListener('focusout', function () {
      if (self.building) return;
      window.setTimeout(function () {
        var now = document.activeElement;
        if (self.contains(now)) return;
        if (self.shown && now && now !== document.body) self.hide();
        if (self.inside) {
          self.inside = false;
          self.inputs.forEach(function (input) { input.dispatchEvent(new FocusEvent('blur')); input.dispatchEvent(new FocusEvent('focusout', { bubbles: true })); });
        }
      }, 0);
    });
    this.refresh();
  }
  // The native input stays in the form, hidden; setting its value by property (a framework) redraws the field.
  wrap(input) {
    var self = this;
    input.classList.add('sheen-date-native');
    input.setAttribute('tabindex', '-1');
    input.setAttribute('aria-hidden', 'true');
    NATIVE_PROPS.forEach(function (p) {
      var desc = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, p);
      if (!desc || !desc.set) return;
      Object.defineProperty(input, p, { configurable: true, enumerable: true,
        get: function () { return desc.get.call(this); },
        set: function (v) { desc.set.call(this, v); self.sync(); } });
    });
    // A press on a label lands on the native input: the field's button takes the focus.
    input.addEventListener('focus', function () { if (!self.trigger.disabled) self.trigger.focus(); });
    if (input.form) input.form.addEventListener('reset', function () { window.setTimeout(function () { self.sync(); }, 0); });
  }
  get presets() { return this._presets || []; }
  set presets(v) {
    this._presets = Array.isArray(v) ? v.filter(function (p) { return p && isoDate(p.start) && isoDate(p.end); }) : [];
    this.toggleAttribute('data-presets', this.ends === 2 && this._presets.length > 0);
    if (this.trigger) this.refresh();
  }
  // The native values as they are now: [start] or [start, end].
  values() { return (this.inputs || []).map(function (i) { return isoDate(NATIVE_VALUE.get.call(i)); }); }
  word(name) { return this.getAttribute(name); }
  locale() { return nearestLang(this); }
  // The page's words for a date (0.11.0): a function from an ISO day to its words.
  get formatDate() { return this._formatDate || null; }
  set formatDate(fn) {
    this._formatDate = typeof fn === 'function' ? fn : null;
    if (this.trigger) this.refresh();
  }
  // A date's words: the page's formatDate, else the day, short month and year for the nearest lang.
  dayWords() {
    var own = this.formatDate, f = this.format({ day: 'numeric', month: 'short', year: 'numeric' });
    return function (iso) { return own ? String(own(iso)) : f.format(new Date(isoTime(iso))); };
  }
  format(opts) { return new Intl.DateTimeFormat(this.locale(), Object.assign({ timeZone: 'UTC' }, opts)); }
  firstDay() {
    var n = parseInt(this.getAttribute('first-day'), 10);
    if (n >= 1 && n <= 7) return n;
    try {
      var loc = new Intl.Locale(this.locale() || new Intl.DateTimeFormat().resolvedOptions().locale);
      var info = typeof loc.getWeekInfo === 'function' ? loc.getWeekInfo() : loc.weekInfo;
      if (info && info.firstDay) return info.firstDay;
    } catch (e) { /* no week data: ISO weeks */ }
    return 1;
  }
  today() {
    var set = isoDate(this.getAttribute('today'));
    if (set) return set;
    var n = new Date();
    return isoOf(Date.UTC(n.getFullYear(), n.getMonth(), n.getDate()));
  }
  // The days a pick may take: within every input's min and max.
  bounds() {
    var lo = '', hi = '';
    (this.inputs || []).forEach(function (i) {
      var a = isoDate(i.getAttribute('min')), b = isoDate(i.getAttribute('max'));
      if (a && (!lo || a > lo)) lo = a;
      if (b && (!hi || b < hi)) hi = b;
    });
    return { lo: lo, hi: hi };
  }
  allowed(iso) { var b = this.bounds(); return !(b.lo && iso < b.lo) && !(b.hi && iso > b.hi); }
  clampDay(iso) { var b = this.bounds(); return b.lo && iso < b.lo ? b.lo : b.hi && iso > b.hi ? b.hi : iso; }
  disabledNow() {
    return this.inputs.some(function (i) { return i.disabled || !!i.closest('fieldset[disabled]'); });
  }
  isOpen() { return !!this.shown; }

  refresh() {
    this.look();
    this.name();
    this.frame();
    if (this.shown) { this.drawMonth(); this.paint(); }
    this.sync();
  }
  // The trigger's look: the dense field, or the find-row control with a calendar glyph.
  look() {
    var control = this.getAttribute('variant') === 'control';
    this.trigger.className = (control ? 'sheen-control ' : '') + 'sheen-date-trigger';
    this.trigger.classList.toggle('sheen-compact-glyph', control && this.hasAttribute('compact'));
    var chev = glyph('chevron-down', control ? 15 : 18);
    chev.classList.add('sheen-date-chevron', 'sheen-control-chevron');
    var icon = control ? glyph('calendar', 15) : null;
    if (icon) icon.classList.add('sheen-date-icon');
    this.trigger.replaceChildren.apply(this.trigger, [icon, this.text, chev].filter(Boolean));
  }
  // Names: the <label>s of the (first) native input, by labelIds() (00-core.js): a <label> around the field by its parts
  // outside the field, so the open calendar never reads into the name; else the label attribute. The value is read
  // after the name, unless a label around the field with bare words names it whole and already holds the value.
  name() {
    var self = this, labels = Array.prototype.slice.call(this.inputs[0].labels || []);
    var t = this.trigger, label = this.word('label');
    t.removeAttribute('aria-label');
    this.pop.removeAttribute('aria-label');
    if (labels.length) {
      var ids = labelIds(labels, this);
      var whole = labels.some(function (l) { return l.contains(self) && ids.indexOf(l.id) >= 0; });
      t.setAttribute('aria-labelledby', ids.join(' ') + (whole ? '' : ' ' + this.text.id));
      this.pop.setAttribute('aria-labelledby', ids.join(' '));
    } else if (label) {
      t.setAttribute('aria-label', label);
      t.setAttribute('aria-labelledby', t.id + ' ' + this.text.id);
      this.pop.removeAttribute('aria-labelledby');
      this.pop.setAttribute('aria-label', label);
    } else {
      t.removeAttribute('aria-labelledby');
      this.pop.removeAttribute('aria-labelledby');
    }
  }
  // The popup's parts: presets (a range with presets), the calendar's head and grid, the two ends, the footer.
  frame() {
    var w = this.word.bind(this), body = h('div', { class: 'sheen-date-body' });
    this.presetBox = null;
    if (this.ends === 2 && this.presets.length) {
      this.presetBox = h('div', { class: 'sheen-date-presets', role: 'radiogroup' });
      var rows = this.presets.map(function (p, i) { return { label: p.label, at: i }; });
      if (w('custom')) rows.push({ label: w('custom'), at: -1 });
      var box = this.presetBox;
      rows.forEach(function (r) {
        box.appendChild(h('button', { type: 'button', role: 'radio', class: 'sheen-date-preset', 'aria-checked': 'false', tabindex: '-1', 'data-preset': String(r.at) },
          h('span', { class: 'sheen-date-tick', 'aria-hidden': 'true' }), h('span', { text: r.label })));
      });
      body.appendChild(box);
    }
    this.prevButton = h('button', { type: 'button', class: 'sheen-cal-prev', 'aria-label': w('prev') }, glyph('back', 16));
    this.nextButton = h('button', { type: 'button', class: 'sheen-cal-next', 'aria-label': w('next') }, glyph('chevron', 16));
    this.heading = h('b', { class: 'sheen-cal-title', id: uid('cal-title'), 'aria-live': 'polite' });
    this.grid = h('div', { class: 'sheen-cal-grid', role: 'grid', 'aria-labelledby': this.heading.id });
    var cal = h('div', { class: 'sheen-cal' }, h('div', { class: 'sheen-cal-head' }, this.prevButton, this.heading, this.nextButton), this.grid);
    this.endBox = null;
    if (this.ends === 2 && (w('from') || w('to'))) {
      this.endBox = h('div', { class: 'sheen-date-ends' },
        h('span', { class: 'sheen-date-end' }, h('small', { text: w('from') || '' }), h('b')),
        h('span', { class: 'sheen-date-end' }, h('small', { text: w('to') || '' }), h('b')));
      cal.appendChild(this.endBox);
    }
    body.appendChild(cal);
    var parts = [body];
    if (w('note') || w('clear') || w('apply')) {
      parts.push(h('div', { class: 'sheen-date-foot' },
        w('note') ? h('small', { class: 'sheen-date-note', text: w('note') }) : null,
        w('clear') ? h('button', { type: 'button', class: 'sheen-link-button sheen-date-clear', text: w('clear') }) : null,
        w('apply') && w('cancel') ? h('button', { type: 'button', class: 'sheen-link-button sheen-date-cancel', text: w('cancel') }) : null,
        w('apply') ? h('button', { type: 'button', class: 'sheen-button sheen-small sheen-glass-prominent sheen-date-apply', text: w('apply') }) : null));
    }
    this.building = true;
    this.pop.replaceChildren.apply(this.pop, parts);
    this.building = false;
    if (!this.pop.hasAttribute('aria-label') && !this.pop.hasAttribute('aria-labelledby')) this.pop.setAttribute('aria-labelledby', this.heading.id);
  }

  // Redraws the field and an open calendar from the native inputs; marks disabled, required and invalid from them.
  sync() {
    if (!this.trigger) return;
    var vals = this.values(), off = this.disabledNow();
    this.trigger.disabled = off;
    this.toggleAttribute('data-disabled', off);
    var readonly = this.inputs.some(function (i) { return i.readOnly; });
    this.toggleAttribute('data-readonly', readonly);
    if (this.inputs.some(function (i) { return i.required; })) this.trigger.setAttribute('aria-required', 'true');
    else this.trigger.removeAttribute('aria-required');
    if (this.inputs.some(function (i) { return i.getAttribute('aria-invalid') === 'true'; })) this.trigger.setAttribute('aria-invalid', 'true');
    else this.trigger.removeAttribute('aria-invalid');
    this.drawField(vals);
    if (this.shown) {
      if (off) { this.hide(); return; }
      this.pending = vals;
      this.picking = 0;
      this.paint();
    }
  }
  // The field's words: the date, a preset's label, the range, or the placeholder.
  drawField(vals) {
    var shown = this.fieldText(vals), chosen = vals.some(Boolean);
    this.text.textContent = shown != null ? shown : this.word('placeholder') || '';
    this.text.classList.toggle('sheen-date-placeholder', shown == null);
    this.toggleAttribute('data-chosen', chosen);
  }
  fieldText(vals) {
    var f = this.format({ day: 'numeric', month: 'short', year: 'numeric' }), one = this.dayWords(), s = vals[0], e = vals[1];
    if (this.ends === 2) {
      var preset = this.matching(vals);
      if (preset) return preset.label;
      // Intl writes a range of its own dates ("Nov 14 – 20, 2026"); the page's words for each end are joined by a dash.
      if (s && e) return !this.formatDate && typeof f.formatRange === 'function' ? f.formatRange(new Date(isoTime(s)), new Date(isoTime(e))) : one(s) + ' – ' + one(e);
      if (e) return one(e);
    }
    return s ? one(s) : null;
  }
  matching(vals) {
    if (!vals[0] || !vals[1]) return null;
    return this.presets.filter(function (p) { return p.start === vals[0] && p.end === vals[1]; })[0] || null;
  }

  open() {
    if (this.shown || this.trigger.disabled || this.hasAttribute('data-readonly')) return;
    var self = this;
    this.pending = this.values();
    this.picking = 0;
    this.hover = null;
    this.focusDay = this.clampDay(this.pending[0] || this.pending[1] || this.today());
    this.month = monthOf(this.focusDay);
    this.setAttribute('data-open', '');
    this.trigger.setAttribute('aria-expanded', 'true');
    this.pop.style.setProperty('--sheen-date-anchor-size', (this.trigger.getBoundingClientRect().width || 0) + 'px');
    this.frame();
    this.drawMonth();
    this.paint();
    this.shown = popup(this.pop, this.trigger, this, function () { self.hide(); });
    this.focusOn(this.focusDay);
  }
  // Closes and leaves focus where it is (a press outside, focus that moved on); picks not yet applied are dropped.
  hide() {
    if (this.shown) { this.shown.stop(); this.shown = null; }
    this.pop.hidden = true;
    this.pending = null;
    this.removeAttribute('data-open');
    this.trigger.setAttribute('aria-expanded', 'false');
  }
  // Closes and gives focus back to the field's button: Esc, a pick, Apply, Cancel, the button itself.
  close() { this.hide(); this.trigger.focus(); }

  // The month's grid: a row of weekday names, then its weeks, the days before the 1st left empty.
  drawMonth() {
    var first = this.month, start = this.firstDay();
    var full = this.format({ dateStyle: 'full' }), num = this.format({ day: 'numeric' });
    var narrow = this.format({ weekday: 'narrow' }), long = this.format({ weekday: 'long' });
    var names = (this.word('weekdays') || '').trim().split(/\s*,\s*|\s+/);
    if (names.length !== 7) names = null;
    this.heading.textContent = this.format({ month: 'long', year: 'numeric' }).format(new Date(isoTime(first)));
    var rows = [], head = h('div', { class: 'sheen-cal-row sheen-cal-weekdays', role: 'row' });
    for (var i = 0; i < 7; i++) {
      var wd = ((start - 1 + i) % 7) + 1, ref = new Date(isoTime(addDays(A_MONDAY, wd - 1)));
      head.appendChild(h('small', { role: 'columnheader', 'aria-label': long.format(ref), text: names ? names[wd - 1] : narrow.format(ref) }));
    }
    rows.push(head);
    var lead = (isoWeekday(first) - start + 7) % 7, count = monthDays(+first.slice(0, 4), +first.slice(5, 7) - 1);
    var cells = [];
    for (var b = 0; b < lead; b++) cells.push(h('span', { role: 'gridcell', class: 'sheen-cal-blank' }));
    for (var d = 0; d < count; d++) {
      var iso = addDays(first, d), at = new Date(isoTime(iso));
      cells.push(h('button', { type: 'button', role: 'gridcell', class: 'sheen-cal-day', tabindex: '-1', 'data-date': iso, 'aria-label': full.format(at) }, num.format(at)));
    }
    while (cells.length % 7) cells.push(h('span', { role: 'gridcell', class: 'sheen-cal-blank' }));
    for (var r = 0; r < cells.length; r += 7) rows.push(h.apply(null, ['div', { class: 'sheen-cal-row', role: 'row' }].concat(cells.slice(r, r + 7))));
    this.building = true;
    this.grid.replaceChildren.apply(this.grid, rows);
    this.building = false;
    // A month button whose month lies wholly outside min or max is off (aria-disabled: it keeps focus if it has it).
    var bounds = this.bounds();
    mark(this.prevButton, !!(bounds.lo && bounds.lo >= first));
    mark(this.nextButton, !!(bounds.hi && bounds.hi <= lastOfMonth(first)));
    if (this.shown) this.shown.place();
  }
  // The days' states: selected (the date, or every day of the range), the range's ends, a range being drawn, today,
  // out of min and max; the presets' check; the ends under the calendar.
  paint() {
    if (!this.pending) return;
    var p = this.pending, s = p[0] || '', e = this.ends === 2 ? p[1] || '' : '', today = this.today(), self = this;
    var lo = s, hi = e || s;
    var preview = this.ends === 2 && this.picking === 1 && s ? (this.hover || this.focusDay) : '';
    var pa = preview && preview < s ? preview : s, pb = preview && preview > s ? preview : s;
    Array.prototype.forEach.call(this.grid.querySelectorAll('.sheen-cal-day'), function (cell) {
      var iso = cell.dataset.date;
      var selected = !!s && iso >= lo && iso <= hi;
      cell.setAttribute('aria-selected', selected ? 'true' : 'false');
      cell.classList.toggle('sheen-cal-end', !!iso && (iso === s || iso === e));
      cell.classList.toggle('sheen-cal-in', !!preview && !selected && iso >= pa && iso <= pb);
      if (iso === today) cell.setAttribute('aria-current', 'date'); else cell.removeAttribute('aria-current');
      mark(cell, !self.allowed(iso));
      cell.setAttribute('tabindex', iso === self.focusDay ? '0' : '-1');
    });
    if (this.presetBox) {
      var match = this.matching(p), rows = Array.prototype.slice.call(this.presetBox.children), any = p.some(Boolean);
      rows.forEach(function (row) {
        var at = +row.dataset.preset;
        var on = at >= 0 ? !!match && self.presets[at] === match : any && !match;
        row.setAttribute('aria-checked', on ? 'true' : 'false');
      });
      var stop = rows.filter(function (row) { return row.getAttribute('aria-checked') === 'true'; })[0] || rows[0];
      rows.forEach(function (row) { row.setAttribute('tabindex', row === stop ? '0' : '-1'); });
    }
    if (this.endBox) {
      var one = this.dayWords();
      Array.prototype.forEach.call(this.endBox.querySelectorAll('b'), function (b, i) { b.textContent = p[i] ? one(p[i]) : ''; });
    }
  }
  // Moves the grid's focus to a day (kept within min and max), turning the month when it lies in another.
  focusOn(iso) {
    iso = this.clampDay(iso);
    this.focusDay = iso;
    if (monthOf(iso) !== this.month) { this.month = monthOf(iso); this.building = true; this.drawMonth(); }
    this.paint();
    var cell = this.grid.querySelector('.sheen-cal-day[data-date="' + iso + '"]');
    if (cell) cell.focus();
    this.building = false;
  }
  turn(by) {
    var btn = by < 0 ? this.prevButton : this.nextButton;
    if (btn.getAttribute('aria-disabled') === 'true') return;
    this.month = monthOf(addMonths(this.month, by));
    var day = this.clampDay(addMonths(this.focusDay, by));
    this.focusDay = monthOf(day) === this.month ? day : this.clampDay(this.month);
    this.drawMonth();
    this.paint();
  }
  pick(iso) {
    if (!this.allowed(iso)) return;
    if (this.ends === 1) this.pending = [iso];
    else if (this.picking !== 1) { this.pending = [iso, '']; this.picking = 1; }
    else {
      var s = this.pending[0];
      this.pending = iso < s ? [iso, s] : [s, iso];
      this.picking = 0;
    }
    this.focusDay = iso;
    this.hover = null;
    if (this.picking === 0 && !this.hasAttribute('apply')) { this.commit(this.pending); this.close(); return; }
    this.paint();
    // the picked day takes the grid's focus (a press doesn't move it everywhere)
    if (this.grid.contains(document.activeElement)) this.focusOn(iso);
  }
  // Writes the values into the native inputs and fires input then change on each one that changed.
  commit(vals) {
    var changed = [];
    this.inputs.forEach(function (input, i) {
      var v = vals[i] || '';
      if (NATIVE_VALUE.get.call(input) !== v) { NATIVE_VALUE.set.call(input, v); changed.push(input); }
    });
    changed.forEach(function (input) { fire(input, 'input'); fire(input, 'change'); });
    this.sync();
  }
  press(e) {
    // A press inside a <label> around the field would also reach the native input: the popup keeps it.
    e.preventDefault();
    var t = e.target, cell = t.closest('.sheen-cal-day');
    if (cell) { this.pick(cell.dataset.date); return; }
    if (t.closest('.sheen-cal-prev')) return this.turn(-1);
    if (t.closest('.sheen-cal-next')) return this.turn(1);
    var row = t.closest('.sheen-date-preset');
    if (row) {
      var at = +row.dataset.preset;
      if (at < 0) { this.picking = 0; this.focusOn(this.pending[0] || this.focusDay); return; }
      var p = this.presets[at];
      this.pending = [p.start, p.end];
      this.picking = 0;
      if (!this.hasAttribute('apply')) { this.commit(this.pending); this.close(); return; }
      this.focusDay = this.clampDay(p.start);
      this.month = monthOf(this.focusDay);
      this.drawMonth();
      this.paint();
      return;
    }
    if (t.closest('.sheen-date-clear')) { this.commit(this.inputs.map(function () { return ''; })); this.close(); return; }
    if (t.closest('.sheen-date-cancel')) { this.close(); return; }
    if (t.closest('.sheen-date-apply')) { this.commit(this.pending); this.close(); }
  }
  key(e) {
    if (e.key === 'Escape') {
      if (!e.defaultPrevented) { e.preventDefault(); this.close(); }
      return;
    }
    if (e.key === 'Tab') return this.trap(e);
    var t = e.target;
    if (t.classList && t.classList.contains('sheen-date-preset')) {
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault();
        var rows = Array.prototype.slice.call(this.presetBox.children), at = rows.indexOf(t);
        rows[(at + (e.key === 'ArrowDown' ? 1 : -1) + rows.length) % rows.length].focus();
      }
      return;
    }
    if (!t.classList || !t.classList.contains('sheen-cal-day')) return;
    var d = this.focusDay, rtl = isRtl(this), start = this.firstDay(), into = (isoWeekday(d) - start + 7) % 7, to = null;
    if (e.key === 'ArrowRight') to = addDays(d, rtl ? -1 : 1);
    else if (e.key === 'ArrowLeft') to = addDays(d, rtl ? 1 : -1);
    else if (e.key === 'ArrowDown') to = addDays(d, 7);
    else if (e.key === 'ArrowUp') to = addDays(d, -7);
    else if (e.key === 'PageDown') to = addMonths(d, e.shiftKey ? 12 : 1);
    else if (e.key === 'PageUp') to = addMonths(d, e.shiftKey ? -12 : -1);
    else if (e.key === 'Home') to = addDays(d, -into);
    else if (e.key === 'End') to = addDays(d, 6 - into);
    else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); this.pick(d); return; }
    if (to) { e.preventDefault(); this.focusOn(to); }
  }
  // Tab and Shift+Tab go round the popup's stops: it is a dialog, and Esc is the way out.
  trap(e) {
    var stops = Array.prototype.filter.call(this.pop.querySelectorAll('button'), function (b) { return b.getAttribute('tabindex') !== '-1' && !b.disabled; });
    if (!stops.length) return;
    var first = stops[0], last = stops[stops.length - 1], now = document.activeElement;
    if (e.shiftKey && (now === first || now === this.pop)) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && now === last) { e.preventDefault(); first.focus(); }
  }
}

class SheenDateField extends SheenDateBase {
  get ends() { return 1; }
  get input() { return this.inputs ? this.inputs[0] : this.querySelector('input'); }
  get value() { return this.input ? isoDate(NATIVE_VALUE.get.call(this.input)) : ''; }
  set value(v) { if (this.input) { NATIVE_VALUE.set.call(this.input, v || ''); this.sync(); } }
}
class SheenDateRange extends SheenDateBase {
  get ends() { return 2; }
  get value() { var v = this.values(); return { start: v[0] || '', end: v[1] || '' }; }
  set value(v) {
    if (!this.inputs) return;
    NATIVE_VALUE.set.call(this.inputs[0], (v && v.start) || '');
    NATIVE_VALUE.set.call(this.inputs[1], (v && v.end) || '');
    this.sync();
  }
}
define('sheen-date-field', SheenDateField);
define('sheen-date-range', SheenDateRange);

// ---- 78-lookup.js
// <sheen-lookup name="area" placeholder="Any area" search="Search areas" loading="Searching…" empty="No matches"
//   error="Couldn't load the areas" retry="Try again" more="@count of @total shown. Type to narrow" clear="Clear"> (0.9.0)
//   A select whose options the page brings, one answer per query, for lists too long to load whole (a search through an
//   API over 10 000 rows). It is <sheen-select> (75-select.js, 76-select-more.js) with the same field, list, keys, ARIA,
//   chips, clear button, looks and native select (the form value); only where the options come from differs.
//   The list always opens with a search box. Opening asks for "" at once; typing asks for the trimmed query once the
//   person stops typing for delay ms (TYPING_PAUSE_MS by default, 05-typing.js), and never while an input method composes. Each ask fires
//   sheen-lookup-query {query, signal, respond} on the element. Call respond(answer) with the options
//   [{value, label, disabled, hint, meta, group}] (meta, 0.9.1: a short text at the row's end edge, such as a count), with {options, total} (total: how many match in all), or with a promise of
//   either, and pass signal to fetch(). A newer ask, closing the list or leaving the page aborts the signal, and the
//   answer to an older ask is dropped, so a slow reply never overwrites a newer one. A promise that rejects shows the
//   error line, unless its signal was aborted. el.options = [...] is the answer to the current ask, without respond.
//   Every ask needs an answer: until one comes the spinner turns and Enter picks nothing, so a page that skips a query
//   (one too short to send) answers it with [] or with what it already has.
//   While an ask is out, a spinner takes the search glyph's place and the listbox is aria-busy; the rows of the last
//   answer stay, and Enter picks nothing until the new ones arrive. One status line (role=status) under the rows says what
//   there is: loading while no rows are drawn yet, empty for an answer with none, error with a retry button (retry;
//   Enter in the search box does the same), more ("@count" rows, "@total" in all, written for the nearest lang) when
//   the answer holds fewer than total.
//   A state whose attribute is missing leaves the line quiet.
//   Chosen options stay chosen when an answer lacks them: they stay in the native select, hidden from the list, and keep
//   their label in the field or their chip. Chips follow the order the options were chosen in. el.chosen reads
//   [{value, label}] and sets the choice with its labels (an edit form's stored value, which no answer has brought yet),
//   without events, as value and values do; value and values reach only options the select holds. In the markup, the
//   chosen options are the starting choice and the others go. A single lookup keeps a hidden "" option first, so
//   nothing chosen is the value "" and required works as on a select with a placeholder option.
if (typeof SheenSelect === 'function' && typeof SheenSelect.prototype.buildSearch === 'function') (function () {
  // The entries of an answer or a choice, by their value as text: a value twice keeps its first entry, and "" (nothing
  // chosen) is no entry.
  function lookupEntries(list) {
    var seen = Object.create(null);
    return (Array.isArray(list) ? list : []).filter(function (e) {
      if (!e) return false;
      var v = e.value == null ? '' : String(e.value);
      if (v === '' || seen[v]) return false;
      seen[v] = true;
      return true;
    });
  }

  class SheenLookup extends SheenSelect {
    connectedCallback() {
      // A choice a framework set before this element was defined sits on the instance: set it again.
      if (Object.prototype.hasOwnProperty.call(this, 'chosen')) {
        var v = this.chosen;
        delete this.chosen;
        this.chosen = v;
      }
      super.connectedCallback();
    }

    disconnectedCallback() {
      super.disconnectedCallback();
      this.halt();
    }

    attributeChangedCallback(name) {
      super.attributeChangedCallback(name);
      // A select this element made turned single or multiple: the "" option comes or goes.
      if (name === 'multiple' && this.made && this.trigger) this.show(this.lastList || []);
    }

    // The select's frame, then the markup's options settled (the chosen ones stay, kept) and a choice set before the build.
    build() {
      super.build();
      if (!this._options) this.place(null);
      var chosen = this._chosen;
      this._chosen = null;
      if (chosen) this.chosen = chosen;
      if (this.watcher) this.watcher.takeRecords();
      this.sync();
    }

    // Options set before the build: the answer to the first ask.
    writeOptions() { this.place(this._options); }

    set options(list) {
      this._options = Array.isArray(list) ? list : [];
      if (this.trigger) this.answered(this._options);
    }

    get chosen() {
      if (!this.trigger) return (this._chosen || []).map(function (c) { return { value: String(c.value), label: c.label == null ? '' : String(c.label) }; });
      return this.chosenOptions().map(function (o) { return { value: o.value, label: o.label }; });
    }

    // Chooses exactly these entries, with their labels, drawn at once and without events.
    set chosen(list) {
      var want = lookupEntries(Array.isArray(list) ? list : list ? [list] : []);
      if (!this.trigger) { this._chosen = want; return; }
      var n = this.native, all = Object.create(null);
      if (!n.multiple) want = want.slice(0, 1);
      Array.prototype.forEach.call(n.options, function (o) {
        if (!o.hasAttribute('data-none') && !(o.value in all)) all[o.value] = o;
      });
      this.order = want.map(function (c) {
        var value = String(c.value), o = all[value];
        if (!o) {
          o = h('option', { value: value, 'data-kept': '' });
          o.hidden = true;
          n.appendChild(o);
        }
        if (c.label != null) o.textContent = String(c.label);
        return value;
      });
      this.restore(this.order);
      if (this.watcher) this.watcher.takeRecords();
      this.sync();
    }

    // The chosen options, the "" option of a single lookup left out, in the order they were chosen: those chosen before
    // in their order, then the new ones in the list's order.
    chosenOptions() {
      var n = this.native, was = this.order || [];
      var sel = this.picked().filter(function (o) { return !o.hasAttribute('data-none') && (n.multiple || o.value !== ''); });
      var values = sel.map(function (o) { return o.value; });
      this.order = was.filter(function (v) { return values.indexOf(v) >= 0; })
        .concat(values.filter(function (v, i) { return was.indexOf(v) < 0 && values.indexOf(v) === i; }));
      return this.order.map(function (v) { return sel[values.indexOf(v)]; });
    }

    // The chips: every chosen option, those no answer holds now too, in the order they were chosen.
    chipItems() {
      var items = this.items;
      return this.chosenOptions().map(function (o) {
        var g = o.parentElement;
        return items.filter(function (i) { return i.option === o; })[0] ||
          { option: o, value: o.value, label: o.label, disabled: o.disabled || !!(g && g.tagName === 'OPTGROUP' && g.disabled) };
      });
    }

    // The "" option of a single lookup: hidden, without words (the placeholder shows), first.
    noneOption() {
      var n = this.native, none = this.none && this.none.parentNode === n ? this.none : n.querySelector('option[data-none]');
      if (!none) none = Array.prototype.filter.call(n.options, function (o) { return o.value === ''; })[0] || null;
      if (!none) none = h('option', { value: '' });
      none.setAttribute('data-none', '');
      none.hidden = true;
      none.textContent = '';
      this.none = none;
      return none;
    }

    // Writes an answer into the native select: the "" option of a single lookup, then one option per entry (inside one
    // <optgroup label> per group, in the order the groups first appear), then the chosen options the answer lacks,
    // hidden and kept. A chosen option the answer holds keeps its node and takes the answer's words. null: no answer.
    place(list) {
      var n = this.native, chosen = this.chosenOptions(), keep = chosen.map(function (o) { return o.value; });
      var nodes = n.multiple ? [] : [this.noneOption()], groups = Object.create(null), used = Object.create(null), byValue = Object.create(null);
      chosen.forEach(function (o) { byValue[o.value] = o; });
      lookupEntries(list).forEach(function (e) {
        var value = String(e.value), o = byValue[value] || h('option', { value: value });
        used[value] = true;
        o.textContent = e.label == null ? '' : String(e.label);
        o.disabled = !!e.disabled;
        selectPut(o, 'data-hint', e.hint ? String(e.hint) : null);
        selectPut(o, 'data-meta', e.meta == null || e.meta === '' ? null : String(e.meta));
        o.hidden = false;
        o.removeAttribute('data-kept');
        if (e.group == null || e.group === '') { nodes.push(o); return; }
        if (!groups[e.group]) nodes.push(groups[e.group] = h('optgroup', { label: String(e.group) }));
        groups[e.group].appendChild(o);
      });
      chosen.forEach(function (o) {
        if (used[o.value]) return;
        o.hidden = true;
        o.setAttribute('data-kept', '');
        nodes.push(o);
      });
      n.replaceChildren.apply(n, nodes);
      this.restore(keep);
    }

    // Chooses exactly these values through the browser's own accessors; a single lookup with none goes to its "" option.
    restore(values) {
      var n = this.native;
      if (n.multiple || values.length) this.choose(values);
      else selectRaw(n, 'selectedIndex', this.none && this.none.parentNode === n ? this.none.index : -1);
    }

    // Writes the rows and draws them; while open, the active option stays where it still is, else goes to the chosen one
    // of a single lookup, else to the first.
    show(list) {
      var was = this.active && this.active.option;
      this.place(list);
      if (this.watcher) this.watcher.takeRecords();
      this.sync();
      if (this.isOpen()) {
        var reach = this.visibleItems(), multiple = this.native.multiple;
        this.activate(reach.filter(function (i) { return i.option === was; })[0] ||
          (multiple ? null : reach.filter(function (i) { return i.option.selected; })[0]) || reach[0] || null);
      }
      this.status();
    }

    delay() { return typingPause(this); }

    // Asks the page for the options that match the query, now.
    ask(query) {
      var self = this, once = false;
      clearTimeout(this.timer);
      this.timer = null;
      if (this.ctrl) this.ctrl.abort();
      var ctrl = this.ctrl = window.AbortController ? new AbortController() : null;
      var ticket = this.ticket = (this.ticket || 0) + 1;
      this.asked = query;
      this.waiting = true;
      this.failed = false;
      this.status();
      emit(this, 'sheen-lookup-query', { query: query, signal: ctrl ? ctrl.signal : null, respond: function (answer) {
        if (once) return;
        once = true;
        var live = function () { return ticket === self.ticket && !(ctrl && ctrl.signal.aborted); };
        Promise.resolve(answer).then(function (a) { if (live()) self.answered(a); }, function () { if (live()) self.fail(); });
      } });
    }

    answered(a) {
      var list = Array.isArray(a) ? a : a && Array.isArray(a.options) ? a.options : [];
      var total = !Array.isArray(a) && a && a.total != null && isFinite(Number(a.total)) ? Number(a.total) : null;
      this.waiting = false;
      this.failed = false;
      this.answer = { total: total };
      this.lastList = list;
      this.show(list);
    }

    fail() {
      this.waiting = false;
      this.failed = true;
      this.answer = null;
      this.lastList = [];
      this.show([]);
    }

    retry() { this.ask(this.searchInput ? this.searchInput.value.trim() : ''); }

    // Stops the ask that is out and the one waiting for the typing to pause; an answer still on its way is dropped.
    halt() {
      clearTimeout(this.timer);
      this.timer = null;
      if (this.ctrl) this.ctrl.abort();
      this.ctrl = null;
      this.ticket = (this.ticket || 0) + 1;
      this.waiting = false;
    }

    // The search box is always there; the rows are the page's answer, so the query hides none of them.
    hasSearch() { return true; }
    filter() {}

    // The typing comes through whenTyped (buildMore), which waits for an input method's word.
    searched() {}

    // The typing: an ask once the person pauses; back to the query asked last, nothing new. (Not typed(): the select keeps
    // its type-ahead letters in this.typed.)
    askSoon() {
      var self = this, q = this.searchInput.value.trim();
      clearTimeout(this.timer);
      this.timer = null;
      if (q !== this.asked || this.failed) this.timer = setTimeout(function () { self.ask(q); }, this.delay());
      this.status();
    }

    // The select's parts, and the lookup's own: the spinner beside the search glyph, the status line under the rows.
    buildMore() {
      var self = this;
      if (!this.searchInput) {
        this.buildSearch();
        var input = this.searchInput;
        this.searchGlyph = input.previousElementSibling;
        this.spin = glyph('refresh', 15);
        this.spin.classList.add('sheen-lookup-spin');
        this.spin.setAttribute('hidden', '');
        input.parentElement.insertBefore(this.spin, input);
        whenTyped(input, function () { self.askSoon(); });
      }
      if (!this.statusLine) {
        this.statusWords = h('span', { class: 'sheen-lookup-words' });
        this.retryButton = h('button', { type: 'button', class: 'sheen-link-button sheen-lookup-retry', tabindex: '-1' });
        this.retryButton.hidden = true;
        this.retryButton.addEventListener('click', function (e) { e.preventDefault(); self.retry(); });
        this.statusLine = h('div', { class: 'sheen-lookup-status', role: 'status', 'aria-live': 'polite', 'data-quiet': '' }, this.statusWords, this.retryButton);
        this.pop.insertBefore(this.statusLine, this.list.nextSibling);
      }
      if (this.hasAttribute('clear') && !this.clearButton) this.buildClear();
      this.nameSearch();
    }

    // The search box's name: its search words, else the field's own name.
    nameSearch() {
      var input = this.searchInput;
      if (!input) return;
      var own = this.hasAttribute('search');
      selectPut(input, 'aria-labelledby', own ? null : this.trigger.getAttribute('aria-labelledby'));
      selectPut(input, 'aria-label', own ? this.getAttribute('search') : this.trigger.getAttribute('aria-label'));
    }

    name() {
      super.name();
      this.nameSearch();
    }

    drawClear() {
      super.drawClear();
      this.status();
    }

    onOpen() {
      super.onOpen();
      this.nameSearch();
      this.ask('');
    }

    // Closing stops every ask and drops the rows; the choice stays.
    onClose() {
      super.onClose();
      this.halt();
      this.asked = null;
      this.answer = null;
      this.failed = false;
      this.lastList = [];
      this.show([]);
    }

    // Enter and Alt+Up pick nothing while an ask is out (the rows are an older answer's); after an error Enter asks again.
    // Alt+Up picks only in a single list with an active option; anywhere else it closes, as the select's does.
    onKey(e) {
      var altUpPicks = e.key === 'ArrowUp' && e.altKey && !this.native.multiple && !!this.active;
      var picks = e.key === 'Enter' || altUpPicks;
      if (this.isOpen() && picks && !e.isComposing && !e.defaultPrevented) {
        if (this.failed && e.key === 'Enter') { e.preventDefault(); this.retry(); return; }
        if (this.timer || this.waiting) { e.preventDefault(); return; }
      }
      super.onKey(e);
    }

    // A number for the more line, written for the nearest lang (its digits and grouping), as the date field writes dates.
    number(n) {
      var holder = this.closest('[lang]'), lang = holder ? holder.getAttribute('lang') : '';
      try { return new Intl.NumberFormat(lang || undefined).format(n); } catch (e) { return String(n); }
    }

    // The spinner, aria-busy and the status line, from where the asking stands.
    status() {
      var line = this.statusLine;
      if (!line) return;
      var pending = !!this.timer || !!this.waiting, rows = this.items.length, a = this.answer, words = '', retry = false;
      if (this.failed) { words = this.getAttribute('error') || ''; retry = this.hasAttribute('retry'); }
      else if (pending) { if (!rows) words = this.getAttribute('loading') || ''; }
      else if (a && !rows) words = this.getAttribute('empty') || '';
      else if (a && a.total != null && a.total > rows) words = fill(this.getAttribute('more') || '', { count: this.number(rows), total: this.number(a.total) });
      this.statusWords.textContent = words;
      this.retryButton.textContent = retry ? this.getAttribute('retry') : '';
      this.retryButton.hidden = !retry;
      line.toggleAttribute('data-quiet', !words && !retry);
      this.spin.toggleAttribute('hidden', !pending);
      if (this.searchGlyph) this.searchGlyph.toggleAttribute('hidden', pending);
      selectPut(this.list, 'aria-busy', pending ? 'true' : null);
      this.toggleAttribute('data-loading', pending);
    }
  }
  define('sheen-lookup', SheenLookup);
})();

// ---- 79-chart.js
// <sheen-chart kind="line" label="Rating by week" unit="%" height="160" highlight="4" limit="90" limit-label="Limit 90%">
//   (0.11.0) A small bar or line chart in SVG and CSS, as the app mockups draw a report card's chart: the value over each
//   bar or point, the labels under them, an optional highlighted bar, an optional dashed limit line with its words.
//   chart.points = [{label, value, text}]: value is a number, or null for a gap (no bar, a break in the line); a value
//   below 0 sits on the axis. text, when given, is the value as the page writes it, else the value in the nearest lang's
//   digits followed by unit. kind: "bar" (the default) or "line"; a line's point that stands alone, a line of one or a
//   point between two gaps, draws as a round mark (0.17.1). highlight: the index of the bar that stands out, the
//   others dimmed (bars only). limit: a value drawn as a dashed line, with limit-label as its words (else the limit's
//   value and unit). height: the chart's height in px, else --sheen-chart-height as it is when the chart draws, else the
//   size token (180). label: the chart's name for screen readers. The shapes are SVG stretched to the width; every word
//   is HTML on top, so no text stretches. Screen readers skip the drawing and read a table of the labels and values.
//   The chart runs from the right where its own direction is right to left. Every word comes from the page; the element
//   writes none of its own.
var CHART_W = 600;        // the viewBox width; the drawing stretches to the element's width
var CHART_BELOW = 18;     // the band under the axis that holds the labels
var CHART_ABOVE = 12;     // the room over the highest value, for its words
var CHART_HEADROOM = 1.15; // the scale runs 15% past the highest value (or the limit)

class SheenChart extends HTMLElement {
  static get observedAttributes() { return ['kind', 'label', 'unit', 'height', 'highlight', 'limit', 'limit-label', 'lang']; }
  connectedCallback() {
    // A property a framework set before this element was defined sits on the instance and hides the accessor: set it again.
    if (Object.prototype.hasOwnProperty.call(this, 'points')) { var v = this.points; delete this.points; this.points = v; }
    this.render();
  }
  attributeChangedCallback() { if (this.isConnected) this.render(); }
  get points() { return this._points || []; }
  set points(v) {
    this._points = Array.isArray(v) ? v.filter(function (p) { return p && typeof p === 'object'; }) : [];
    if (this.isConnected) this.render();
  }
  // The chart's height in px: the attribute (written to --sheen-chart-height for the stylesheet), else the page's
  // --sheen-chart-height, else the size token; 180, the token's value, when no stylesheet is loaded.
  height() {
    var n = parseFloat(this.getAttribute('height'));
    if (n > 0) { this.style.setProperty('--sheen-chart-height', n + 'px'); return n; }
    this.style.removeProperty('--sheen-chart-height');
    n = parseFloat(cssVar(this, '--sheen-chart-height', '')) || parseFloat(cssVar(this, '--sheen-size-chart', ''));
    return n > 0 ? n : 180;
  }
  // A point's value as a number, or null for a gap.
  amount(p) {
    var v = p.value;
    return typeof v === 'number' && isFinite(v) ? v : null;
  }
  words(v, text) {
    if (text != null && text !== '') return String(text);
    if (v == null) return '';
    var nf;
    try { nf = new Intl.NumberFormat(nearestLang(this)); } catch (e) { nf = new Intl.NumberFormat(); }
    return nf.format(v) + (this.getAttribute('unit') || '');
  }
  render() {
    var self = this, pts = this.points, n = pts.length, H = this.height(), bar = this.getAttribute('kind') !== 'line';
    var values = pts.map(function (p) { return self.amount(p); });
    var limit = parseFloat(this.getAttribute('limit'));
    if (!(limit >= 0)) limit = null;
    // A highlight is a bar's: a line has none.
    var hi = parseInt(this.getAttribute('highlight'), 10);
    if (!(bar && hi >= 0 && hi < n)) hi = null;
    var top0 = Math.max.apply(null, values.concat([limit || 0]).map(function (v) { return v || 0; }));
    var max = top0 > 0 ? top0 * CHART_HEADROOM : 1, base = H - CHART_BELOW, room = H - CHART_BELOW - CHART_ABOVE;
    // a value below 0 sits on the axis; its words keep the real number
    var y = function (v) { return base - (Math.max(0, v) / max) * room; };
    var x = function (i) { return (i + 0.5) / n * 100; };
    var px = function (v) { return v.toFixed(1) + 'px'; };
    var at = function (cls, i, top, text) {
      var s = h('span', { class: 'sheen-chart-at ' + cls, text: text });
      s.style.setProperty('--sheen-chart-x', x(i).toFixed(2) + '%');
      s.style.top = px(top);
      return s;
    };

    this.classList.add('sheen-chart');
    var svg = svgEl('svg', { viewBox: '0 0 ' + CHART_W + ' ' + H, preserveAspectRatio: 'none', focusable: 'false' });
    svg.appendChild(svgEl('line', { class: 'sheen-chart-axis', x1: 0, x2: CHART_W, y1: base, y2: base }));
    if (limit != null) svg.appendChild(svgEl('line', { class: 'sheen-chart-limit', x1: 0, x2: CHART_W, y1: y(limit), y2: y(limit) }));
    var plot = h('div', { class: 'sheen-chart-plot', 'aria-hidden': 'true' }, svg), alone = {};
    if (bar) {
      values.forEach(function (v, i) {
        if (v == null) return;
        var b = h('span', { class: 'sheen-chart-bar' + (hi != null && hi !== i ? ' sheen-chart-dim' : '') });
        b.style.setProperty('--sheen-chart-x', ((i + 0.2) / n * 100).toFixed(2) + '%');
        b.style.setProperty('--sheen-chart-w', (0.6 / n * 100).toFixed(2) + '%');
        b.style.top = px(y(v));
        b.style.height = px(base - y(v));
        plot.appendChild(b);
      });
    } else {
      // Each run of points without a gap is one line over its own shaded area.
      // A run of one has no line to draw: a mark stands at its point, and its words make room for it (0.17.1).
      var runs = [], run = [];
      values.forEach(function (v, i) {
        if (v == null) { if (run.length) runs.push(run); run = []; return; }
        run.push([(i + 0.5) * CHART_W / n, y(v), i]);
      });
      if (run.length) runs.push(run);
      runs.forEach(function (r) {
        var line = r.map(function (p) { return p[0] + ' ' + p[1]; }).join(' L ');
        svg.appendChild(svgEl('path', { class: 'sheen-chart-area', d: 'M ' + r[0][0] + ' ' + base + ' L ' + line + ' L ' + r[r.length - 1][0] + ' ' + base + ' Z' }));
        svg.appendChild(svgEl('path', { class: 'sheen-chart-line', d: 'M ' + line }));
        if (r.length === 1) { alone[r[0][2]] = true; plot.appendChild(at('sheen-chart-point', r[0][2], r[0][1], null)); }
      });
    }
    var shown = pts.map(function (p, i) { return self.words(values[i], p.text); });
    values.forEach(function (v, i) { if (v != null && shown[i]) plot.appendChild(at('sheen-chart-value' + (alone[i] ? ' sheen-chart-over-point' : ''), i, y(v) - 17, shown[i])); });
    pts.forEach(function (p, i) { if (p.label != null && p.label !== '') plot.appendChild(at('sheen-chart-label', i, H - 15, String(p.label))); });
    var limitWords = limit == null ? '' : this.getAttribute('limit-label') || this.words(limit);
    if (limitWords) {
      var lim = h('span', { class: 'sheen-chart-limit-label', text: limitWords });
      lim.style.top = px(y(limit) - 16);
      plot.appendChild(lim);
    }

    // What screen readers read: a table of the labels and values, the highlighted row current, then the limit.
    var label = this.getAttribute('label');
    var table = h('table', { class: 'sheen-visually-hidden' }, label ? h('caption', { text: label }) : null,
      h('tbody', null, ...pts.map(function (p, i) {
        return h('tr', { 'aria-current': hi === i ? 'true' : null }, h('th', { scope: 'row', text: p.label == null ? '' : String(p.label) }), h('td', { text: shown[i] }));
      })));
    if (limitWords) this.replaceChildren(plot, table, h('p', { class: 'sheen-visually-hidden', text: limitWords }));
    else this.replaceChildren(plot, table);
  }
}
define('sheen-chart', SheenChart);

// ---- 80-qr-code.js
// <sheen-qr-code text="https://example.com/setup" label="QR code of the setup link"></sheen-qr-code> (0.17.0)
//   A QR code of a text, drawn here in the browser: the text goes to no server and no image service. ISO/IEC 18004, byte mode
//   (UTF-8), correction level M (15 % of the code may be unreadable), the smallest version that holds the text, with the
//   quiet zone of four light modules readers need around it. The modules are dark on a light ground in both themes, in
//   forced colours and in print (30-qr-code.css).
//   text      what the code holds, an attribute or the property. A text set as the property (el.text = …) stays out of the
//             markup, for a key or another secret.
//   label     the words a screen reader says for the picture; it can't read the text, so a page that asks for a scan also
//             offers the text or a link. Without a label the picture is decorative.
//   A code grows with its text: from 57 modules a side on, the picture grows too, so a module never falls under
//   --sheen-size-qr-module while the place is wide enough. A text over 2331 bytes fits no code: the element stays empty and
//   fires sheen-qr-error {bytes, most}.
//   sheenElements.qrModules(text) → the dark modules, true for dark, row by row, without the quiet zone.
var qrModules = (function () {
  // Correction bytes per block and blocks per code at level M, by version 1 to 40 (the standard's table 9)
  var CORRECTION = [10, 16, 26, 18, 24, 16, 18, 22, 22, 26, 30, 22, 22, 24, 24, 28, 28, 26, 26, 26, 26, 28, 28, 28, 28, 28, 28, 28, 28, 28,
    28, 28, 28, 28, 28, 28, 28, 28, 28, 28];
  var BLOCKS = [1, 1, 1, 2, 2, 4, 4, 4, 5, 5, 5, 8, 9, 9, 10, 10, 11, 13, 14, 16, 17, 17, 18, 20, 21, 23, 25, 26, 28, 29, 31, 33, 35, 37,
    38, 40, 43, 45, 47, 49];
  // level M's two bits in the format information
  var LEVEL_M = 0;
  // the modules a mask turns round, by the standard's eight patterns
  var MASKS = [
    function (r, c) { return (r + c) % 2 === 0; },
    function (r) { return r % 2 === 0; },
    function (r, c) { return c % 3 === 0; },
    function (r, c) { return (r + c) % 3 === 0; },
    function (r, c) { return (Math.floor(r / 2) + Math.floor(c / 3)) % 2 === 0; },
    function (r, c) { return ((r * c) % 2) + ((r * c) % 3) === 0; },
    function (r, c) { return (((r * c) % 2) + ((r * c) % 3)) % 2 === 0; },
    function (r, c) { return (((r + c) % 2) + ((r * c) % 3)) % 2 === 0; }
  ];

  // Where the alignment patterns' centres sit, along each side.
  function alignment(version) {
    if (version === 1) return [];
    var count = Math.floor(version / 7) + 2, last = version * 4 + 10;
    var step = version === 32 ? 26 : Math.ceil((version * 4 + 4) / (count * 2 - 2)) * 2;
    var centres = [6];
    for (var i = 0; i < count - 1; i++) centres.push(last - step * (count - 2 - i));
    return centres;
  }

  // The modules a version has for data and correction, all but its fixed patterns.
  function roomBits(version) {
    var side = version * 4 + 17, bits = side * side - 3 * 64 - 2 * 15 - 1 - 2 * (side - 16);
    if (version > 1) {
      // each alignment pattern but the three under the finders; those on the timing lines share five modules with them
      var n = alignment(version).length;
      bits -= (n * n - 3) * 25 - 2 * (n - 2) * 5;
    }
    if (version >= 7) bits -= 2 * 18;
    return bits;
  }
  function dataRoom(version) { return Math.floor(roomBits(version) / 8) - CORRECTION[version - 1] * BLOCKS[version - 1]; }

  // Byte mode counts its bytes in 8 bits up to version 9 and in 16 above.
  function countBits(version) { return version < 10 ? 8 : 16; }
  function versionFor(length) {
    for (var version = 1; version <= CORRECTION.length; version++) {
      if (4 + countBits(version) + length * 8 <= dataRoom(version) * 8) return version;
    }
    throw new RangeError('The text is too long for a QR code');
  }

  // The mode, the count and the text, closed and padded as the standard says.
  function dataBytes(text, version) {
    var bits = [], bytes = [], room = dataRoom(version);
    function add(value, length) { for (var i = length - 1; i >= 0; i--) bits.push((value >>> i) & 1); }
    add(4, 4);
    add(text.length, countBits(version));
    text.forEach(function (byte) { add(byte, 8); });
    add(0, Math.min(4, room * 8 - bits.length));
    add(0, (8 - (bits.length % 8)) % 8);
    for (var i = 0; i < bits.length; i += 8) bytes.push(parseInt(bits.slice(i, i + 8).join(''), 2));
    for (var pad = 0xec; bytes.length < room; pad ^= 0xec ^ 0x11) bytes.push(pad);
    return bytes;
  }

  // A product in the Reed-Solomon field of 256 numbers, modulo x^8 + x^4 + x^3 + x^2 + 1.
  function times(a, b) {
    var product = 0;
    for (var bit = 7; bit >= 0; bit--) {
      product = (product << 1) ^ ((product >>> 7) * 0x11d);
      product ^= ((b >>> bit) & 1) * a;
    }
    return product;
  }

  // The generator polynomial (x - 1)(x - 2)(x - 4)… of this degree, its leading 1 left out.
  function generator(degree) {
    var terms = [];
    for (var t = 0; t < degree; t++) terms.push(t === degree - 1 ? 1 : 0);
    for (var i = 0, root = 1; i < degree; i++, root = times(root, 2)) {
      for (var j = 0; j < degree; j++) terms[j] = times(terms[j], root) ^ (j + 1 < degree ? terms[j + 1] : 0);
    }
    return terms;
  }
  function remainder(data, divisor) {
    var rest = divisor.map(function () { return 0; });
    data.forEach(function (byte) {
      var factor = byte ^ rest.shift();
      rest.push(0);
      divisor.forEach(function (term, i) { rest[i] ^= times(term, factor); });
    });
    return rest;
  }

  // The blocks with their correction: the first byte of each, then the second, and so on.
  function interleaved(data, version) {
    var count = BLOCKS[version - 1], parity = CORRECTION[version - 1], divisor = generator(parity);
    var short = Math.floor(data.length / count), long = data.length % count, blocks = [], mixed = [], i;
    for (var b = 0, at = 0; b < count; b++) {
      var size = short + (b < count - long ? 0 : 1);
      blocks.push(data.slice(at, at + size));
      at += size;
    }
    var checks = blocks.map(function (block) { return remainder(block, divisor); });
    for (i = 0; i <= short; i++) blocks.forEach(function (block) { if (i < block.length) mixed.push(block[i]); });
    for (i = 0; i < parity; i++) checks.forEach(function (check) { mixed.push(check[i]); });
    return mixed;
  }

  // A value with the check bits of a BCH code behind it.
  function checked(value, checks, polynomial) {
    var rest = value;
    for (var i = 0; i < checks; i++) rest = (rest << 1) ^ ((rest >>> (checks - 1)) * polynomial);
    return (value << checks) | rest;
  }

  function square(side) {
    var rows = [];
    for (var r = 0; r < side; r++) { rows.push([]); for (var c = 0; c < side; c++) rows[r].push(false); }
    return rows;
  }

  // The square of modules: its fixed patterns, then the data around them.
  class Drawing {
    constructor(version) {
      this.side = version * 4 + 17;
      this.dark = square(this.side);
      // the modules of the fixed patterns and of the format: no data goes there and no mask turns them
      this.fixed = square(this.side);
      for (var i = 0; i < this.side; i++) {
        this.set(6, i, 1 - (i % 2));
        this.set(i, 6, 1 - (i % 2));
      }
      var self = this, end = this.side - 4, centres = alignment(version), last = centres.length - 1;
      [[3, 3], [3, end], [end, 3]].forEach(function (at) {
        self.rings(at[0], at[1], 4, function (ring) { return ring !== 2 && ring !== 4; });
      });
      centres.forEach(function (row, r) {
        centres.forEach(function (col, c) {
          var underFinder = (r === 0 && (c === 0 || c === last)) || (r === last && c === 0);
          if (!underFinder) self.rings(row, col, 2, function (ring) { return ring !== 1; });
        });
      });
      this.format(this.dark, 0);
      if (version >= 7) {
        var bits = checked(version, 12, 0x1f25);
        for (var b = 0; b < 18; b++) {
          var near = this.side - 11 + (b % 3);
          this.set(Math.floor(b / 3), near, (bits >>> b) & 1);
          this.set(near, Math.floor(b / 3), (bits >>> b) & 1);
        }
      }
    }

    // One module of the fixed marks: 1 is dark, 0 light.
    set(row, col, bit) {
      this.dark[row][col] = bit === 1;
      this.fixed[row][col] = true;
    }

    // Rings around a centre, cut off at the edges.
    rings(row, col, reach, dark) {
      for (var r = row - reach; r <= row + reach; r++) {
        for (var c = col - reach; c <= col + reach; c++) {
          if (r < 0 || c < 0 || r >= this.side || c >= this.side) continue;
          this.set(r, c, dark(Math.max(Math.abs(r - row), Math.abs(c - col))) ? 1 : 0);
        }
      }
    }

    // The level and the mask, twice, around the finders; and the one module that is always dark.
    format(target, mask) {
      var bits = checked((LEVEL_M << 3) | mask, 10, 0x537) ^ 0x5412, fixed = this.fixed, side = this.side;
      function put(row, col, bit) {
        target[row][col] = bit === 1;
        fixed[row][col] = true;
      }
      for (var i = 0; i < 15; i++) {
        put(i < 6 ? i : i < 8 ? i + 1 : side - 15 + i, 8, (bits >>> i) & 1);
        put(8, i < 8 ? side - 1 - i : i === 8 ? 7 : 14 - i, (bits >>> i) & 1);
      }
      put(side - 8, 8, 1);
    }

    // The bits up and down in columns two wide, from the bottom right corner, past the fixed patterns.
    fill(bytes) {
      var bit = 0;
      for (var right = this.side - 1; right > 0; right -= 2) {
        if (right === 6) right = 5; // the upright timing line has no column pair of its own
        var upward = ((right + 1) & 2) === 0;
        for (var step = 0; step < this.side; step++) {
          var row = upward ? this.side - 1 - step : step;
          for (var col = right; col >= right - 1; col--) {
            if (this.fixed[row][col] || bit >= bytes.length * 8) continue;
            this.dark[row][col] = ((bytes[bit >>> 3] >>> (7 - (bit & 7))) & 1) === 1;
            bit++;
          }
        }
      }
    }

    // A copy with this mask on the data and named in the format.
    masked(mask) {
      var fixed = this.fixed;
      var turned = this.dark.map(function (row, r) {
        return row.map(function (dark, c) { return fixed[r][c] ? dark : dark !== MASKS[mask](r, c); });
      });
      this.format(turned, mask);
      return turned;
    }
  }

  // How hard the code is to read, by the standard's four rules: the mask with the lowest sum is the one to use.
  function penalty(modules) {
    var side = modules.length, sum = 0, count = 0;
    var columns = modules.map(function (_, c) { return modules.map(function (row) { return row[c]; }); });
    modules.concat(columns).forEach(function (line) {
      var length = 0;
      line.forEach(function (dark, i) {
        length = dark === line[i - 1] ? length + 1 : 1;
        if (length === 5) sum += 3;
        else if (length > 5) sum += 1;
      });
      var text = line.map(function (dark) { return dark ? '1' : '0'; }).join('');
      ['10111010000', '00001011101'].forEach(function (finder) {
        for (var at = text.indexOf(finder); at >= 0; at = text.indexOf(finder, at + 1)) sum += 40;
      });
    });
    modules.forEach(function (row, r) {
      row.forEach(function (dark, c) {
        if (dark) count++;
        if (r > 0 && c > 0 && dark === row[c - 1] && dark === modules[r - 1][c] && dark === modules[r - 1][c - 1]) sum += 3;
      });
    });
    return sum + Math.floor(Math.abs((count * 100) / (side * side) - 50) / 5) * 10;
  }

  return function (text) {
    var bytes = Array.from(new TextEncoder().encode(text)), version = versionFor(bytes.length), code = new Drawing(version);
    code.fill(interleaved(dataBytes(bytes, version), version));
    var best = null, least = Infinity;
    MASKS.forEach(function (_, mask) {
      var next = code.masked(mask), hard = penalty(next);
      if (hard < least) { best = next; least = hard; }
    });
    return best;
  };
})();

// The most bytes a code of level M holds, and the light modules around it.
var QR_MOST_BYTES = 2331, QR_QUIET = 4;

// The dark modules as one SVG path, a unit a module and one box per run in a row, inside the quiet zone.
function qrPath(modules) {
  var d = '';
  modules.forEach(function (row, r) {
    for (var c = 0; c < row.length; c++) {
      var from = c;
      while (row[c]) c++;
      if (c > from) d += 'M' + (from + QR_QUIET) + ' ' + (r + QR_QUIET) + 'h' + (c - from) + 'v1h-' + (c - from) + 'z';
    }
  });
  return d;
}

class SheenQrCode extends HTMLElement {
  static get observedAttributes() { return ['text', 'label']; }

  connectedCallback() {
    // A text a framework set before this element was defined sits on the instance: set it again.
    if (Object.prototype.hasOwnProperty.call(this, 'text')) {
      var v = this.text;
      delete this.text;
      this.text = v;
      return;
    }
    this.draw();
  }

  attributeChangedCallback(name) {
    if (name === 'label') { this.name(); return; }
    this._text = null;
    this.draw();
  }

  get text() { return this._text != null ? this._text : this.getAttribute('text') || ''; }
  set text(v) {
    this._text = v == null ? '' : String(v);
    this.draw();
  }

  draw() {
    if (!this.isConnected) return;
    var text = this.text;
    if (this.svg && this.drawn === text) return;
    this.drawn = text;
    this.svg = null;
    this.replaceChildren();
    if (!text) return;
    var bytes = new TextEncoder().encode(text).length;
    if (bytes > QR_MOST_BYTES) { emit(this, 'sheen-qr-error', { bytes: bytes, most: QR_MOST_BYTES }); return; }
    var modules = qrModules(text), side = modules.length + 2 * QR_QUIET;
    this.svg = svgEl('svg', { viewBox: '0 0 ' + side + ' ' + side, 'shape-rendering': 'crispEdges', focusable: 'false' });
    this.svg.appendChild(svgEl('rect', { class: 'sheen-qr-ground', width: side, height: side }));
    this.svg.appendChild(svgEl('path', { class: 'sheen-qr-modules', d: qrPath(modules) }));
    this.style.setProperty('--sheen-qr-side', side);
    this.name();
    this.appendChild(this.svg);
  }

  name() {
    if (!this.svg) return;
    var label = this.getAttribute('label');
    if (label) { this.svg.setAttribute('role', 'img'); this.svg.setAttribute('aria-label', label); this.svg.removeAttribute('aria-hidden'); }
    else { this.svg.setAttribute('aria-hidden', 'true'); this.svg.removeAttribute('role'); this.svg.removeAttribute('aria-label'); }
  }
}
define('sheen-qr-code', SheenQrCode);

// ---- 99-api.js
// window.sheenElements: the version, the glyphs and a toast shortcut.
//   sheenElements.glyph(name, size?, label?) → <svg>, and throws for a name the kit doesn't have
//   sheenElements.glyphNames() → [names]; dist/sheen-elements.d.ts has them as the type GlyphName (0.17.1)
//   sheenElements.toast({title, message, tone, timeout, action}) → id   (uses or adds a <sheen-toaster>)
//   sheenElements.fmtTime(seconds, precise?) → "1:05"
//   sheenElements.isCommandKey(keydownEvent) → true for Ctrl K or ⌘K, by the key's place, as the palette's hotkey reads
//   it (0.16.0): a page that makes its palette on the first press calls preventDefault() on that press itself.
//   sheenElements.searchAsYouType(field, search, {pause}) → stop (0.17.0): search(text) once the typing pauses, on Enter and
//   on the field's clear button (05-typing.js); sheenElements.TYPING_PAUSE_MS is that pause.
//   sheenElements.qrModules(text) → a QR code's modules, row by row, true for dark (0.17.0, 80-qr-code.js).
//   sheenElements.paintRange(input) sets --sheen-range-fill from the value; every <input class="sheen-range"> on the
//   page is painted this way on its own (when added and on each input), so the filled part follows the thumb.
//   A busy table (0.16.0): while a .sheen-table has aria-busy="true", its rows hold shimmer shapes or old values, so each
//   of its tbody is inert (out of the accessibility tree, out of Tab and presses) until the table is no longer busy. A
//   tbody the page made inert itself stays as the page left it, also when the page sets inert while the table loads: the
//   kit only takes away the inert it set (0.16.1). One polite status line (role status, visually hidden) says the busy
//   table's loading words, its data-loading-label (0.16.1; the table's aria-label stays its name and is never said
//   there), once when a table starts to load, and empties when none is busy. The line joins the page empty and gets its
//   words a frame later, so a screen reader knows the live region before it changes, on the first load too (0.16.1).
function paintRange(r) {
  var min = parseFloat(r.min), max = parseFloat(r.max), v = parseFloat(r.value);
  if (isNaN(min)) min = 0;
  if (isNaN(max)) max = 100;
  r.style.setProperty('--sheen-range-fill', (max > min ? Math.round(clamp((v - min) / (max - min), 0, 1) * 10000) / 100 : 0) + '%');
}
function paintRangesIn(root) {
  if (root.nodeType !== 1) return;
  if (root.matches('input.sheen-range')) paintRange(root);
  Array.prototype.forEach.call(root.querySelectorAll('input.sheen-range'), paintRange);
}
document.addEventListener('input', function (e) { if (e.target.matches && e.target.matches('input.sheen-range')) paintRange(e.target); }, true);
if (window.MutationObserver) {
  new MutationObserver(function (list) {
    list.forEach(function (m) { Array.prototype.forEach.call(m.addedNodes, paintRangesIn); });
  }).observe(document.documentElement, { childList: true, subtree: true });
}
if (document.body) paintRangesIn(document.body);

// busyBodies: the tbody the kit made inert, and only those; busyStatus: the status line, busyStatusReady once the page
// has drawn it with the line in it (busyStatusJoin counts its arrivals, so only the last one's frame makes it ready)
var busyBodies = [], busyStatus = null, busyStatusReady = false, busyStatusJoin = 0, busyObserver = null;
function afterFrame(fn) {
  if (window.requestAnimationFrame) window.requestAnimationFrame(function () { setTimeout(fn, 0); });
  else setTimeout(fn, 0);
}
function syncBusyRows() {
  var busy = Array.prototype.slice.call(document.querySelectorAll('.sheen-table[aria-busy="true"]'));
  var bodies = [];
  busy.forEach(function (t) {
    Array.prototype.forEach.call(t.tBodies, function (b) {
      bodies.push(b);
      if (!b.hasAttribute('inert')) { b.setAttribute('inert', ''); if (busyBodies.indexOf(b) < 0) busyBodies.push(b); }
    });
  });
  busyBodies = busyBodies.filter(function (b) {
    if (b.isConnected && bodies.indexOf(b) >= 0) return true;
    b.removeAttribute('inert');
    return false;
  });
  var words = '';
  for (var i = 0; i < busy.length && !words; i++) words = busy[i].getAttribute('data-loading-label') || '';
  if (!busyStatus) {
    if (!words) return;
    busyStatus = h('div', { role: 'status', class: 'sheen-visually-hidden', 'data-sheen-busy-status': '' });
  }
  if (!busyStatus.isConnected) {
    if (!words) return;
    // A live region speaks when what it holds changes, and a screen reader may miss words that come with the region
    // itself: the line joins the page empty, and the words follow once the page has drawn it.
    busyStatus.textContent = '';
    busyStatusReady = false;
    document.body.appendChild(busyStatus);
    var join = ++busyStatusJoin;
    afterFrame(function () {
      if (join !== busyStatusJoin) return;
      busyStatusReady = true;
      syncBusyTables();
    });
    return;
  }
  if (busyStatusReady && busyStatus.textContent !== words) busyStatus.textContent = words;
}
// The kit's own changes (inert, the status line) come back to the watcher as records: it drops them, so a record of inert
// that reaches it is the page's.
function syncBusyTables() {
  syncBusyRows();
  if (busyObserver) busyObserver.takeRecords();
}
if (window.MutationObserver) {
  busyObserver = new MutationObserver(function (list) {
    list.forEach(function (m) {
      // the page set inert on rows the kit holds: they are the page's now, and stay inert when the load ends
      if (m.attributeName !== 'inert' || !m.target.hasAttribute('inert')) return;
      var at = busyBodies.indexOf(m.target);
      if (at >= 0) busyBodies.splice(at, 1);
    });
    syncBusyTables();
  });
  busyObserver.observe(document.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ['aria-busy', 'data-loading-label', 'inert'] });
}
if (document.body) syncBusyTables();

window.sheenElements = {
  version: VERSION,
  glyph: glyph,
  glyphNames: function () { return Object.keys(GLYPHS).sort(); },
  fmtTime: fmtTime,
  paintRange: paintRange,
  isCommandKey: isCommandKey,
  TYPING_PAUSE_MS: TYPING_PAUSE_MS,
  searchAsYouType: searchAsYouType,
  qrModules: qrModules,
  toast: function (opts) {
    var t = document.querySelector('sheen-toaster');
    if (!t) { t = document.createElement('sheen-toaster'); document.body.appendChild(t); }
    return t.show(opts);
  }
};

})();
