let whatsappNumber = "923303334445";

function checkOther() {
  let other = document.getElementById("req-other");
  let box = document.getElementById("other-box");

  if (other.checked) {
    box.style.display = "block";
  } else {
    box.style.display = "none";
  }
}

function sendForm(event) {
  event.preventDefault();   

  let form = document.getElementById("contact-form");
  let button = document.getElementById("send-button");
  let error = document.getElementById("error");

  let name = document.getElementById("name").value;
  let email = document.getElementById("email").value;
  let requirement = document.querySelector('input[name="requirement"]:checked').value;

  if (requirement === "Other") {
    let typed = document.getElementById("other-text").value;

    if (typed.trim() === "") {
      error.textContent = "Please type your requirement.";
      return;
    }
    requirement = "Other: " + typed;
  }

  error.textContent = "";
  button.textContent = "Sending...";
  button.disabled = true;

  fetch(form.action, {
    method: "POST",
    body: new FormData(form),
    headers: { "Accept": "application/json" }
  })
    .then(function (response) {
      if (response.ok) {
        showThanks(name, email, requirement);
      } else {
        showProblem();
      }
    })
    .catch(function () {
      showProblem();
    });
}

function showThanks(name, email, requirement) {
  document.getElementById("out-name").textContent = name;
  document.getElementById("sum-name").textContent = name;
  document.getElementById("sum-email").textContent = email;
  document.getElementById("sum-req").textContent = requirement;

  let message = "Hi Pikxa Studio, I just sent a request through your website.\nName: " + name + "\nRequirement: " + requirement;
  document.getElementById("wa-link").href = "https://wa.me/" + whatsappNumber + "?text=" + encodeURIComponent(message);

  document.getElementById("contact-form").style.display = "none";
  document.getElementById("thanks").style.display = "block";

  document.getElementById("send-button").textContent = "Send Request";
  document.getElementById("send-button").disabled = false;
}

function showProblem() {
  document.getElementById("error").textContent = "Sorry, something went wrong. Please try again or message us on WhatsApp.";
  document.getElementById("send-button").textContent = "Send Request";
  document.getElementById("send-button").disabled = false;
}

function newRequest() {
  document.getElementById("contact-form").reset();
  checkOther();

  document.getElementById("contact-form").style.display = "block";
  document.getElementById("thanks").style.display = "none";
}
