// Your WhatsApp number with the country code, no + or spaces
let whatsappNumber = "923001234567";

// Shows the typing box only when "Other" is chosen
function checkOther() {
  let other = document.getElementById("req-other");
  let box = document.getElementById("other-box");

  if (other.checked) {
    box.style.display = "block";
  } else {
    box.style.display = "none";
  }
}

// Runs when the form is sent
function sendForm(event) {
  event.preventDefault();   // stops the page from reloading

  let form = document.getElementById("contact-form");
  let button = document.getElementById("send-button");
  let error = document.getElementById("error");

  // Read what the visitor typed
  let name = document.getElementById("name").value;
  let email = document.getElementById("email").value;
  let requirement = document.querySelector('input[name="requirement"]:checked').value;

  // If they chose Other, they must type something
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

  // Sends the form to Formspree, which emails it to you.
  // .then() runs when the answer comes back.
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

// Shows the thank-you message and the summary
function showThanks(name, email, requirement) {
  document.getElementById("out-name").textContent = name;
  document.getElementById("sum-name").textContent = name;
  document.getElementById("sum-email").textContent = email;
  document.getElementById("sum-req").textContent = requirement;

  // WhatsApp button with a ready-made message
  let message = "Hi Pikxa Studio, I just sent a request through your website.\nName: " + name + "\nRequirement: " + requirement;
  document.getElementById("wa-link").href = "https://wa.me/" + whatsappNumber + "?text=" + encodeURIComponent(message);

  // Hide the form and show the thank-you box
  document.getElementById("contact-form").style.display = "none";
  document.getElementById("thanks").style.display = "block";

  // Get the send button ready for next time
  document.getElementById("send-button").textContent = "Send Request";
  document.getElementById("send-button").disabled = false;
}

// If sending did not work
function showProblem() {
  document.getElementById("error").textContent = "Sorry, something went wrong. Please try again or message us on WhatsApp.";
  document.getElementById("send-button").textContent = "Send Request";
  document.getElementById("send-button").disabled = false;
}

// "Send Another Request" button: brings the empty form back
function newRequest() {
  document.getElementById("contact-form").reset();
  checkOther();

  document.getElementById("contact-form").style.display = "block";
  document.getElementById("thanks").style.display = "none";
}