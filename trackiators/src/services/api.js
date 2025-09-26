export async function fetchActivities() {
  const res = await fetch("http://localhost:5000/api/activities");
  if (!res.ok) throw new Error("Failed to fetch");
  const json = await res.json();
  return json.data;
}

export async function fetchDailystate() {
  const resp = await fetch("http://localhost:5000/api/dailystats");
  if (!resp.ok) throw new Error("Failed to fetch");
  const json = await resp.json();
  console.log(json,"json")
  return json.data;
}
