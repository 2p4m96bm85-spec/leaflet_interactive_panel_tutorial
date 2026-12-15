//create the map and set the zoom restriction//
const map = L.map('map', {
    minZoom: 2,
    maxZoom: 16
});  

//set the view of the map to graz, include a scale that only shows kilometers
map.setView([47.0735, 15.4381], 15); 
L.control.scale({
    imperial: false
}).addTo(map); 

//add source 
L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
}).addTo(map);

//create marker and put it at Stadtpark
const marker = L.marker([47.0756, 15.4442]);
marker.addTo(map);

//create click interaction and information panel
marker.on('click', () => {  //recognizes the click on the marker 
    const intro = document.getElementById('intro-user'); //finds the intro text
    intro.style.display = 'none'; //makes sure that the intro text is not visible after the click
    const details = document.getElementById('selected-location'); //finds the place for the location information
    const heading = document.createElement('h2'); //creates the element for heading 
    heading.textContent = 'Stadtpark Graz'; //makes sure that the heading is "Stadtpark Graz"
    details.appendChild(heading); //adds the heading to the information panel, making it visible on the website 
    const description = document.createElement('p'); //creates the element for the additional text
    description.textContent = 'Add your own description of this location here.'; //makes sure that the text is "Add your own description of this location here"
    details.appendChild(description); //adds the text to the information panel, making sure it is visible on the website 
    const closeButton = document.createElement('button'); //creates the button
    closeButton.textContent = 'o'; //makes sure that it is an x
    closeButton.className = 'close-button'; //assigns class for CSS styling
    details.appendChild(closeButton); //adds the button to the website and makes it visible
    closeButton.addEventListener('click', () => { //reacts to the click on the close button
        details.replaceChildren(); //replaces the information about Stadtpark...
        intro.style.display = 'block'; //...with the intro text 
    });
});