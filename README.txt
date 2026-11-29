Chhoeut Darwin Portfolio
========================

How to open
-----------
VS Code: right-click index.html -> "Open with Live Server" (install the
"Live Server" extension by Ritwick Dey first), or just double-click index.html.

Project structure
-----------------
index.html      -> page structure (HTML)
css/style.css   -> all styling (colors, layout, animations)
js/script.js    -> all behavior (languages, projects, pets, form)
assets/         -> images and CV
vercel.json     -> Vercel deploy settings (static site)

Assets already included
-----------------------
assets/images/profile/pfp.jpg
assets/images/posters/haaland-poster.jpg
assets/images/posters/Cam_Independence.png
assets/images/posters/water-festival-poster.png
assets/images/posters/ice-latte-poster.jpg
assets/images/projects/football-dashboard.png   (CoachPro)
assets/images/projects/hush.png
assets/images/projects/tracker.png
assets/images/projects/roomie.png
assets/cv/DarwinChhoeut_CV.pdf

Where to edit things
--------------------
- Colors / fonts:         css/style.css, search for ":root{"
- All text (EN + Khmer):  js/script.js, search for "const T = {"
- Projects list:          js/script.js, search for "const P = ["
- Poster pop-up details:  js/script.js, search for "const DET = {"
- Tools marquee:          js/script.js, search for "const tools = ["
- Experience / skills:    index.html, search for id="experience"
- Email / phone:          index.html, search for "darwinchhoeut@gmail.com"
- Contact form inbox:     index.html, the Formspree URL in <form id="contactForm">

To add a new poster: copy the image into assets/images/posters/, then add one
line to P and one block to DET in js/script.js (copy an existing one).
