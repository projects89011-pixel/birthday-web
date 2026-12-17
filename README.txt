BIRTHDAY SURPRISE WEBSITE
=================================

Files:
- index.html  : all website sections and content
- style.css   : colours, layout, responsive design and animations
- script.js   : scroll reveals, music button, progress bar and confetti
- music/      : put your birthday.mp3 file here
- images/     : put your gang photos here

HOW TO OPEN
1. Extract this ZIP file.
2. Add a royalty-free or personally owned MP3 named birthday.mp3 to the music folder.
3. Open index.html in Chrome, Edge or Firefox.
4. Click "Play music" to start the music. Browsers do not allow autoplay before a user interaction.

PERSONALISE THE WEBSITE
- Edit the four memory messages in index.html to add your real inside jokes and stories.
- Replace the gallery placeholders with your photos.
- The birthday person is Ajay; the four friends sending wishes are Rohit, Siva, Pranesh and Vishal.
- To add a photo, copy it into images/memories/ and replace a photo-placeholder div with:
  <img src="images/memories/your-photo.jpg" alt="Our gang memory">
  You can add this CSS rule in style.css:
  .photo-placeholder img { width:100%; height:100%; object-fit:cover; border-radius:20px; }

TECHNOLOGIES
Only HTML, CSS and basic JavaScript are used for the website functionality.
The optional Google Fonts import is just typography; the site still works if it is unavailable.
