let hireButton=document.querySelector(".hire");
let contact=document.querySelector("#contact");
let hire=document.querySelector(".primary-btn");
let downloadButton=document.querySelector(".secondary-btn");
let nameInput=document.querySelector(".name");
let emailInput=document.querySelector(".email");
let messageInput=document.querySelector(".message");
let sendButton=document.querySelector(".send");
let skillsSection=document.querySelector(".skills-container");
let projectsSection=document.querySelector(".projects-container");
let sections=document.querySelector("section");
let navlinks=document.querySelector(".nav-link");
hireButton.addEventListener("click",
    function(){
       contact.scrollIntoView({
        behavior:"smooth"
       });
    }
);
hire.addEventListener("click",
    function(){
        contact.scrollIntoView({
            behavior:"smooth"
        });
    }
);
let resumeLink=document.querySelector('a[download]');
downloadButton.addEventListener("click",
    function(){
        resumeLink.click();
    }
);
sendButton.addEventListener("click",
    function(){
       let name=nameInput.value;
       let email=emailInput.value;
       let message= messageInput.value;
       if(name.trim()===""||email.trim()===""){
        console.log("please enter you name and email");
       }
       else{
        console.log("Message sent Successfully");
        nameInput.value="";
        emailInput.value="";
        messageInput.value="";
       }
    }
);
let skills = [
    {
        icon:"fa-brands fa-html5",
        name:"HTML"
    },
    {
        icon:"fa-brands fa-css3-alt",
        name:"CSS"
    },
    {
        icon:"fa-brands fa-js",
        name:"JavaScript"
    },
    {
        icon:"fa-brands fa-github",
        name:"GitHub"
    },
    {
        icon:"fa-brands fa-java",
        name:"JAVA"
    },
    {
        icon:"fa-brands fa-c",
        name:"C"
    }
];
function skillsDisplay(){
    skillsSection.innerHTML="";
    skills.forEach(function(skill){
        skillsSection.innerHTML+=`
        <div class="skill-card">
            <i class="${skill.icon}"></i>
            <h4>${skill.name}</h4>
        </div>
        `;
    });
}
skillsDisplay();
let projects=[
    {
        image:"images/personalresume",
        title:"Personal Resume",
        description:"A clean and responsive digital resume showcasing my education, skills, projects, and contact information using HTML and CSS.",
        github:"https://github.com/komalakonda/personal-resume",
    },
    {
        image:"images/netflix",
        title:"Netflix Clone",
        description:"A responsive Netflix landing page built with HTML, CSS, and JavaScript featuring a modern UI and interactive components.",
        github:"https://github.com/komalakonda/netflix-page",
    },
    {
        image:"images/tiktaktoe",
        title:"Tic Tac Toe",
        description:"A two-player Tic Tac Toe game developed using JavaScript with game logic, winner detection, and restart functionality.",
        github:"https://github.com/komalakonda/TIK-TAK-TOE",
    },
    {
        image:"images/todolist",
        title:"To Do List",
        description:"A task management application that allows users to add, delete, and manage daily tasks using JavaScript and Local Storage.",
        github:"https://github.com/komalakonda/TO-DO-LIST",
    },
    {
        image:"images/smartexammonitoring",
        title:"Smart Exam Monitoring",
        description:"A web-based exam monitoring project designed to improve online examination management with secure and efficient monitoring features.",
        github:"https://github.com/komalakonda/smart-exam-monitoring-system",
    },
    {
        image:"images/resturantmenucard",
        title:"Restaurant Menu Card",
        description:"A responsive restaurant menu application with interactive ordering features, quantity controls, and total price calculation.",
        github:"https://github.com/komalakonda/Restaurant-Menu-Card",
    },
    {
        image:"images/portfolio",
        title:"Portfolio Website",
        description:"A personal portfolio website showcasing my skills, projects, resume, and contact details with a responsive and modern design.",
    },
    {
        image:"images/aimockmcqs.png",
        title:"AI MOCK MCQS",
        description:"That generates personalized interview MCQs with timed quizzes and instant results.",
        github:"https://github.com/komalakonda/AIMockMCQs",
    }
]
function displayProjects(){
    projectsSection.innerHTML="";
    projects.forEach(function(project){
        projectsSection.innerHTML+=`
       <div class="project-card">

            <img src="${project.image}" alt="${project.title}">

            <div class="project-info">
                <h3>${project.title}</h3>
                <p>${project.description}</p>

                <div class="project-links">
                    <a href="${project.github}" target="_blank">
                        <i class="fa-brands fa-github"></i>
                        GitHub
                    </a>
                </div>

            </div>

        </div>
        `;
    }
);
}
displayProjects();
window.addEventListener("scroll",function(){
    let current="";
    sections.forEach(function(section){
        let top=section.offset-100;
    let height=section.offsetHeight;
   if(window.scrollY>=top && window.scrollY<top+height){
    current=section.getAttribute("id");
   }
   
    });
    navLinks.forEach(function(link){
        link.classList.remove("active");
        if(link.getAttribute("href")==="#"+current){
            link.classList.add("active");
        }
    });
}
);