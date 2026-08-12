const branch = document.getElementById("branch");
const interest = document.getElementById("interest");
const otherInterestBox = document.getElementById("otherInterestBox");
const otherInterest = document.getElementById("otherInterest");
const suggestion = document.getElementById("suggestion");
const useSuggestion = document.getElementById("useSuggestion");


// ===============================
// INTERESTS
// ===============================

const interests = {

    CSE: [
        "Artificial Intelligence",
        "Cyber Security",
        "Web Development",
        "App Development",
        "Game Development",
        "Data Science",
        "Cloud Computing",
        "Machine Learning",
        "Software Development",
        "Other"
    ],

    Mechanical: [
        "Mechanical Design",
        "Automobile",
        "Robotics",
        "Manufacturing",
        "Production",
        "Other"
    ],

    Aerospace: [
        "Aircraft Design",
        "Aerodynamics",
        "Avionics",
        "Space Technology",
        "Other"
    ],

    Civil: [
        "Structural Engineering",
        "Construction",
        "Transportation",
        "Environmental Engineering",
        "Other"
    ],

    Electrical: [
        "Power Systems",
        "Control Systems",
        "Renewable Energy",
        "Electric Vehicles",
        "Other"
    ],

    ECE: [
        "Embedded Systems",
        "VLSI",
        "Communication",
        "Robotics",
        "Other"
    ]
};


// ===============================
// BRANCH CHANGE
// ===============================

branch.onchange = function () {

    interest.innerHTML =
        '<option value="">Select your interest</option>';

    otherInterestBox.style.display = "none";

    otherInterest.value = "";
    suggestion.innerHTML = "";

    let selectedBranch = branch.value;

    if (interests[selectedBranch]) {

        interests[selectedBranch].forEach(function (item) {

            let option = document.createElement("option");

            option.value = item;
            option.textContent = item;

            interest.appendChild(option);

        });
    }
};


// ===============================
// OTHER INTEREST
// ===============================

interest.onchange = function () {

    if (interest.value === "Other") {

        otherInterestBox.style.display = "block";

        otherInterest.focus();

        suggestion.innerHTML = "";

    } else {

        otherInterestBox.style.display = "none";

        otherInterest.value = "";

        suggestion.innerHTML = "";

    }
};


// ===============================
// FUZZY MATCHING
// ===============================

// Small spelling mistakes ko detect karega

function similarity(a, b) {

    a = a.toLowerCase().trim();
    b = b.toLowerCase().trim();

    if (a === b) {
        return 1;
    }

    if (a.length === 0 || b.length === 0) {
        return 0;
    }

    let matrix = [];

    for (let i = 0; i <= b.length; i++) {
        matrix[i] = [i];
    }

    for (let j = 0; j <= a.length; j++) {
        matrix[0][j] = j;
    }

    for (let i = 1; i <= b.length; i++) {

        for (let j = 1; j <= a.length; j++) {

            if (b.charAt(i - 1) === a.charAt(j - 1)) {

                matrix[i][j] =
                    matrix[i - 1][j - 1];

            } else {

                matrix[i][j] =
                    Math.min(
                        matrix[i - 1][j - 1] + 1,
                        matrix[i][j - 1] + 1,
                        matrix[i - 1][j] + 1
                    );
            }
        }
    }

    let distance =
        matrix[b.length][a.length];

    let maxLength =
        Math.max(a.length, b.length);

    return 1 - distance / maxLength;
}


// ===============================
// SUGGESTION DATABASE
// ===============================

const suggestionDatabase = {

    CSE: [
        "Artificial Intelligence",
        "Cyber Security",
        "Web Development",
        "App Development",
        "Game Development",
        "Data Science",
        "Cloud Computing",
        "Machine Learning",
        "Software Development",
        "Blockchain",
        "DevOps",
        "UI UX Design",
        "Internet of Things",
        "Mobile App Development"
    ],

    Mechanical: [
        "Mechanical Design",
        "Automobile",
        "Robotics",
        "Manufacturing",
        "Production",
        "CAD Design",
        "Thermal Engineering",
        "Industrial Engineering"
    ],

    Aerospace: [
        "Aircraft Design",
        "Aerodynamics",
        "Avionics",
        "Space Technology",
        "Flight Mechanics",
        "Propulsion",
        "Aviation"
    ],

    Civil: [
        "Structural Engineering",
        "Construction",
        "Transportation",
        "Environmental Engineering",
        "Geotechnical Engineering",
        "Surveying",
        "Urban Planning"
    ],

    Electrical: [
        "Power Systems",
        "Control Systems",
        "Renewable Energy",
        "Electric Vehicles",
        "Electrical Machines",
        "Power Electronics",
        "Solar Energy"
    ],

    ECE: [
        "Embedded Systems",
        "VLSI",
        "Communication",
        "Robotics",
        "Internet of Things",
        "Microcontrollers",
        "Electronics Design"
    ]
};


