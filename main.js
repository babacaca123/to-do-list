/*
 * ATTENTION: The "eval" devtool has been used (maybe by default in mode: "development").
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./node_modules/css-loader/dist/cjs.js!./src/styles.css"
/*!**************************************************************!*\
  !*** ./node_modules/css-loader/dist/cjs.js!./src/styles.css ***!
  \**************************************************************/
(module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var _node_modules_css_loader_dist_runtime_noSourceMaps_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../node_modules/css-loader/dist/runtime/noSourceMaps.js */ \"./node_modules/css-loader/dist/runtime/noSourceMaps.js\");\n/* harmony import */ var _node_modules_css_loader_dist_runtime_noSourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_noSourceMaps_js__WEBPACK_IMPORTED_MODULE_0__);\n/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../node_modules/css-loader/dist/runtime/api.js */ \"./node_modules/css-loader/dist/runtime/api.js\");\n/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__);\n// Imports\n\n\nvar ___CSS_LOADER_EXPORT___ = _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default()((_node_modules_css_loader_dist_runtime_noSourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default()));\n___CSS_LOADER_EXPORT___.push([module.id, \"@import url(https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap);\"]);\n// Module\n___CSS_LOADER_EXPORT___.push([module.id, `:root {\n  --bg: #f6f5f3;\n  --surface: #ffffff;\n  --ink: #1f2421;\n  --ink-soft: #6b6f6c;\n  --line: #e4e2de;\n  --accent: #2f6f4f;\n  --accent-soft: #e7f0ea;\n  --danger: #b5483d;\n  --radius: 10px;\n}\n\n* {\n  box-sizing: border-box;\n}\n\nbody {\n  margin: 0;\n  font-family: 'Inter', system-ui, sans-serif;\n  background: var(--bg);\n  color: var(--ink);\n  min-height: 100vh;\n}\n\n#container {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 24px;\n  max-width: 1000px;\n  margin: 48px auto;\n  padding: 0 24px;\n}\n\n@media (max-width: 720px) {\n  #container {\n    grid-template-columns: 1fr;\n  }\n}\n\n#todo-container,\n#projects-container {\n  background: var(--surface);\n  border: 1px solid var(--line);\n  border-radius: var(--radius);\n  padding: 20px;\n}\n\n#todo-header,\n#projects-header {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  margin-bottom: 16px;\n  flex-wrap: wrap;\n}\n\n#todo-header h2,\n#projects-header h2 {\n  font-size: 1.1rem;\n  font-weight: 600;\n  margin: 0;\n  flex: 1;\n}\n\n#projects-dropdown-menu select {\n  font-family: inherit;\n  font-size: 0.9rem;\n  padding: 6px 10px;\n  border-radius: 8px;\n  border: 1px solid var(--line);\n  background: var(--bg);\n  color: var(--ink);\n}\n\nbutton {\n  font-family: inherit;\n  cursor: pointer;\n  border: none;\n  border-radius: 8px;\n  font-weight: 500;\n  transition: background 0.15s ease, transform 0.1s ease;\n}\n\nbutton:active {\n  transform: scale(0.97);\n}\n\n#new-todo,\n#new-project-todo {\n  width: 32px;\n  height: 32px;\n  font-size: 1.2rem;\n  line-height: 1;\n  background: var(--accent);\n  color: white;\n  border-radius: 8px;\n  flex-shrink: 0;\n}\n\n#new-todo:hover,\n#new-project-todo:hover {\n  background: #265c41;\n}\n\n#new-project {\n  background: var(--accent-soft);\n  color: var(--accent);\n  font-size: 0.85rem;\n  padding: 6px 12px;\n}\n\n#new-project:hover {\n  background: #d9ebe0;\n}\n\n/* todo / project-todo cards */\n#todo-list,\n#project-todo-list {\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n}\n\n#todo-list > div,\n#project-todo-list > div {\n  border: 1px solid var(--line);\n  border-radius: 8px;\n  padding: 12px 14px;\n  display: grid;\n  grid-template-columns: 1fr auto;\n  grid-template-rows: auto auto auto;\n  gap: 2px 12px;\n  align-items: center;\n  background: var(--bg);\n}\n\n#todo-list > div > p,\n#project-todo-list > div > p {\n  margin: 0;\n  font-size: 0.92rem;\n  color: var(--ink-soft);\n}\n\n/* title = first <p>, make it stand out */\n#todo-list > div > p:first-of-type,\n#project-todo-list > div > p:first-of-type {\n  font-size: 1rem;\n  font-weight: 600;\n  color: var(--ink);\n  grid-column: 1;\n}\n\n#todo-list > div > button,\n#project-todo-list > div > button {\n  grid-row: 1 / span 4;\n  grid-column: 2;\n  background: transparent;\n  color: var(--danger);\n  font-size: 1.3rem;\n  width: 56px;\n  height: 28px;\n  border-radius: 6px;\n  font-size: 15px;\n}\n\n#todo-list > div > button:hover,\n#project-todo-list > div > button:hover {\n  background: #f6e6e3;\n}\n\n/* empty state */\n#current-project-name {\n  color: var(--ink-soft);\n  font-weight: 500;\n}\n\n/* popup / modal */\n#popup-container:not(:empty) {\n  position: fixed;\n  inset: 0;\n  background: rgba(31, 36, 33, 0.45);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  z-index: 50;\n}\n\n#popup-container > div {\n  background: var(--surface);\n  border-radius: var(--radius);\n  padding: 24px;\n  width: 320px;\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.18);\n}\n\n#popup-container input,\n#popup-container select {\n  font-family: inherit;\n  font-size: 0.95rem;\n  padding: 10px 12px;\n  border: 1px solid var(--line);\n  border-radius: 8px;\n  background: var(--bg);\n  color: var(--ink);\n}\n\n#popup-container input:focus,\n#popup-container select:focus {\n  outline: 2px solid var(--accent);\n  outline-offset: 1px;\n}\n\n#popup-container button {\n  background: var(--accent);\n  color: white;\n  padding: 10px;\n  font-size: 0.95rem;\n  margin-top: 4px;\n}\n\n#popup-container button:hover {\n  background: #265c41;\n}\n\n#reset-all {\n  position: fixed;\n  top: 20px;\n  right: 20px;\n  background: transparent;\n  color: var(--danger);\n  border: 1px solid var(--danger);\n  font-size: 0.85rem;\n  padding: 8px 14px;\n  z-index: 10;\n}\n\n#reset-all:hover {\n  background: var(--danger);\n  color: white;\n}`, \"\"]);\n// Exports\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (___CSS_LOADER_EXPORT___);\n\n\n//# sourceURL=webpack://to-do-list/./src/styles.css?./node_modules/css-loader/dist/cjs.js\n}");

