var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
var _this = this;
var mainFile = document.getElementById('main');
var navItems = document.querySelectorAll('.nav-item .nav-item-text');
var showMoreBtn = document.getElementById('show-more-btn');
var showMoreMenu = document.getElementById('show-more-menu');
var setShowMoreOpen = function (isOpen) {
    if (!showMoreBtn || !showMoreMenu)
        return;
    showMoreBtn.setAttribute('aria-expanded', String(isOpen));
    showMoreMenu.classList.toggle('is-open', isOpen);
    showMoreMenu.setAttribute('aria-hidden', String(!isOpen));
};
// let NameTab = '';
window.onload = function () { return __awaiter(_this, void 0, void 0, function () {
    var defaultTab, currentTab;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                defaultTab = 'personal-info';
                if (location.hash.length > 1) {
                    defaultTab = location.hash.replace('#', '');
                }
                currentTab = document.querySelector(".nav-item-text[href='#".concat(defaultTab, "']"));
                if (currentTab) {
                    currentTab.classList.add('active');
                }
                setShowMoreOpen(false);
                return [4 /*yield*/, loadTab(defaultTab)];
            case 1:
                _a.sent();
                return [2 /*return*/];
        }
    });
}); };
navItems.forEach(function (navItem) {
    navItem.onclick = function () { return __awaiter(_this, void 0, void 0, function () {
        var tabId;
        var _a;
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0:
                    if (navItem.id === 'show-more-btn') {
                        var isOpen = (showMoreMenu === null || showMoreMenu === void 0 ? void 0 : showMoreMenu.classList.contains('is-open')) || false;
                        setShowMoreOpen(!isOpen);
                        return [2 /*return*/];
                    }
                    tabId = (_a = navItem.getAttribute('href')) === null || _a === void 0 ? void 0 : _a.replace('#', '');
                    if (tabId) {
                        navItems.forEach(function (navItem) {
                            navItem.classList.remove('active');
                        });
                        navItem.classList.add('active');
                    }
                    // if (tabId) {
                    //     NameTab = tabId
                    // }
                    return [4 /*yield*/, loadTab(tabId || '')];
                case 1:
                    // if (tabId) {
                    //     NameTab = tabId
                    // }
                    _b.sent();
                    return [2 /*return*/];
            }
        });
    }); };
});
var tabData = {
    'personal-info': '',
    'skills': '',
    'projects': '',
    'hobby': '',
};
function loadTab(tabId) {
    return __awaiter(this, void 0, void 0, function () {
        var response, html;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    if (!tabId)
                        return [2 /*return*/];
                    if (!!tabData[tabId]) return [3 /*break*/, 3];
                    return [4 /*yield*/, fetch("tabs/".concat(tabId, ".html"))];
                case 1:
                    response = _a.sent();
                    return [4 /*yield*/, response.text()];
                case 2:
                    html = _a.sent();
                    tabData[tabId] = html;
                    _a.label = 3;
                case 3:
                    if (mainFile) {
                        mainFile.innerHTML = tabData[tabId];
                    }
                    return [2 /*return*/];
            }
        });
    });
}
document.addEventListener('click', function (event) {
    if (!showMoreMenu || !showMoreBtn)
        return;
    var target = event.target;
    if (target && !showMoreMenu.contains(target) && !showMoreBtn.contains(target)) {
        setShowMoreOpen(false);
    }
});
document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') {
        setShowMoreOpen(false);
    }
});