// ===============================
// LIVE SPELLING SUGGESTIONS
// ===============================

otherInterest.addEventListener("input", function () {

    let typed = otherInterest.value.trim();

    suggestion.innerHTML = "";

    if (typed.length < 2) {
        return;
    }

    let selectedBranch = branch.value;

    if (!suggestionDatabase[selectedBranch]) {
        return;
    }


    let results = suggestionDatabase[selectedBranch]
        .map(function (item) {

            return {
                name: item,
                score: similarity(typed, item)
            };

        })
        .filter(function (item) {

            return item.score >= 0.55;

        })
        .sort(function (a, b) {

            return b.score - a.score;

        })
        .slice(0, 3);


    if (results.length === 0) {

        suggestion.innerHTML =
            "No matching suggestion found. You can still use your interest.";

        return;
    }


    let title = document.createElement("div");

    title.innerHTML = "💡 <b>Suggestions</b>";

    suggestion.appendChild(title);


    results.forEach(function (result) {

        let option = document.createElement("div");

        option.className = "suggestion-item";

        option.textContent = result.name;


        option.onclick = function () {

            otherInterest.value = result.name;

            suggestion.innerHTML =
                "✓ Selected: " + result.name;

        };


        suggestion.appendChild(option);

    });

});


// ===============================
// GET STARTED
// ===============================

document.getElementById("startBtn").onclick = function () {

    document.getElementById("profileForm").style.display =
        "block";

    document.getElementById("profileForm").scrollIntoView({
        behavior: "smooth"
    });

};


// ===============================
// CONTINUE
// ===============================

