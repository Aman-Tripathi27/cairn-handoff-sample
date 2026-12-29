/** Records in the shared notebook. The address is made up, so nothing leaves your computer by accident. */
const server = process.env.FIELD_NOTES_SERVER ?? "https://notebook.example.invalid";

export async function readAll(collection) {
  const response = await fetch(`${server}/${collection}`);
  if (!response.ok) throw new Error(`The shared notebook answered ${response.status}.`);
  return response.json();
}

export async function add(collection, record) {
  const response = await fetch(`${server}/${collection}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(record),
  });
  if (!response.ok) throw new Error(`The shared notebook answered ${response.status}.`);
  return record;
}
