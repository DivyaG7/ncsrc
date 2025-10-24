
const colleges = [
    {
        name: "A.V.C COLLEGE OF ENGINEERING,",
        location: "Mayiladuthurai, Tamil Nadu",
        logo: "/assets/img/resource/A.V.C College of Engineering.png",
        link: "https://www.avccengg.net/",
    },
    {
        name: "AARUPADAI VEEDU INSTITUTE OF TECHNOLOGY",
        location: "Chengalpattu, Tamil Nadu",
        logo: "/assets/img/resource/Aarupadai Veedu Institute of Technology.png",
        link: "https://avit.ac.in/"
    },
    // Add more...
];

const container = document.getElementById("collegeContainer");
let leftCol = '', rightCol = '';

colleges.forEach((college, index) => {
    const card = `
      <a href="${college.link}" target="_blank" class="college-card ${college.highlight ? "highlight" : ""}">
        <img src="${college.logo}" alt="College Logo" class="college-logo">
        <div class="college-details">
          <h6>${college.name}</h6>
          <p>${college.location}</p>
        </div>
      </a>
    `;

    if (index % 2 === 0) leftCol += card;
    else rightCol += card;
});

container.innerHTML = `
    <div class="col-md-6">${leftCol}</div>
    <div class="col-md-6">${rightCol}</div>
  `;