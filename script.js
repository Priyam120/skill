let candidates = [];

function addCandidate() {
  const name = document.getElementById("name").value.trim();
  const skills = document.getElementById("skills").value.trim().toLowerCase();

  if (!name || !skills) {
    alert("Please fill in both fields.");
    return;
  }

  candidates.push({
    name: name,
    skills: skills.split(",").map(s => s.trim())
  });

  displayCandidates();
  displayUniqueSkills(); // 🔁 Call to show unique skills
  document.getElementById("name").value = '';
  document.getElementById("skills").value = '';
}

function displayCandidates() {
  const list = document.getElementById("candidateList");
  list.innerHTML = '';
  candidates.forEach(candidate => {
    const li = document.createElement("li");
    li.textContent = `${candidate.name} — [${candidate.skills.join(', ')}]`;
    list.appendChild(li);
  });
}

function displayUniqueSkills() {
  const skillSet = new Set();
  candidates.forEach(candidate => {
    candidate.skills.forEach(skill => skillSet.add(skill));
  });

  const skillList = document.getElementById("uniqueSkills");
  skillList.innerHTML = '';

  if (skillSet.size === 0) {
    skillList.innerHTML = '<li>No skills added yet.</li>';
  } else {
    skillSet.forEach(skill => {
      const li = document.createElement("li");
      li.textContent = skill;
      skillList.appendChild(li);
    });
  }
}

function shortlistCandidates() {
  const required = document.getElementById("filterSkills").value.trim().toLowerCase().split(',').map(s => s.trim());
  const list = document.getElementById("shortlist");
  list.innerHTML = '';

  const matches = candidates.filter(c =>
    required.every(skill => c.skills.includes(skill))
  );

  if (matches.length === 0) {
    list.innerHTML = "<li>No matching candidates found.</li>";
  } else {
    matches.forEach(c => {
      const li = document.createElement("li");
      li.textContent = `${c.name} — [${c.skills.join(', ')}]`;
      list.appendChild(li);
    });
  }
}

function logout() {
  alert("Logged out!");
  window.location.href = "login.html";
}