document.getElementById("continueBtn").onclick = function () {

    let name =
        document.getElementById("name").value.trim();

    let selectedBranch =
        branch.value;

    let selectedInterest =
        interest.value;

    let goal =
        document.getElementById("goal").value.trim();


    let finalInterest =
        selectedInterest;


    // Other selected hai to typed interest use hoga

    if (selectedInterest === "Other") {

        finalInterest =
            otherInterest.value.trim();


        if (finalInterest === "") {

            alert("Please enter your interest.");

            return;
        }
    }


    if (
        name === "" ||
        selectedBranch === "" ||
        selectedInterest === "" ||
        goal === ""
    ) {

        alert("Please fill all the details.");

        return;
    }


    let data =
        (
            selectedBranch +
            " " +
            finalInterest +
            " " +
            goal
        ).toLowerCase();


    let career = "";
    let skills = "";
    let helpfulTip = "";


// ===============================
// GAME DEVELOPMENT
// ===============================

    if (data.includes("game")) {

        career = "🎮 Game Developer";

        skills = `
            <li>C++ / C#</li>
            <li>Unity</li>
            <li>Game Design</li>
            <li>3D Basics</li>
        `;

        helpfulTip =
            "Start with basic programming and build small games while learning.";

    }


// ===============================
// AI / MACHINE LEARNING
// ===============================

    else if (
        data.includes("artificial intelligence") ||
        data.includes("machine learning") ||
        data.includes("machine") ||
        data.includes(" ai ")
    ) {

        career = "🤖 AI / ML Developer";

        skills = `
            <li>Python</li>
            <li>Machine Learning</li>
            <li>NumPy</li>
            <li>Pandas</li>
        `;

        helpfulTip =
            "Build your Python basics first, then gradually move toward Machine Learning.";

    }


// ===============================
// DATA SCIENCE
// ===============================

    else if (
        data.includes("data science") ||
        data.includes("data scientist")
    ) {

        career = "📊 Data Scientist";

        skills = `
            <li>Python</li>
            <li>SQL</li>
            <li>Statistics</li>
            <li>Pandas & NumPy</li>
            <li>Machine Learning</li>
        `;

        helpfulTip =
            "Practice with real datasets and learn how to explain your findings clearly.";

    }


// ===============================
// CYBER SECURITY
// ===============================

    else if (
        data.includes("cyber security") ||
        data.includes("cybersecurity")
    ) {

        career = "🔐 Cybersecurity Professional";

        skills = `
            <li>Networking Basics</li>
            <li>Linux</li>
            <li>Cybersecurity Fundamentals</li>
            <li>Python</li>
            <li>Security Tools</li>
        `;

        helpfulTip =
            "Learn networking and Linux fundamentals before moving to advanced cybersecurity topics.";

    }


// ===============================
// CLOUD COMPUTING
// ===============================

    else if (
        data.includes("cloud computing") ||
        data.includes("cloud")
    ) {

        career = "☁️ Cloud Engineer";

        skills = `
            <li>Cloud Fundamentals</li>
            <li>Linux</li>
            <li>Networking</li>
            <li>AWS / Azure Basics</li>
            <li>DevOps Basics</li>
        `;

        helpfulTip =
            "Start with cloud fundamentals and Linux, then practice by deploying small projects.";

    }


// ===============================
// WEB DEVELOPMENT
// ===============================

    else if (
        data.includes("web development") ||
        data.includes("website") ||
        data.includes("web developer")
    ) {

        career = "🌐 Web Developer";

        skills = `
            <li>HTML & CSS</li>
            <li>JavaScript</li>
            <li>React</li>
            <li>Node.js</li>
        `;

        helpfulTip =
            "Build small websites regularly and improve them as you learn new concepts.";

    }


// ===============================
// APP DEVELOPMENT
// ===============================

    else if (
        data.includes("app development") ||
        data.includes("mobile app")
    ) {

        career = "📱 App Developer";

        skills = `
            <li>Programming Basics</li>
            <li>Java / Kotlin or Flutter</li>
            <li>UI Design</li>
            <li>App Development Tools</li>
        `;

        helpfulTip =
            "Start with a small app idea and gradually add features as your skills improve.";

    }


// ===============================
// SOFTWARE DEVELOPMENT
// ===============================

    else if (
        data.includes("software development") ||
        data.includes("software developer")
    ) {

        career = "💻 Software Developer";

        skills = `
            <li>Programming</li>
            <li>Data Structures & Algorithms</li>
            <li>Git & GitHub</li>
            <li>Problem Solving</li>
        `;

        helpfulTip =
            "Practice programming regularly and build projects to strengthen your problem-solving skills.";

    }


// ===============================
// MECHANICAL
// ===============================

    else if (selectedBranch === "Mechanical") {

        career = "⚙️ Mechanical Engineer";

        skills = `
            <li>Engineering Drawing</li>
            <li>CAD</li>
            <li>Thermodynamics</li>
            <li>Manufacturing Basics</li>
        `;

        helpfulTip =
            "Try connecting your theoretical knowledge with practical designs and projects.";

    }


// ===============================
// AEROSPACE
// ===============================

    else if (selectedBranch === "Aerospace") {

        career = "✈️ Aerospace Engineer";

        skills = `
            <li>Aerodynamics</li>
            <li>Aircraft Design</li>
            <li>Avionics Basics</li>
            <li>Engineering Mathematics</li>
        `;

        helpfulTip =
            "Strengthen mathematics and physics fundamentals alongside aerospace concepts.";

    }


// ===============================
// CIVIL
// ===============================

    else if (selectedBranch === "Civil") {

        career = "🏗️ Civil Engineer";

        skills = `
            <li>AutoCAD</li>
            <li>Structural Analysis</li>
            <li>Construction Management</li>
            <li>Surveying</li>
        `;

        helpfulTip =
            "Try practical projects and learn how engineering concepts are applied in real structures.";

    }


// ===============================
// ELECTRICAL
// ===============================

    else if (selectedBranch === "Electrical") {

        career = "⚡ Electrical Engineer";

        skills = `
            <li>Electrical Circuits</li>
            <li>Power Systems</li>
            <li>Control Systems</li>
            <li>Electrical Machines</li>
        `;

        helpfulTip =
            "Understand circuit fundamentals well before moving to advanced electrical systems.";

    }


// ===============================
// ECE
// ===============================

    else if (selectedBranch === "ECE") {

        career = "🔌 Electronics Engineer";

        skills = `
            <li>Digital Electronics</li>
            <li>Embedded Systems</li>
            <li>Microcontrollers</li>
            <li>Communication Systems</li>
        `;

        helpfulTip =
            "Build small electronics projects to connect theory with practical experience.";

    }


// ===============================
// UNKNOWN INTEREST
// ===============================

    else {

        career =
            "Sorry, we don’t have a recommendation for this interest yet.";

        skills = `
            <li>We’ll be adding more career options soon.</li>
            <li>Thank you for using AI Career Planner!</li>
        `;

        helpfulTip =
            "Try exploring the available interests or check back later for more career options.";

    }


// ===============================
// SHOW ROADMAP
// ===============================

    document.getElementById("profileForm").style.display =
        "none";

    document.getElementById("roadmap").style.display =
        "block";


    document.getElementById("welcome").innerText =
        "Hello " + name + "! Here is your career plan.";


    document.getElementById("career").innerText =
        career;


    document.getElementById("skillsList").innerHTML =
        skills;


    document.getElementById("helpfulTip").innerText =
        helpfulTip;


    document.getElementById("roadmap").scrollIntoView({
        behavior: "smooth"
    });

};


// ===============================
// START AGAIN
// ===============================

document.getElementById("restartBtn").onclick = function () {

    document.getElementById("roadmap").style.display =
        "none";

    document.getElementById("profileForm").style.display =
        "block";


    // Form reset

    document.getElementById("name").value = "";

    branch.value = "";

    interest.innerHTML =
        '<option value="">Select your interest</option>';

    otherInterest.value = "";

    document.getElementById("goal").value = "";

    otherInterestBox.style.display = "none";

    suggestion.innerHTML = "";


    document.getElementById("profileForm").scrollIntoView({
        behavior: "smooth"
    });

};