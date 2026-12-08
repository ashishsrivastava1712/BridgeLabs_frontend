# BridgeLabs Frontend

**Author:** Ashish Srivastava

A structured collection of **BridgeLabz Full-Stack Frontend** curriculum exercises covering HTML5, CSS3, Flexbox, Node.js Programming Constructs, Practice Problems, and ES6 Data Structures.

> **Branching Policy:** The `main` branch intentionally contains only this `README.md` summarizing the repository. All feature implementations are developed on dedicated `feature/*` branches and merged into `develop` via `--no-ff` merges.

---

## Git Workflow

1. Create a feature branch off `develop`: `git switch -c feature/<feature-name>`
2. Implement and test the feature locally
3. Commit with the standard format: `[Ashish] - <work description>`
4. Push the feature branch: `git push -u origin feature/<feature-name>`
5. Merge into `develop` preserving history: `git merge --no-ff feature/<feature-name> -m "[Ashish] - Merge feature/<feature-name> into develop"`
6. Push `develop`: `git push -u origin develop`

---

## Implemented Features (`develop`)

| Feature Branch | Directory / Files | Summary |
| :--- | :--- | :--- |
| `feature/Html_Basics` | `Basic1.html`, `BlockInline.html`, `TableTesting.html`, `Image/photo.png`, `docs/HtmlUnderstandingBasics/README.md` | Core HTML5 elements, semantic tags, block vs inline layout, structured tables, login form, and introductory documentation. |
| `feature/Javascript1` | `CSS_Basics/index.html`, `CSS_Basics/style.css`, `CSS_Basics/style.js` | CSS pseudo-classes, JavaScript DOM manipulation, event listeners, event delegation, and Flexbox contact form styling. |
| `feature/HTML_CSS_Intro` | `HTML_CSS_Intro/` | **FS_HTML_CSS_DOC01**: BridgeLabz HTML5/CSS3 styled webpage (`bridgelabz_page.html`, `bridgelabz_page.css`, `bridgelabz-logo.svg`) and Holy-Grail Flexbox layout (`flexbox_sample.html`, `flexbox_sample.css`). |
| `feature/CSS_Flexbox_Guide` | `CSS_Flexbox_Guide/` | **FS_HTML_CSS_DOC02_REF**: Interactive CSS Flexbox playground controlling `flex-direction`, `flex-wrap`, `justify-content`, `align-items`, `align-content`, and `gap`, plus item property demos, responsive navbar, and centering patterns. |
| `feature/JS_Node_Constructs` | `JS_Node_Constructs/` | **FS_JS_DOC01**: Node.js basics (`hello.js`, `add.js`, `dataTypes.js`, `loopsDemo.js`, `functionsDemo.js`) and **Employee Wage Computation UC1-UC5** (`employeeWage.js`). |
| `feature/JS_Practice_Problems` | `JS_Practice_Problems/` | **FS_JS_PP01**: Complete Node.js solutions across all 7 practice sections - Sequence, Selection (`if/else`, `if-else-if`, `switch/case`), Repetition (`for` and `while` loops), and Functions. |
| `feature/JS_Data_Structures` | `JS_Data_Structures/` | **FS_JS_DOC02**: ES6 Array and Map demonstrations (`arrayDemo.js`, `mapDemo.js`) and **Employee Wage Computation UC6, UC7A-7G (`forEach`, `reduce`, `map`, `filter`, `find`, `every`, `some`), and UC8 (`Map`)** (`employeeWageDataStructures.js`). |

---

## How to Run Locally

Switch to the `develop` branch to access all source files:

```bash
git switch develop
```

- **HTML/CSS/Flexbox pages**: Open any `.html` file inside `HTML_CSS_Intro/`, `CSS_Flexbox_Guide/`, `CSS_Basics/`, or root HTML files in a browser.
- **Node.js scripts**: Execute any `.js` file with Node.js:
  ```bash
  node JS_Node_Constructs/employeeWage.js
  node JS_Practice_Problems/01_sequence_problems.js
  node JS_Data_Structures/employeeWageDataStructures.js
  ```
