const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:8000";

export const api = {
  async health() {
    try {
      const response = await fetch(`${API_BASE_URL}/health`);
      if (!response.ok) throw new Error("Backend not healthy");
      return await response.json();
    } catch (e) {
      console.error(e);
      return { status: "error" };
    }
  },

  async predict(record) {
    const response = await fetch(`${API_BASE_URL}/predict`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(record),
    });
    if (!response.ok) throw new Error("Failed to predict");
    return response.json();
  },

  async batchPredict(records) {
    const response = await fetch(`${API_BASE_URL}/batch/predict`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(records),
    });
    if (!response.ok) throw new Error("Failed to batch predict");
    return response.json();
  },

  async portfolioMetrics(records) {
    const response = await fetch(`${API_BASE_URL}/portfolio/metrics`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(records),
    });
    if (!response.ok) throw new Error("Failed to calculate portfolio metrics");
    return response.json();
  },

  async stressTest(records, scenarios) {
    const response = await fetch(`${API_BASE_URL}/stress-test`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ clientes: records, cenarios: scenarios }),
    });
    if (!response.ok) throw new Error("Failed to run stress test");
    return response.json();
  },
};
