import { neon } from "@neondatabase/serverless";

export default function ContactForm() {
  // ✅ Define server action inline
  async function handleSubmit(formData: FormData) {
    "use server";

    const name = formData.get("name") as string;
    const email = formData.get("email") as string;
    const phone = formData.get("phone") as string;
    const subject = formData.get("subject") as string;
    const message = formData.get("message") as string;

    // ✅ Save to your PostgreSQL (Neon) database
    const sql = neon(process.env.DATABASE_URL!);
    await sql`
      INSERT INTO contact_form (name, email, phone, subject, message)
      VALUES (${name}, ${email}, ${phone}, ${subject}, ${message})
    `;
  }

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100 p-6">
      <form
        action={handleSubmit}
        className="bg-white shadow-lg rounded-2xl p-8 w-full max-w-md space-y-4"
      >
        <h1 className="text-2xl font-semibold text-gray-800 text-center mb-4">
          Contact Us
        </h1>

        <input
          type="text"
          name="name"
          placeholder="Your Name"
          required
          className="w-full p-3 border rounded-md focus:ring-2 focus:ring-blue-500"
        />

        <input
          type="email"
          name="email"
          placeholder="Your Email"
          required
          className="w-full p-3 border rounded-md focus:ring-2 focus:ring-blue-500"
        />

        <input
          type="tel"
          name="phone"
          placeholder="Phone Number"
          required
          className="w-full p-3 border rounded-md focus:ring-2 focus:ring-blue-500"
        />

        <input
          type="text"
          name="subject"
          placeholder="Subject"
          required
          className="w-full p-3 border rounded-md focus:ring-2 focus:ring-blue-500"
        />

        <textarea
          name="message"
          placeholder="Your Message"
          required
          rows={4}
          className="w-full p-3 border rounded-md focus:ring-2 focus:ring-blue-500"
        ></textarea>

        <button
          type="submit"
          className="w-full bg-blue-600 text-white font-semibold py-3 rounded-md hover:bg-blue-700 transition"
        >
          Submit
        </button>
      </form>
    </div>
  );
}