/***/ },

/***/ "./node_modules/css-loader/dist/runtime/api.js"
/*!*****************************************************!*\
  !*** ./node_modules/css-loader/dist/runtime/api.js ***!
  \*****************************************************/
(module) {

eval("{\n\n/*\n  MIT License http://www.opensource.org/licenses/mit-license.php\n  Author Tobias Koppers @sokra\n*/\nmodule.exports = function (cssWithMappingToString) {\n  var list = [];\n\n  // return the list of modules as css string\n  list.toString = function toString() {\n    return this.map(function (item) {\n      var content = \"\";\n      var needLayer = typeof item[5] !== \"undefined\";\n      if (item[4]) {\n        content += \"@supports (\".concat(item[4], \") {\");\n      }\n      if (item[2]) {\n        content += \"@media \".concat(item[2], \" {\");\n      }\n      if (needLayer) {\n        content += \"@layer\".concat(item[5].length > 0 ? \" \".concat(item[5]) : \"\", \" {\");\n      }\n      content += cssWithMappingToString(item);\n      if (needLayer) {\n        content += \"}\";\n      }\n      if (item[2]) {\n        content += \"}\";\n      }\n      if (item[4]) {\n        content += \"}\";\n      }\n      return content;\n    }).join(\"\");\n  };\n\n  // import a list of modules into the list\n  list.i = function i(modules, media, dedupe, supports, layer) {\n    if (typeof modules === \"string\") {\n      modules = [[null, modules, undefined]];\n    }\n    var alreadyImportedModules = {};\n    if (dedupe) {\n      for (var k = 0; k < this.length; k++) {\n        var id = this[k][0];\n        if (id != null) {\n          alreadyImportedModules[id] = true;\n        }\n      }\n    }\n    for (var _k = 0; _k < modules.length; _k++) {\n      var item = [].concat(modules[_k]);\n      if (dedupe && alreadyImportedModules[item[0]]) {\n        continue;\n      }\n      if (typeof layer !== \"undefined\") {\n        if (typeof item[5] === \"undefined\") {\n          item[5] = layer;\n        } else {\n          item[1] = \"@layer\".concat(item[5].length > 0 ? \" \".concat(item[5]) : \"\", \" {\").concat(item[1], \"}\");\n          item[5] = layer;\n        }\n      }\n      if (media) {\n        if (!item[2]) {\n          item[2] = media;\n        } else {\n          item[1] = \"@media \".concat(item[2], \" {\").concat(item[1], \"}\");\n          item[2] = media;\n        }\n      }\n      if (supports) {\n        if (!item[4]) {\n          item[4] = \"\".concat(supports);\n        } else {\n          item[1] = \"@supports (\".concat(item[4], \") {\").concat(item[1], \"}\");\n          item[4] = supports;\n        }\n      }\n      list.push(item);\n    }\n  };\n  return list;\n};\n\n//# sourceURL=webpack://to-do-list/./node_modules/css-loader/dist/runtime/api.js?\n}");

/***/ },

/***/ "./node_modules/css-loader/dist/runtime/noSourceMaps.js"
/*!**************************************************************!*\
  !*** ./node_modules/css-loader/dist/runtime/noSourceMaps.js ***!
  \**************************************************************/
