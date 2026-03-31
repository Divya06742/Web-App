// 1. DATA STORAGE & RETRIEVAL (LocalStorage)
window.loadData = function(key, defaultValue) {
    const stored = localStorage.getItem(key);
    if (stored) {
        return JSON.parse(stored);
    }
    return defaultValue;
};

window.saveData = function(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
};

document.addEventListener("DOMContentLoaded", () => {
    // 2. HIGHLIGHT ACTIVE NAV LINK
    const currentPage = window.location.pathname.split("/").pop() || "index.html";
    const navLinks = document.querySelectorAll('.nav-links a');
    navLinks.forEach(link => {
        if (link.getAttribute('href') === currentPage) {
            link.classList.add('active');
        }
    });
});


// (function () {
//   function safeParse(json) {
//     try {
//       return JSON.parse(json);
//     } catch (e) {
//       return null;
//     }
//   }

//   window.loadData = function (key, defaultValue) {
//     try {
//       const raw = localStorage.getItem(key);
//       if (raw === null) {
//         if (typeof defaultValue !== "undefined") {
//           window.saveData(key, defaultValue);
//           return defaultValue;
//         }
//         return null;
//       }
//       const parsed = safeParse(raw);
//       return parsed === null ? (defaultValue ?? null) : parsed;
//     } catch (err) {
//       console.error("loadData error", err);
//       return defaultValue ?? null;
//     }
//   };

//   window.saveData = function (key, value) {
//     try {
//       localStorage.setItem(key, JSON.stringify(value));
//       return true;
//     } catch (err) {
//       console.error("saveData error", err);
//       return false;
//     }
//   };

//   window.clearData = function (key) {
//     try {
//       if (typeof key === "undefined") localStorage.clear();
//       else localStorage.removeItem(key);
//       return true;
//     } catch (err) {
//       console.error("clearData error", err);
//       return false;
//     }
//   };
// })();
