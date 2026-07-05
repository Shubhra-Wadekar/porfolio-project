// Select the theme toggle checkbox

const projects=[
     {title:"Escape room simulator",
     imgUrl:"images/escape-room.jpg",
     description:"Escape room simulator is a console-based game.This project implements core OOP concepts in Java.An attempt to replicate & understand the working real-life game engines is made.Escape room simulation games are widely used in day-to-day life for various reasons like team bonding,improving problem solving ,etc.",
     liveUrl:"#",
     codeUrl:"#"},
     {title:"Movie recommendation System",
     imgUrl:"images/movie-recommendation.jpg",
     description:"Movie Recommendation System is a console-based application. This project implements core OOP concepts in Java. An attempt to replicate and understand the working of real-world recommendation systems is made. Movie recommendation systems are widely used on streaming platforms to analyze user preferences, suggest personalized content, and enhance the overall viewing experience.",
     liveUrl:"#",
     codeUrl:"#"},
     {title:"Blood donation system",
     imgUrl:"images/blood-donation.jpg",
     description:"Blood Donation System is a console-based application. This project implements core OOP concepts in Java. An attempt to replicate and understand the working of real-life blood donation management systems is made. Blood donation systems are widely used to efficiently connect donors with recipients, manage blood inventories, and prioritize urgent requests, ultimately helping save lives.",
     liveUrl:"#",
     codeUrl:"#"}

];






const themeToggle = document.querySelector('#theme-toggle');
const htmlElement=document.documentElement;

themeToggle.addEventListener('click',()=>{
    
    const theme=themeToggle.checked?'dark':'light';
      htmlElement.setAttribute('dark-theme',theme);
    
     localStorage.setItem('newtheme',theme);
    
});
(()=>{
const savedTheme=localStorage.getItem('newtheme');
if(savedTheme){
     htmlElement.setAttribute('dark-theme',savedTheme);
     if(savedTheme==='dark'){
        themeToggle.checked=true;
     }
}})();


const projectsContainer = document.querySelector('.projects-container');
let allProjectsHtml='';
const renderProjects=() =>{
     projects.forEach((project)=>{
          const projectCardHTML = `
      <div class="project-card">
        <div class="project-image-container">
            <img 
              src="${project.imgUrl}" 
              alt="Screenshot of the ${project.title} project" 
              class="project-image"
            >
        </div>
        <div class="project-info">
          <h3>${project.title}</h3>
          <p>${project.description}</p>
          <div class="project-links">
            <a 
              href="${project.liveUrl}" 
              class="btn" 
              target="_blank" 
              rel="noopener noreferrer"
            >
              Live Demo
            </a>
            <a 
              href="${project.codeUrl}" 
              class="btn btn-secondary" 
              target="_blank" 
              rel="noopener noreferrer"
            >
              View Code
            </a>
          </div>
        </div>
      </div>
    `;
    allProjectsHtml+=projectCardHTML;

          
     });

     projectsContainer.innerHTML+=allProjectsHtml;
};
const contactForm = document.querySelector('#contact-form');
  const formStatus = document.querySelector('#form-status');

document.addEventListener('DOMContentLoaded',()=>{
  
  renderProjects();


  /**
 * =======================================
 * INITIALIZATION
 * =======================================
 * This code runs after the entire page structure (DOM) is loaded.
 */


  // --- NEW CODE STARTS HERE: ASYNCHRONOUS FORM SUBMISSION ---

  // Check if the contact form exists on the page before adding the listener.
  if (contactForm) {
    contactForm.addEventListener('submit', (event) => {
      // 1. Prevent the default form submission behavior (the page redirect).
      event.preventDefault();

      // 2. Collect the form data using the FormData API.
      // This is a modern way to get all form fields.
      const formData = new FormData(contactForm);
      const submitButton = contactForm.querySelector('button[type="submit"]');

      // Provide immediate user feedback: show a "sending" state.
      formStatus.innerHTML = 'Sending...';
     
      formStatus.style.display = 'block';
      submitButton.disabled = true;

      // 3. Use the fetch API to send the data.
      fetch(contactForm.action, {
        method: 'POST',
        body: formData,
        // We tell Formspree we want to receive a JSON response.
        headers: {
            'Accept': 'application/json'
        }
      }).then(response => {
        // 4. Handle the response from the server.
       
        if (response.ok) {
          // Success! Show the success message.
          formStatus.innerHTML = "Thank you! Your message has been sent.";
          formStatus.className = 'success';
          // Clear the form fields after a successful submission.
          contactForm.reset();
        } else {
          // The server responded with an error. Try to parse the error message.
          response.json().then(data => {
            if (Object.hasOwn(data, 'errors')) {
              // This is a validation error from Formspree.
              formStatus.innerHTML = data["errors"].map(error => error["message"]).join(", ");
            } else {
              // This is a generic server error.
              formStatus.innerHTML = "Oops! Something went wrong. Please try again later.";
            }
            formStatus.className = 'error';
          })
        }
      }).catch(error => {
        // 5. Handle network errors (e.g., user is offline).
        formStatus.innerHTML = "Oops! A network error occurred. Please check your connection and try again.";
        formStatus.className = 'error';
      }).finally(() => {
        // Re-enable the submit button regardless of success or failure.
        submitButton.disabled = false;
      });
    });
  }
});


const menuToggle=document.querySelector('.menu-toggle');
const navBar=document.querySelector('nav');
const navList=navBar.querySelector('ul');

if(menuToggle){
  menuToggle.addEventListener('click',()=>{
    
  /*if(getComputedStyle(navBar).display === "none"){
    console.log("hello");
    navBar.style.display="block";
    
    
  }
  else{
     navBar.style.display="none";
  }*/
 navBar.classList.toggle("menuToggled-navbar");
  });
}