(module) {

eval("{\n\nmodule.exports = function (i) {\n  return i[1];\n};\n\n//# sourceURL=webpack://to-do-list/./node_modules/css-loader/dist/runtime/noSourceMaps.js?\n}");

/***/ },

/***/ "./src/styles.css"
/*!************************!*\
  !*** ./src/styles.css ***!
  \************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js */ \"./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0__);\n/* harmony import */ var _node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/styleDomAPI.js */ \"./node_modules/style-loader/dist/runtime/styleDomAPI.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1__);\n/* harmony import */ var _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/insertBySelector.js */ \"./node_modules/style-loader/dist/runtime/insertBySelector.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2__);\n/* harmony import */ var _node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js */ \"./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3__);\n/* harmony import */ var _node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/insertStyleElement.js */ \"./node_modules/style-loader/dist/runtime/insertStyleElement.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4__);\n/* harmony import */ var _node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/styleTagTransform.js */ \"./node_modules/style-loader/dist/runtime/styleTagTransform.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5__);\n/* harmony import */ var _node_modules_css_loader_dist_cjs_js_styles_css__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! !!../node_modules/css-loader/dist/cjs.js!./styles.css */ \"./node_modules/css-loader/dist/cjs.js!./src/styles.css\");\n\n      \n      \n      \n      \n      \n      \n      \n      \n      \n\nvar options = {};\n\noptions.styleTagTransform = (_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default());\noptions.setAttributes = (_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default());\noptions.insert = _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default().bind(null, \"head\");\noptions.domAPI = (_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default());\noptions.insertStyleElement = (_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default());\n\nvar update = _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default()(_node_modules_css_loader_dist_cjs_js_styles_css__WEBPACK_IMPORTED_MODULE_6__[\"default\"], options);\n\n\n\n\n       /* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (_node_modules_css_loader_dist_cjs_js_styles_css__WEBPACK_IMPORTED_MODULE_6__[\"default\"] && _node_modules_css_loader_dist_cjs_js_styles_css__WEBPACK_IMPORTED_MODULE_6__[\"default\"].locals ? _node_modules_css_loader_dist_cjs_js_styles_css__WEBPACK_IMPORTED_MODULE_6__[\"default\"].locals : undefined);\n\n\n//# sourceURL=webpack://to-do-list/./src/styles.css?\n}");

/***/ },

/***/ "./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js"
/*!****************************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js ***!
  \****************************************************************************/
(module) {

eval("{\n\nvar stylesInDOM = [];\nfunction getIndexByIdentifier(identifier) {\n  var result = -1;\n  for (var i = 0; i < stylesInDOM.length; i++) {\n    if (stylesInDOM[i].identifier === identifier) {\n      result = i;\n      break;\n    }\n  }\n  return result;\n}\nfunction modulesToDom(list, options) {\n  var idCountMap = {};\n  var identifiers = [];\n  for (var i = 0; i < list.length; i++) {\n    var item = list[i];\n    var id = options.base ? item[0] + options.base : item[0];\n    var count = idCountMap[id] || 0;\n    var identifier = \"\".concat(id, \" \").concat(count);\n    idCountMap[id] = count + 1;\n    var indexByIdentifier = getIndexByIdentifier(identifier);\n    var obj = {\n      css: item[1],\n      media: item[2],\n      sourceMap: item[3],\n      supports: item[4],\n      layer: item[5]\n    };\n    if (indexByIdentifier !== -1) {\n      stylesInDOM[indexByIdentifier].references++;\n      stylesInDOM[indexByIdentifier].updater(obj);\n    } else {\n      var updater = addElementStyle(obj, options);\n      options.byIndex = i;\n      stylesInDOM.splice(i, 0, {\n        identifier: identifier,\n        updater: updater,\n        references: 1\n      });\n    }\n    identifiers.push(identifier);\n  }\n  return identifiers;\n}\nfunction addElementStyle(obj, options) {\n  var api = options.domAPI(options);\n  api.update(obj);\n  var updater = function updater(newObj) {\n    if (newObj) {\n      if (newObj.css === obj.css && newObj.media === obj.media && newObj.sourceMap === obj.sourceMap && newObj.supports === obj.supports && newObj.layer === obj.layer) {\n        return;\n      }\n      api.update(obj = newObj);\n    } else {\n      api.remove();\n    }\n  };\n  return updater;\n}\nmodule.exports = function (list, options) {\n  options = options || {};\n  list = list || [];\n  var lastIdentifiers = modulesToDom(list, options);\n  return function update(newList) {\n    newList = newList || [];\n    for (var i = 0; i < lastIdentifiers.length; i++) {\n      var identifier = lastIdentifiers[i];\n      var index = getIndexByIdentifier(identifier);\n      stylesInDOM[index].references--;\n    }\n    var newLastIdentifiers = modulesToDom(newList, options);\n    for (var _i = 0; _i < lastIdentifiers.length; _i++) {\n      var _identifier = lastIdentifiers[_i];\n      var _index = getIndexByIdentifier(_identifier);\n      if (stylesInDOM[_index].references === 0) {\n        stylesInDOM[_index].updater();\n        stylesInDOM.splice(_index, 1);\n      }\n    }\n    lastIdentifiers = newLastIdentifiers;\n  };\n};\n\n//# sourceURL=webpack://to-do-list/./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js?\n}");

/***/ },

