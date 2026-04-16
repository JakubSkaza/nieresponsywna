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

// netlify/functions/counter.js
var counter_exports = {};
__export(counter_exports, {
  default: () => counter_default
});
module.exports = __toCommonJS(counter_exports);
var import_blobs = require("@netlify/blobs");
var counter_default = async () => {
  try {
    const store = (0, import_blobs.getStore)({ name: "site-data", consistency: "strong" });
    const currentValue = await store.get("visits", { type: "json" });
    const currentCount = currentValue && typeof currentValue.count === "number" ? currentValue.count : 0;
    const nextCount = currentCount + 1;
    await store.setJSON("visits", {
      count: nextCount,
      updatedAt: (/* @__PURE__ */ new Date()).toISOString()
    });
    return new Response(
      JSON.stringify({
        ok: true,
        count: nextCount
      }),
      {
        status: 200,
        headers: {
          "content-type": "application/json; charset=utf-8",
          "cache-control": "no-store"
        }
      }
    );
  } catch (error) {
    return new Response(
      JSON.stringify({
        ok: false,
        error: "counter_failed"
      }),
      {
        status: 500,
        headers: {
          "content-type": "application/json; charset=utf-8",
          "cache-control": "no-store"
        }
      }
    );
  }
};
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsibmV0bGlmeS9mdW5jdGlvbnMvY291bnRlci5qcyJdLAogICJzb3VyY2VzQ29udGVudCI6IFsiaW1wb3J0IHsgZ2V0U3RvcmUgfSBmcm9tIFwiQG5ldGxpZnkvYmxvYnNcIjtcclxuXHJcbmV4cG9ydCBkZWZhdWx0IGFzeW5jICgpID0+IHtcclxuICB0cnkge1xyXG4gICAgY29uc3Qgc3RvcmUgPSBnZXRTdG9yZSh7IG5hbWU6IFwic2l0ZS1kYXRhXCIsIGNvbnNpc3RlbmN5OiBcInN0cm9uZ1wiIH0pO1xyXG5cclxuICAgIGNvbnN0IGN1cnJlbnRWYWx1ZSA9IGF3YWl0IHN0b3JlLmdldChcInZpc2l0c1wiLCB7IHR5cGU6IFwianNvblwiIH0pO1xyXG4gICAgY29uc3QgY3VycmVudENvdW50ID1cclxuICAgICAgY3VycmVudFZhbHVlICYmIHR5cGVvZiBjdXJyZW50VmFsdWUuY291bnQgPT09IFwibnVtYmVyXCJcclxuICAgICAgICA/IGN1cnJlbnRWYWx1ZS5jb3VudFxyXG4gICAgICAgIDogMDtcclxuXHJcbiAgICBjb25zdCBuZXh0Q291bnQgPSBjdXJyZW50Q291bnQgKyAxO1xyXG5cclxuICAgIGF3YWl0IHN0b3JlLnNldEpTT04oXCJ2aXNpdHNcIiwge1xyXG4gICAgICBjb3VudDogbmV4dENvdW50LFxyXG4gICAgICB1cGRhdGVkQXQ6IG5ldyBEYXRlKCkudG9JU09TdHJpbmcoKSxcclxuICAgIH0pO1xyXG5cclxuICAgIHJldHVybiBuZXcgUmVzcG9uc2UoXHJcbiAgICAgIEpTT04uc3RyaW5naWZ5KHtcclxuICAgICAgICBvazogdHJ1ZSxcclxuICAgICAgICBjb3VudDogbmV4dENvdW50LFxyXG4gICAgICB9KSxcclxuICAgICAge1xyXG4gICAgICAgIHN0YXR1czogMjAwLFxyXG4gICAgICAgIGhlYWRlcnM6IHtcclxuICAgICAgICAgIFwiY29udGVudC10eXBlXCI6IFwiYXBwbGljYXRpb24vanNvbjsgY2hhcnNldD11dGYtOFwiLFxyXG4gICAgICAgICAgXCJjYWNoZS1jb250cm9sXCI6IFwibm8tc3RvcmVcIixcclxuICAgICAgICB9LFxyXG4gICAgICB9XHJcbiAgICApO1xyXG4gIH0gY2F0Y2ggKGVycm9yKSB7XHJcbiAgICByZXR1cm4gbmV3IFJlc3BvbnNlKFxyXG4gICAgICBKU09OLnN0cmluZ2lmeSh7XHJcbiAgICAgICAgb2s6IGZhbHNlLFxyXG4gICAgICAgIGVycm9yOiBcImNvdW50ZXJfZmFpbGVkXCIsXHJcbiAgICAgIH0pLFxyXG4gICAgICB7XHJcbiAgICAgICAgc3RhdHVzOiA1MDAsXHJcbiAgICAgICAgaGVhZGVyczoge1xyXG4gICAgICAgICAgXCJjb250ZW50LXR5cGVcIjogXCJhcHBsaWNhdGlvbi9qc29uOyBjaGFyc2V0PXV0Zi04XCIsXHJcbiAgICAgICAgICBcImNhY2hlLWNvbnRyb2xcIjogXCJuby1zdG9yZVwiLFxyXG4gICAgICAgIH0sXHJcbiAgICAgIH1cclxuICAgICk7XHJcbiAgfVxyXG59OyJdLAogICJtYXBwaW5ncyI6ICI7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUEsbUJBQXlCO0FBRXpCLElBQU8sa0JBQVEsWUFBWTtBQUN6QixNQUFJO0FBQ0YsVUFBTSxZQUFRLHVCQUFTLEVBQUUsTUFBTSxhQUFhLGFBQWEsU0FBUyxDQUFDO0FBRW5FLFVBQU0sZUFBZSxNQUFNLE1BQU0sSUFBSSxVQUFVLEVBQUUsTUFBTSxPQUFPLENBQUM7QUFDL0QsVUFBTSxlQUNKLGdCQUFnQixPQUFPLGFBQWEsVUFBVSxXQUMxQyxhQUFhLFFBQ2I7QUFFTixVQUFNLFlBQVksZUFBZTtBQUVqQyxVQUFNLE1BQU0sUUFBUSxVQUFVO0FBQUEsTUFDNUIsT0FBTztBQUFBLE1BQ1AsWUFBVyxvQkFBSSxLQUFLLEdBQUUsWUFBWTtBQUFBLElBQ3BDLENBQUM7QUFFRCxXQUFPLElBQUk7QUFBQSxNQUNULEtBQUssVUFBVTtBQUFBLFFBQ2IsSUFBSTtBQUFBLFFBQ0osT0FBTztBQUFBLE1BQ1QsQ0FBQztBQUFBLE1BQ0Q7QUFBQSxRQUNFLFFBQVE7QUFBQSxRQUNSLFNBQVM7QUFBQSxVQUNQLGdCQUFnQjtBQUFBLFVBQ2hCLGlCQUFpQjtBQUFBLFFBQ25CO0FBQUEsTUFDRjtBQUFBLElBQ0Y7QUFBQSxFQUNGLFNBQVMsT0FBTztBQUNkLFdBQU8sSUFBSTtBQUFBLE1BQ1QsS0FBSyxVQUFVO0FBQUEsUUFDYixJQUFJO0FBQUEsUUFDSixPQUFPO0FBQUEsTUFDVCxDQUFDO0FBQUEsTUFDRDtBQUFBLFFBQ0UsUUFBUTtBQUFBLFFBQ1IsU0FBUztBQUFBLFVBQ1AsZ0JBQWdCO0FBQUEsVUFDaEIsaUJBQWlCO0FBQUEsUUFDbkI7QUFBQSxNQUNGO0FBQUEsSUFDRjtBQUFBLEVBQ0Y7QUFDRjsiLAogICJuYW1lcyI6IFtdCn0K
