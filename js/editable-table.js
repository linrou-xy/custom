const details = document.getElementById("details");

        if (!details.rows.length) {
            const animalColumns = [2, 1, 1, 2];
            const healthColumns = [2, 1, 2, 1];
            const sections = [
                {
                    height: 15,
                    className: "section",
                    label: "第一部分标题",
                    content: [["第一部分：动物信息  PART 1: IDENTIFICATION OF ANIMAL"]]
                },
                {
                    height: 20,
                    columns: animalColumns,
                    label: "动物基本信息标签",
                    content: [
                        ["物种", "Species"],
                        ["性别", "Sex"],
                        ["颜色", "Color"],
                        ["动物品种（申报）", "Breed (Self-Declared)"]
                    ]
                },
                {
                    height: 17,
                    columns: animalColumns,
                    label: "动物基本信息",
                    content: [["DOG"], ["FEMALE"], ["GOLDEN WHITE"], ["POODLE"]]
                },
                {
                    height: 20,
                    columns: animalColumns,
                    className: "identification-labels",
                    label: "动物识别信息标签",
                    content: [
                        ["出生日期", "Date of Birth"],
                        ["识别植入日期", "Implant Date of Identification"],
                        ["身份识别方式和编码", "Type & Text of Identification"],
                        ["动物名", "Name"]
                    ]
                },
                {
                    height: 17,
                    columns: animalColumns,
                    label: "动物识别信息",
                    content: [["01/09/2025"], ["10/12/2025"], ["ISO - 900 263 007 018 091"], ["TAIDI"]]
                },
                {
                    height: 17,
                    className: "section",
                    label: "第二部分标题",
                    content: [["第二部分：动物健康信息  PART 2: HEALTH INFORMATION"]]
                },
                {
                    height: 15,
                    className: "subsection",
                    label: "狂犬病免疫信息标题",
                    content: [["狂犬病免疫信息  Vaccination Against Rabies"]]
                },
                {
                    height: 20,
                    columns: healthColumns,
                    label: "狂犬病免疫信息标签",
                    content: [
                        ["免疫日期", "Date of Vaccination"],
                        ["疫苗批号", "Lot No."],
                        ["疫苗名称或商标", "Product Name or Trademark"],
                        ["免疫失效日期", "Date of Vaccination Expire"]
                    ]
                },
                {
                    height: 16,
                    columns: healthColumns,
                    label: "免疫信息第 1 行",
                    content: [["10/01/2026"], ["A353A02"], ["Nobivac® Rabies"], ["10/01/2027"]]
                },
                {
                    height: 17,
                    columns: healthColumns,
                    label: "免疫信息第 2 行",
                    content: [["10/12/2025"], ["A353A02"], ["Nobivac® Rabies"], ["10/12/2026"]]
                },
                {
                    height: 16,
                    columns: healthColumns,
                    label: "免疫信息第 3 行",
                    content: [["***"], ["***"], ["***"], ["***"]]
                },
                {
                    height: 16,
                    columns: healthColumns,
                    label: "免疫信息第 4 行",
                    content: [["***"], ["***"], ["***"], ["***"]]
                },
                {
                    height: 15,
                    className: "subsection",
                    label: "狂犬病血清抗体检测标题",
                    content: [["狂犬病血清抗体检测  Rabies Serological Test"]]
                },
                {
                    height: 20,
                    columns: healthColumns,
                    label: "狂犬病血清抗体检测标签",
                    content: [
                        ["采血日期", "Date of Sampling"],
                        ["抗体滴度", "Antibody Titer (IU/ml)"],
                        ["实验室名称", "Laboratory Name"],
                        ["实验室所在国家或地区", "Country/Region of Laboratory"]
                    ]
                },
                {
                    height: 49,
                    columns: healthColumns,
                    className: "lab-values",
                    label: "狂犬病血清抗体检测结果",
                    content: [["10/01/2026"], ["> or = 1.54"], ["Viro Vet Diagnostik"], ["Germany"]]
                }
            ];

            for (const section of sections) {
                const row = details.insertRow();
                row.style.setProperty("--row-height", section.height + "px");
                row.className = section.className || "";

                const columns = section.columns || [6];
                columns.forEach((span, columnIndex) => {
                    const cell = document.createElement(section.columns ? "td" : "th");
                    cell.colSpan = span;
                    row.append(cell);

                    const lines = section.content[columnIndex];
                    lines.forEach((value, lineIndex) => {
                        const field = document.createElement("input");
                        field.className = lines.length === 2 ? "field small" : "field";
                        field.defaultValue = value;
                        const position = section.columns ? "，第 " + (columnIndex + 1) + " 格" : "";
                        const lineLabel = lines.length === 2 ? "，第 " + (lineIndex + 1) + " 行" : "";
                        field.setAttribute("aria-label", section.label + position + lineLabel);
                        cell.append(field);
                    });
                });
            }
        }

        const paper = document.querySelector(".paper");
        const picture = document.getElementById("picture");
        const imageFile = document.getElementById("image-file");
        const chooseImage = document.getElementById("choose-image");
        const removeImage = document.getElementById("remove-image");
        const status = document.getElementById("status");

        function fitPaper() {
            const availableWidth = document.documentElement.clientWidth - 24;
            paper.style.setProperty("--paper-zoom", Math.min(1, availableWidth / 661));
        }

        fitPaper();
        window.addEventListener("resize", fitPaper);
        removeImage.disabled = picture.hidden;

        chooseImage.addEventListener("click", () => imageFile.click());

        imageFile.addEventListener("change", () => {
            const file = imageFile.files[0];
            imageFile.value = "";
            if (!file) {
                return;
            }

            const reader = new FileReader();
            reader.addEventListener("error", () => {
                status.textContent = "读取图片失败，请重新选择。";
            });
            reader.addEventListener("load", async () => {
                const preview = new Image();
                preview.src = reader.result;
                try {
                    await preview.decode();
                } catch {
                    status.textContent = "无法打开这张图片，请选择其他图片。";
                    return;
                }

                picture.src = reader.result;
                picture.hidden = false;
                removeImage.disabled = false;
                status.textContent = "";
            });
            reader.readAsDataURL(file);
        });

        removeImage.addEventListener("click", () => {
            picture.removeAttribute("src");
            picture.hidden = true;
            removeImage.disabled = true;
        });

        document.getElementById("print-page").addEventListener("click", () => window.print());

        document.getElementById("save-page").addEventListener("click", () => {
            const copy = document.documentElement.cloneNode(true);
            const fields = document.querySelectorAll(".field");

            copy.querySelectorAll(".field").forEach((field, index) => {
                if (field instanceof HTMLTextAreaElement) {
                    field.textContent = fields[index].value;
                } else {
                    field.setAttribute("value", fields[index].value);
                }
            });

            copy.querySelector("#status").textContent = "";
            const html = "<!doctype html>\n" + copy.outerHTML;
            const downloadUrl = URL.createObjectURL(new Blob([html], { type: "text/html;charset=utf-8" }));
            const download = document.createElement("a");
            download.href = downloadUrl;
            download.download = "edited-table.html";
            download.click();
            window.setTimeout(() => URL.revokeObjectURL(downloadUrl), 1000);
        });