/***/ "./node_modules/style-loader/dist/runtime/insertBySelector.js"
/*!********************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/insertBySelector.js ***!
  \********************************************************************/
(module) {

eval("{\n\nvar memo = {};\n\n/* istanbul ignore next  */\nfunction getTarget(target) {\n  if (typeof memo[target] === \"undefined\") {\n    var styleTarget = document.querySelector(target);\n\n    // Special case to return head of iframe instead of iframe itself\n    if (window.HTMLIFrameElement && styleTarget instanceof window.HTMLIFrameElement) {\n      try {\n        // This will throw an exception if access to iframe is blocked\n        // due to cross-origin restrictions\n        styleTarget = styleTarget.contentDocument.head;\n      } catch (e) {\n        // istanbul ignore next\n        styleTarget = null;\n      }\n    }\n    memo[target] = styleTarget;\n  }\n  return memo[target];\n}\n\n/* istanbul ignore next  */\nfunction insertBySelector(insert, style) {\n  var target = getTarget(insert);\n  if (!target) {\n    throw new Error(\"Couldn't find a style target. This probably means that the value for the 'insert' parameter is invalid.\");\n  }\n  target.appendChild(style);\n}\nmodule.exports = insertBySelector;\n\n//# sourceURL=webpack://to-do-list/./node_modules/style-loader/dist/runtime/insertBySelector.js?\n}");

/***/ },

/***/ "./node_modules/style-loader/dist/runtime/insertStyleElement.js"
/*!**********************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/insertStyleElement.js ***!
  \**********************************************************************/
(module) {

eval("{\n\n/* istanbul ignore next  */\nfunction insertStyleElement(options) {\n  var element = document.createElement(\"style\");\n  options.setAttributes(element, options.attributes);\n  options.insert(element, options.options);\n  return element;\n}\nmodule.exports = insertStyleElement;\n\n//# sourceURL=webpack://to-do-list/./node_modules/style-loader/dist/runtime/insertStyleElement.js?\n}");

/***/ },

/***/ "./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js"
/*!**********************************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js ***!
  \**********************************************************************************/
(module, __unused_webpack_exports, __webpack_require__) {

eval("{\n\n/* istanbul ignore next  */\nfunction setAttributesWithoutAttributes(styleElement) {\n  var nonce =  true ? __webpack_require__.nc : 0;\n  if (nonce) {\n    styleElement.setAttribute(\"nonce\", nonce);\n  }\n}\nmodule.exports = setAttributesWithoutAttributes;\n\n//# sourceURL=webpack://to-do-list/./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js?\n}");

/***/ },

/***/ "./node_modules/style-loader/dist/runtime/styleDomAPI.js"
/*!***************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/styleDomAPI.js ***!
  \***************************************************************/
(module) {

eval("{\n\n/* istanbul ignore next  */\nfunction apply(styleElement, options, obj) {\n  var css = \"\";\n  if (obj.supports) {\n    css += \"@supports (\".concat(obj.supports, \") {\");\n  }\n  if (obj.media) {\n    css += \"@media \".concat(obj.media, \" {\");\n  }\n  var needLayer = typeof obj.layer !== \"undefined\";\n  if (needLayer) {\n    css += \"@layer\".concat(obj.layer.length > 0 ? \" \".concat(obj.layer) : \"\", \" {\");\n  }\n  css += obj.css;\n  if (needLayer) {\n    css += \"}\";\n  }\n  if (obj.media) {\n    css += \"}\";\n  }\n  if (obj.supports) {\n    css += \"}\";\n  }\n  var sourceMap = obj.sourceMap;\n  if (sourceMap && typeof btoa !== \"undefined\") {\n    css += \"\\n/*# sourceMappingURL=data:application/json;base64,\".concat(btoa(unescape(encodeURIComponent(JSON.stringify(sourceMap)))), \" */\");\n  }\n\n  // For old IE\n  /* istanbul ignore if  */\n  options.styleTagTransform(css, styleElement, options.options);\n}\nfunction removeStyleElement(styleElement) {\n  // istanbul ignore if\n  if (styleElement.parentNode === null) {\n    return false;\n  }\n  styleElement.parentNode.removeChild(styleElement);\n}\n\n/* istanbul ignore next  */\nfunction domAPI(options) {\n  if (typeof document === \"undefined\") {\n    return {\n      update: function update() {},\n      remove: function remove() {}\n    };\n  }\n  var styleElement = options.insertStyleElement(options);\n  return {\n    update: function update(obj) {\n      apply(styleElement, options, obj);\n    },\n    remove: function remove() {\n      removeStyleElement(styleElement);\n    }\n  };\n}\nmodule.exports = domAPI;\n\n//# sourceURL=webpack://to-do-list/./node_modules/style-loader/dist/runtime/styleDomAPI.js?\n}");

/***/ },

