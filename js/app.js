/* =====================================================================
   Maintain Role Level Access Control — app.js
   Vanilla JS, dependency-free (see README.txt for rationale).
   Components: chip multi-select, search/clear flow, filter toggle.
   ===================================================================== */
(function () {
  "use strict";

  /* ---------------------------------------------------------------
     Chip multi-select field
     Renders chips from checked checkboxes inside .chip-field__menu
     and keeps the menu in sync when a chip's remove (x) is clicked.
  --------------------------------------------------------------- */
  function initChipField(root) {
    const chipsList = root.querySelector(".chip-field__chips");
    const menu = root.querySelector(".chip-field__menu");
    const checkboxes = Array.from(root.querySelectorAll('input[type="checkbox"]'));
    const textInput = root.querySelector(".chip-field__input");

    function render() {
      chipsList.innerHTML = "";
      checkboxes
        .filter((cb) => cb.checked)
        .forEach((cb) => {
          const li = document.createElement("li");
          li.className = "chip";
          li.innerHTML =
            '<span>' + cb.value + '</span>' +
            '<button type="button" class="chip__remove" aria-label="Remove ' + cb.value + '">' +
            '<svg class="icon" width="12" height="12"><use href="#icon-x"/></svg></button>';
          li.querySelector(".chip__remove").addEventListener("click", function (e) {
            e.stopPropagation();
            cb.checked = false;
            render();
          });
          chipsList.appendChild(li);
        });
    }

    function openMenu() {
      menu.hidden = false;
      root.classList.add("is-open");
    }
    function closeMenu() {
      menu.hidden = true;
      root.classList.remove("is-open");
    }

    root.addEventListener("click", function (e) {
      if (e.target.closest(".chip-field__menu") || e.target.closest(".chip__remove")) {
        return; // let checkbox/remove handlers manage their own behaviour
      }
      menu.hidden ? openMenu() : closeMenu();
    });

    checkboxes.forEach((cb) => cb.addEventListener("change", render));

    document.addEventListener("click", function (e) {
      if (!root.contains(e.target)) closeMenu();
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeMenu();
    });

    render();
  }

  document.querySelectorAll("[data-chip-field]").forEach(initChipField);

  /* ---------------------------------------------------------------
     Search / Clear flow
     Reveals the Access Controls results panel on submit, hides it
     (and resets chip rendering) on Clear.
  --------------------------------------------------------------- */
  const form = document.getElementById("searchCriteriaForm");
  const resultsPanel = document.getElementById("resultsPanel");
  const clearBtn = document.getElementById("clearBtn");

  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      resultsPanel.hidden = false;
      resultsPanel.scrollIntoView({ behavior: "smooth", block: "nearest" });
    });
  }

  if (clearBtn) {
    clearBtn.addEventListener("click", function () {
      resultsPanel.hidden = true;
      // Re-render chip fields after native form reset restores checkbox defaults
      window.setTimeout(function () {
        document.querySelectorAll("[data-chip-field]").forEach(initChipField);
      }, 0);
    });
  }

  /* ---------------------------------------------------------------
     Collapsible column filters toggle (table header funnel icon)
  --------------------------------------------------------------- */
  const filterToggle = document.getElementById("filterToggle");
  const table = document.getElementById("accessTable");

  if (filterToggle && table) {
    filterToggle.addEventListener("click", function () {
      const expanded = filterToggle.getAttribute("aria-expanded") === "true";
      filterToggle.setAttribute("aria-expanded", String(!expanded));
      table.classList.toggle("data-table--filters-visible", !expanded);
    });
  }
})();
