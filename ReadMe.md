# Welcome to my tutorial!

In this tutorial, I will show you how to create an interactive information panel in 
Leaflet. When you click on a marker, location details will appear. You will also learn
how to create a close button that brings back the original introduction text.

### What do you have to prepare?
Before you start this tutorial for your own project, you will have to create a HTML, Javascript and CSS File. 
Make sure that Leaflet is included in HTML file and that you have already set up a map 
with a marker and an infomration panel. 

### First step: HTML
Take a look into the index.html file. 
There are two ID's that are needed for this function. Can you find them? 
*Hint: The first one has "intro" in it's name and the second "selected".*
Found it? Cool!

You see, that the names of the ID's have a meaning. 
Tthe first ID is for the intro text that you see when opening the website,
and the second one provides a container for the information that follows after the click.
*It is good if you choose names that have a meaning in order to prevent confusion afterwards*

### Second step: Javascript
Let's move on to the Javascript file "map.js". This file is essential for our function.

Look closely, can you find the line where something reacts to a click? 
*Hint: It starts with marker.on.* 
Found it? 

Everything in this codeblock is essential for our function. You can see that 
"getElementByID" is used. Look into the html file... 
*do you notice which ID's javascript refers to?*

With intro.style.display = 'none' it is made sure that the intro is gone after you 
click on the location and in the end you see  intro.style.display = 'block'; 
which means that the intro is displayed again after clicking on the close button. 

*Think of "Stadtpark", which short description would you add onto the side panel?* 
**Write that information into line 31.**
*What has changed?*

After that you see, that a new button is created.
This is exactly the one we need for our closing experience.
Try changing the "o" to an "x" and look at the website. *What changes?*

In one of the last lines is something that listens to a second click. *Can you find it?* 
This and the two lines that follow make sure that the original itro is shown after a click on the close button. 

### Third step: CSS
Lets take a look at the style.css file. 
*Can you find the close-button class?*
Try to change the button from the right to the left side of the panel. *What happens?*

Congrats! You have now understood how to create an interactive information panel and 
a pretty cool close button!