/***/ "./node_modules/style-loader/dist/runtime/styleTagTransform.js"
/*!*********************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/styleTagTransform.js ***!
  \*********************************************************************/
(module) {

eval("{\n\n/* istanbul ignore next  */\nfunction styleTagTransform(css, styleElement) {\n  if (styleElement.styleSheet) {\n    styleElement.styleSheet.cssText = css;\n  } else {\n    while (styleElement.firstChild) {\n      styleElement.removeChild(styleElement.firstChild);\n    }\n    styleElement.appendChild(document.createTextNode(css));\n  }\n}\nmodule.exports = styleTagTransform;\n\n//# sourceURL=webpack://to-do-list/./node_modules/style-loader/dist/runtime/styleTagTransform.js?\n}");

/***/ },

/***/ "./src/dom.js"
/*!********************!*\
  !*** ./src/dom.js ***!
  \********************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   renderProjectTodos: () => (/* binding */ renderProjectTodos),\n/* harmony export */   renderProjects: () => (/* binding */ renderProjects),\n/* harmony export */   renderTodos: () => (/* binding */ renderTodos)\n/* harmony export */ });\n/* harmony import */ var _state_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./state.js */ \"./src/state.js\");\n/* harmony import */ var _storage_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./storage.js */ \"./src/storage.js\");\n\n\n\n\nconst newToDo = document.getElementById(\"new-todo\");\nnewToDo.addEventListener(\"click\", () => {\n    openAddTodoModal();\n})\n\nconst newProject = document.getElementById(\"new-project\");\nnewProject.addEventListener(\"click\", () => {\n    openAddProjectModal();\n});\n\n\nconst newProjectTodo = document.getElementById(\"new-project-todo\");\nnewProjectTodo.addEventListener(\"click\", () => {\n    const dropdown = document.querySelector(\"#projects-dropdown-menu select\");\n      const currentProjectId = dropdown.value;\n    openAddProjectTodoModal(currentProjectId);\n    });\n\n\n    const resetButton = document.getElementById(\"reset-all\");\n    resetButton.addEventListener(\"click\", () => {\n      (0,_state_js__WEBPACK_IMPORTED_MODULE_0__.resetAll)();\n      (0,_storage_js__WEBPACK_IMPORTED_MODULE_1__.saveToStorage)();\n      renderTodos();\n      renderProjects();\n    });\n\n\n\n\n\nfunction renderTodos(){\n\n    const todos = (0,_state_js__WEBPACK_IMPORTED_MODULE_0__.getAllTodos)();\n    const toDoList = document.getElementById(\"todo-list\");\n    toDoList.innerHTML = \"\";\n\n    todos.forEach(todo => {\n        const wrapper = document.createElement(\"div\")\n\n        \n       const title = document.createElement(\"p\")\n       title.textContent = `${todo.title}`\n       wrapper.appendChild(title)\n\n       const description = document.createElement(\"p\")\n       description.textContent = `${todo.description}`\n       wrapper.appendChild(description)\n\n       const dueDate = document.createElement(\"p\")\n       dueDate.textContent = `Due by: ${todo.dueDate}`\n       wrapper.appendChild(dueDate)\n\n       const priority = document.createElement(\"p\")\n       priority.textContent = `Priority level: ${todo.priority}`\n       wrapper.appendChild(priority)\n\n       const deleteButton = document.createElement(\"button\")\n       deleteButton.textContent = \"Delete\"\n       deleteButton.addEventListener('click', () => {\n            ;(0,_state_js__WEBPACK_IMPORTED_MODULE_0__.deleteTodo)(todo.id);\n            (0,_storage_js__WEBPACK_IMPORTED_MODULE_1__.saveToStorage)();\n            renderTodos();\n        });\n        wrapper.appendChild(deleteButton);\n\n        toDoList.appendChild(wrapper)\n      });\n\n\n}\n\n\nfunction openAddTodoModal(){\n\n\n    const popup = document.createElement(\"div\")\n\n    const titleInput = document.createElement(\"input\");\n    titleInput.type = \"text\";\n    titleInput.placeholder = \"Title\";\n    popup.appendChild(titleInput);\n\n    const descriptionInput = document.createElement(\"input\");\n    descriptionInput.type = \"text\";\n    descriptionInput.placeholder = \"Description\"\n    popup.appendChild(descriptionInput);\n\n    const dueDateInput = document.createElement(\"input\");\n    dueDateInput.type = \"date\";\n    popup.appendChild(dueDateInput);\n\n    const priorityInput = document.createElement(\"select\");\n    popup.appendChild(priorityInput);\n\n    const lowPriority = document.createElement(\"option\");\n    priorityInput.appendChild(lowPriority);\n    lowPriority.value = \"low\";\n    lowPriority.textContent = \"Low\";\n\n    const mediumPriority = document.createElement(\"option\");\n    priorityInput.appendChild(mediumPriority);\n    mediumPriority.value = \"medium\";\n    mediumPriority.textContent = \"Medium\";\n\n    const highPriority = document.createElement(\"option\");\n    priorityInput.appendChild(highPriority);\n    highPriority.value = \"high\";\n    highPriority.textContent = \"High\";\n\n    const sumbitButton = document.createElement(\"button\");\n    sumbitButton.textContent = \"Submit\"\n    popup.appendChild(sumbitButton);\n\n    sumbitButton.addEventListener(\"click\", () => {\n\n        const titleValue = titleInput.value;\n        const descriptionValue = descriptionInput.value;\n        const dueDateValue = dueDateInput.value;\n        const priorityValue = priorityInput.value;\n\n        \n        (0,_state_js__WEBPACK_IMPORTED_MODULE_0__.addTodo)(titleValue, descriptionValue, dueDateValue, priorityValue, null);\n        (0,_storage_js__WEBPACK_IMPORTED_MODULE_1__.saveToStorage)();\n        renderTodos();\n        popupContainer.innerHTML = \"\";\n    })\n\n    const popupContainer = document.getElementById(\"popup-container\")\n    popupContainer.innerHTML = \"\"\n    popupContainer.appendChild(popup);\n    \n}\n\n\nfunction renderProjectTodos(projectId) {\n\n    const projectTodos = (0,_state_js__WEBPACK_IMPORTED_MODULE_0__.getTodosByProject)(projectId);\n    const projectTodoList = document.getElementById(\"project-todo-list\");\n    projectTodoList.innerHTML = \"\";\n\n    projectTodos.forEach(todo => {\n        const wrapper = document.createElement(\"div\")\n\n        \n       const title = document.createElement(\"p\")\n       title.textContent = `${todo.title}`\n       wrapper.appendChild(title)\n\n       const description = document.createElement(\"p\")\n       description.textContent = `${todo.description}`\n       wrapper.appendChild(description)\n\n       const dueDate = document.createElement(\"p\")\n       dueDate.textContent = `Due by: ${todo.dueDate}`\n       wrapper.appendChild(dueDate)\n\n       const priority = document.createElement(\"p\")\n       priority.textContent = `Priority level: ${todo.priority}`\n       wrapper.appendChild(priority)\n\n       const deleteButton = document.createElement(\"button\")\n       deleteButton.textContent = \"Delete\"\n       deleteButton.addEventListener('click', () => {\n            ;(0,_state_js__WEBPACK_IMPORTED_MODULE_0__.deleteTodo)(todo.id);\n            (0,_storage_js__WEBPACK_IMPORTED_MODULE_1__.saveToStorage)();\n            renderProjectTodos(projectId);\n        });\n        wrapper.appendChild(deleteButton);\n\n        projectTodoList.appendChild(wrapper)\n      });\n\n  }\n\n\nfunction renderProjects(){\n    const projects = (0,_state_js__WEBPACK_IMPORTED_MODULE_0__.getAllProjects)();\n\n    const currentProjectName = document.getElementById(\"current-project-name\")\n    const projectDropDown = document.getElementById(\"projects-dropdown-menu\")\n    const projectToDoList = document.getElementById(\"project-todo-list\")\n\n    projectDropDown.innerHTML = \"\";\n\n\n    if (projects.length === 0){\n\n        currentProjectName.textContent = \"No Projects Created/Selected.\";\n        projectToDoList.innerHTML = \"\";\n\n    } else {\n\n        \n        renderProjectTodos(projects[0].id);\n\n        currentProjectName.textContent = `${projects[0].name}'s To Do List`;\n\n        const dropdownSelector = document.createElement(\"select\")\n        projectDropDown.appendChild(dropdownSelector)\n\n        dropdownSelector.addEventListener('change', () => {\n            renderProjectTodos(dropdownSelector.value);\n            const selectedProject = projects.find(project => project.id === dropdownSelector.value);\n            currentProjectName.textContent = `${selectedProject.name}'s To Do List`;\n          });\n\n        projects.forEach(project => {\n            const projectOption = document.createElement(\"option\");\n            dropdownSelector.appendChild(projectOption)\n            projectOption.value = project.id;\n            projectOption.textContent = project.name;\n        })\n    }\n\n\n}\n\nfunction openAddProjectModal(){\n\n\n\n    const popup = document.createElement(\"div\")\n\n    const nameInput = document.createElement(\"input\");\n    nameInput.type = \"text\";\n    nameInput.placeholder = \"Project Name\";\n    popup.appendChild(nameInput);\n\n    const sumbitButton = document.createElement(\"button\");\n    sumbitButton.textContent = \"Submit\"\n    popup.appendChild(sumbitButton);\n\n    sumbitButton.addEventListener(\"click\", () => {\n\n        const nameValue = nameInput.value;\n\n        \n        (0,_state_js__WEBPACK_IMPORTED_MODULE_0__.addProject)(nameValue);\n        (0,_storage_js__WEBPACK_IMPORTED_MODULE_1__.saveToStorage)();\n        renderProjects();\n        popupContainer.innerHTML = \"\";\n    })\n\n    const popupContainer = document.getElementById(\"popup-container\")\n    popupContainer.innerHTML = \"\"\n    popupContainer.appendChild(popup);\n}\n\nfunction openAddProjectTodoModal(projectId){\n\n\n\n\n    const popup = document.createElement(\"div\")\n\n    const titleInput = document.createElement(\"input\");\n    titleInput.type = \"text\";\n    titleInput.placeholder = \"Title\";\n    popup.appendChild(titleInput);\n\n    const descriptionInput = document.createElement(\"input\");\n    descriptionInput.type = \"text\";\n    descriptionInput.placeholder = \"Description\"\n    popup.appendChild(descriptionInput);\n\n    const dueDateInput = document.createElement(\"input\");\n    dueDateInput.type = \"date\";\n    popup.appendChild(dueDateInput);\n\n    const priorityInput = document.createElement(\"select\");\n    popup.appendChild(priorityInput);\n\n    const lowPriority = document.createElement(\"option\");\n    priorityInput.appendChild(lowPriority);\n    lowPriority.value = \"low\";\n    lowPriority.textContent = \"Low\";\n\n    const mediumPriority = document.createElement(\"option\");\n    priorityInput.appendChild(mediumPriority);\n    mediumPriority.value = \"medium\";\n    mediumPriority.textContent = \"Medium\";\n\n    const highPriority = document.createElement(\"option\");\n    priorityInput.appendChild(highPriority);\n    highPriority.value = \"high\";\n    highPriority.textContent = \"High\";\n\n    const sumbitButton = document.createElement(\"button\");\n    sumbitButton.textContent = \"Submit\"\n    popup.appendChild(sumbitButton);\n\n    sumbitButton.addEventListener(\"click\", () => {\n\n        const titleValue = titleInput.value;\n        const descriptionValue = descriptionInput.value;\n        const dueDateValue = dueDateInput.value;\n        const priorityValue = priorityInput.value;\n\n        \n        (0,_state_js__WEBPACK_IMPORTED_MODULE_0__.addTodo)(titleValue, descriptionValue, dueDateValue, priorityValue, projectId);\n        (0,_storage_js__WEBPACK_IMPORTED_MODULE_1__.saveToStorage)();\n        renderProjectTodos(projectId);\n        popupContainer.innerHTML = \"\";\n    })\n\n    const popupContainer = document.getElementById(\"popup-container\")\n    popupContainer.innerHTML = \"\"\n    popupContainer.appendChild(popup);\n    \n}\n\n\n\n//# sourceURL=webpack://to-do-list/./src/dom.js?\n}");

