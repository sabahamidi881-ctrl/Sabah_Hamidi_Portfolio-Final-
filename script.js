
 // Blog page 
 const blogList = document.getElementById("blog-list");

 if (blogList) {
   const blogPosts = [
     {
       title: "What is HTML?",
       text: "HTML is a markup language that creates the structure of a web page. We use it to add headings, paragraphs, images, and links."
     },
     {
       title: "What does CSS do?",
       text: "CSS is used to style a web page. It helps us change colors, text sizes, spacing, and the layout of page elements."
     },
     {
       title: "Why learn JavaScript?",
       text: "JavaScript makes web pages interactive. For example, it can respond when a user clicks a button or submits a form."
     }
   ];
 
   for (let i = 0; i < blogPosts.length; i++) {
     const post = blogPosts[i];
 
     blogList.innerHTML += `
       <article class="blog-card">
         <span class="number">POST ${i + 1}</span>
         <h2>${post.title}</h2>
         <p>${post.text}</p>
       </article>
     `;
   }
 }
 
 
 // Contact form 
 const contactForm = document.getElementById("contact-form");
 const result = document.getElementById("form-result");
 
 if (contactForm && result) {
   contactForm.addEventListener("submit", function(event) {
     event.preventDefault();
 
     const fullName = document.getElementById("fullName").value.trim();
     const email = document.getElementById("email").value.trim();
     const subject = document.getElementById("subject").value.trim();
     const message = document.getElementById("message").value.trim();
 
     const contactInfo = {
       name: fullName,
       email: email,
       subject: subject,
       message: message
     };
 
     if (
       contactInfo.name === "" ||
       contactInfo.email === "" ||
       contactInfo.subject === "" ||
       contactInfo.message === ""
     ) {
       result.textContent = "Please fill in all fields.";
     } else {
       result.textContent = "Thank you! Your message has been submitted successfully.";
       contactForm.reset();
     }
   });
 }
 