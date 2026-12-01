const certificate = document.getElementById("certificate");
const demoCode = document.getElementById("demo-code");
const search = document.getElementById("search");
const reset = document.getElementById("reset");
const result = document.getElementById("result");
const preview = document.getElementById("preview");
const previewBack = document.getElementById("preview-back");

function runDemoQuery() {
  if (certificate.value.trim() !== certificate.placeholder) {
    result.textContent = "请输入编号框内的示例编号。";
    certificate.focus();
    return;
  }

  if (!demoCode.value.trim()) {
    result.textContent = "请输入任意测试密码。";
    demoCode.focus();
    return;
  }

  demoCode.value = "";
  result.textContent = "";
  window.location.href = "editable-table.html";
}

search.addEventListener("click", runDemoQuery);
previewBack.addEventListener("click", () => preview.close());
preview.addEventListener("close", () => search.focus());

for (const input of [certificate, demoCode]) {
  input.addEventListener("keydown", (event) => {
    if (event.key === "Enter" && !event.isComposing) {
      event.preventDefault();
      runDemoQuery();
    }
  });
}

reset.addEventListener("click", () => {
  certificate.value = "";
  demoCode.value = "";
  result.textContent = "";
  certificate.focus();
});