/***/ },

/***/ "./src/index.js"
/*!**********************!*\
  !*** ./src/index.js ***!
  \**********************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var _storage_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./storage.js */ \"./src/storage.js\");\n/* harmony import */ var _state_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./state.js */ \"./src/state.js\");\n/* harmony import */ var _dom_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./dom.js */ \"./src/dom.js\");\n/* harmony import */ var _styles_css__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./styles.css */ \"./src/styles.css\");\n\n\n\n\n\nconst { todos, projects } = (0,_storage_js__WEBPACK_IMPORTED_MODULE_0__.loadFromStorage)();\n(0,_state_js__WEBPACK_IMPORTED_MODULE_1__.loadState)(todos, projects);\n\n(0,_dom_js__WEBPACK_IMPORTED_MODULE_2__.renderTodos)();\n(0,_dom_js__WEBPACK_IMPORTED_MODULE_2__.renderProjects)();\n\n//# sourceURL=webpack://to-do-list/./src/index.js?\n}");

/***/ },

/***/ "./src/project.js"
/*!************************!*\
  !*** ./src/project.js ***!
  \************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\nfunction createProject(name) {\n    const id = crypto.randomUUID();\n    return { name, id };\n  }\n  \n  /* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (createProject);\n\n//# sourceURL=webpack://to-do-list/./src/project.js?\n}");

/***/ },

