import { neon } from "@neondatabase/serverless";

export default function Page() {
  // ✅ Inline server action
  async function create(formData: FormData) {
    "use server"; // Mark this specific function as a server action

    const comment = formData.get("comment") as string;
    const sql = neon(process.env.DATABASE_URL!);
    await sql`INSERT INTO comments (comment) VALUES (${comment})`;
  }

  return (
    <form action={create}>
      <input
        type="text"
        placeholder="Write a comment"
        name="comment"
        required
        className="border p-2 rounded"
      />
      <button type="submit" className="ml-2 bg-blue-500 text-white p-2 rounded">
        Submit
      </button>
    </form>
  );
}
