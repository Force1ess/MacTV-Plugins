"use strict";
var plugin = (() => {
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // src/mactv.ts
  var mactv_exports = {};
  __export(mactv_exports, {
    handle: () => handle
  });

  // src/core.ts
  var NATIVE_GAMES_SERVICE = "macnativegames";
  async function listNativeGames(host2, action, input = {}) {
    if (action !== "browse" && action !== "search") {
      throw Error("Unsupported MacNativeGames action");
    }
    const query = typeof input.query === "string" ? input.query.trim().slice(0, 200) : "";
    const page = typeof input.page === "string" && /^[0-9]{1,6}$/.test(input.page) ? input.page : "0";
    return host2.library(NATIVE_GAMES_SERVICE, { query, page });
  }

  // src/mactv.ts
  async function handle(action, input = {}) {
    return listNativeGames(host, action, input);
  }
  return __toCommonJS(mactv_exports);
})();