/***/ "./src/state.js"
/*!**********************!*\
  !*** ./src/state.js ***!
  \**********************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   addProject: () => (/* binding */ addProject),\n/* harmony export */   addTodo: () => (/* binding */ addTodo),\n/* harmony export */   deleteProject: () => (/* binding */ deleteProject),\n/* harmony export */   deleteTodo: () => (/* binding */ deleteTodo),\n/* harmony export */   getAllProjects: () => (/* binding */ getAllProjects),\n/* harmony export */   getAllTodos: () => (/* binding */ getAllTodos),\n/* harmony export */   getTodosByProject: () => (/* binding */ getTodosByProject),\n/* harmony export */   getUnassignedTodos: () => (/* binding */ getUnassignedTodos),\n/* harmony export */   loadState: () => (/* binding */ loadState),\n/* harmony export */   resetAll: () => (/* binding */ resetAll)\n/* harmony export */ });\n/* harmony import */ var _project_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./project.js */ \"./src/project.js\");\n/* harmony import */ var _todo_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./todo.js */ \"./src/todo.js\");\n\n\n\nlet todos = [];\nlet projects = [];\n  \n  function getAllTodos() {\n    return todos;\n  }\n  \n  function getTodosByProject(projectId) {\n    return todos.filter(todo => todo.projectId === projectId);\n  }\n  \n  function getUnassignedTodos() {\n    return todos.filter(todo => todo.projectId === null);\n  }\n  \n  function getAllProjects() {\n    return projects;\n  }\n\n  function deleteTodo(todoId){\n    todos = todos.filter(todo => todo.id !== todoId);\n  }\n\n  function deleteProject(projectId){\n    todos = todos.filter(todo => todo.projectId !== projectId);\n    projects = projects.filter(project => project.id !== projectId)\n  }\n\n  function addProject(name){\n    projects.push((0,_project_js__WEBPACK_IMPORTED_MODULE_0__[\"default\"])(name))\n  }\n\n  function addTodo(title, description, dueDate, priority, projectId){\n    todos.push((0,_todo_js__WEBPACK_IMPORTED_MODULE_1__[\"default\"])(title, description, dueDate, priority, projectId))\n  }\n\n  function loadState(loadedTodos, loadedProjects){\n    todos = loadedTodos\n    projects = loadedProjects\n  }\n\n  function resetAll(){\n    todos = [];\n    projects = [];\n  }\n\n  \n\n//# sourceURL=webpack://to-do-list/./src/state.js?\n}");

