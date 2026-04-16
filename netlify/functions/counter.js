import { getStore } from "@netlify/blobs";

export default async () => {
  try {
    const store = getStore({ name: "site-data", consistency: "strong" });

    const currentValue = await store.get("visits", { type: "json" });
    const currentCount =
      currentValue && typeof currentValue.count === "number"
        ? currentValue.count
        : 0;

    const nextCount = currentCount + 1;

    await store.setJSON("visits", {
      count: nextCount,
      updatedAt: new Date().toISOString(),
    });

    return new Response(
      JSON.stringify({
        ok: true,
        count: nextCount,
      }),
      {
        status: 200,
        headers: {
          "content-type": "application/json; charset=utf-8",
          "cache-control": "no-store",
        },
      }
    );
  } catch (error) {
    return new Response(
      JSON.stringify({
        ok: false,
        error: "counter_failed",
      }),
      {
        status: 500,
        headers: {
          "content-type": "application/json; charset=utf-8",
          "cache-control": "no-store",
        },
      }
    );
  }
};