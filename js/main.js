const certificate = document.getElementById("certificate");
const demoCode = document.getElementById("demo-code");
const search = document.getElementById("search");
const reset = document.getElementById("reset");
const result = document.getElementById("result");


const PASSWORD = "12345";

function runDemoQuery() {
  if (certificate.value.trim() !== certificate.placeholder) {
    result.textContent = "请输入编号";
    certificate.focus();
    return;
  }

  if (!demoCode.value.trim()) {
    result.textContent = "请输入密码。";
    demoCode.focus();
    return;
  }

  if (demoCode.value.trim() !== PASSWORD) {
    window.location.href = "verify-failed.html";
    return;
  }

  result.textContent = "";
  window.location.href = "result.html";
}

search.addEventListener("click", runDemoQuery);

for (const input of [certificate, demoCode]) {
  input.addEventListener("keydown", (event) => {
    if (event.key === "Enter" && !event.isComposing) {
      event.preventDefault();
      runDemoQuery();
    }
  });
}

reset.addEventListener("click", () => {
  certificate.value = certificate.defaultValue;
  demoCode.value = "";
  result.textContent = "";
  certificate.focus();
});
