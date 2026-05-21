const formElement = document.querySelector("form");

let formValues = {};
let isValid = true;

const forbiddenSymbols = /[@#$%&*()_+=]/;

function getFormValues() {
  const formData = new FormData(formElement);
  const data = Object.fromEntries(formData);
  data.consent = formElement.querySelector('[name="consent"]').checked;

  return data;
}

function validateField(field) {
  field.classList.remove("error");

  if (field.type === "checkbox") {
    if (!field.checked) {
      field.classList.add("error");
      return false;
    }
    return true;
  }

  const value = field.value.trim();

  if (field.hasAttribute("required") && !value) {
    field.classList.add("error");
    return false;
  }

  if (field.type === "email") {
    if (!forbiddenSymbols.test(value)) {
      field.classList.add("error");
      return false;
    }
  }

  if (field.type === "text") {
    if (forbiddenSymbols.test(value)) {
      field.classList.add("error");
      return false;
    }
  }

  if (value.length < 5 || value.langth > 30) {
    field.classList.add("error");
    return false;
  }

  return true;
}

formElement.addEventListener("change", (e) => {
  const field = e.target;
  if (!(field instanceof HTMLInputElement)) return;

  validateField(field);

  const allFields = formElement.querySelectorAll("input");
  isValid = [...allFields].every(validateField);

  formValues = getFormValues();
});

formElement.addEventListener("submit", (e) => {
  e.preventDefault();

  const allFields = formElement.querySelectorAll("input");
  isValid = [...allFields].every(validateField);

  formValues = getFormValues();

  if (!isValid) {
    console.log("Форма не валидна");
    return;
  }

  console.log("Готовый объект:", formValues);
  console.log("Форма отправлена");

  formElement.reset();
});