/***/ },

/***/ "./src/storage.js"
/*!************************!*\
  !*** ./src/storage.js ***!
  \************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   loadFromStorage: () => (/* binding */ loadFromStorage),\n/* harmony export */   saveToStorage: () => (/* binding */ saveToStorage)\n/* harmony export */ });\n/* harmony import */ var _state_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./state.js */ \"./src/state.js\");\n\n\n\nfunction saveToStorage() {\n    const todos = (0,_state_js__WEBPACK_IMPORTED_MODULE_0__.getAllTodos)();\n    const projects = (0,_state_js__WEBPACK_IMPORTED_MODULE_0__.getAllProjects)();\n  \n    localStorage.setItem('todos', JSON.stringify(todos));\n    localStorage.setItem('projects', JSON.stringify(projects));\n  }\n\n\n  function loadFromStorage() {\n    const todosString = localStorage.getItem('todos');\n    const projectsString = localStorage.getItem('projects');\n\n\n    const todos = todosString ? JSON.parse(todosString) : [];\n    const projects = projectsString ? JSON.parse(projectsString) : [];\n\n        return { todos, projects };\n        \n  }\n\n  \n\n//# sourceURL=webpack://to-do-list/./src/storage.js?\n}");

/***/ },

/***/ "./src/todo.js"
/*!*********************!*\
  !*** ./src/todo.js ***!
  \*********************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n\n\nfunction createToDo(title, description, dueDate, priority, projectId){\n\n    const id = crypto.randomUUID();\n    \n\n\n    return {title, description, dueDate, priority, id, projectId}\n    \n}\n\n\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (createToDo);\n\n//# sourceURL=webpack://to-do-list/./src/todo.js?\n}");

/***/ }

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	var __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		var cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
/******/ 			id: moduleId,
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		if (!(moduleId in __webpack_modules__)) {
/******/ 			delete __webpack_module_cache__[moduleId];
/******/ 			var e = new Error("Cannot find module '" + moduleId + "'");
/******/ 			e.code = 'MODULE_NOT_FOUND';
/******/ 			throw e;
/******/ 		}
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/compat get default export */
/******/ 	(() => {
/******/ 		// getDefaultExport function for compatibility with non-harmony modules
/******/ 		__webpack_require__.n = (module) => {
/******/ 			var getter = module && module.__esModule ?
/******/ 				() => (module['default']) :
/******/ 				() => (module);
/******/ 			__webpack_require__.d(getter, { a: getter });
/******/ 			return getter;
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/define property getters */
/******/ 	(() => {
/******/ 		// define getter functions for harmony exports
/******/ 		__webpack_require__.d = (exports, definition) => {
/******/ 			for(var key in definition) {
/******/ 				if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 					Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 				}
/******/ 			}
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	(() => {
/******/ 		__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop))
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	(() => {
/******/ 		// define __esModule on exports
/******/ 		__webpack_require__.r = (exports) => {
/******/ 			if(typeof Symbol !== 'undefined' && Symbol.toStringTag) {
/******/ 				Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 			}
/******/ 			Object.defineProperty(exports, '__esModule', { value: true });
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/nonce */
/******/ 	(() => {
/******/ 		__webpack_require__.nc = undefined;
/******/ 	})();
/******/ 	
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module can't be inlined because the eval devtool is used.
/******/ 	var __webpack_exports__ = __webpack_require__("./src/index.js");
/******/ 	
/******/ })()
;