import { neon } from "@neondatabase/serverless";

export default async function ContactList() {
  const sql = neon(process.env.DATABASE_URL!);

  // 🧠 Fetch all rows from your database table
  const contacts = await sql`SELECT * FROM contact_form ORDER BY id DESC`;

  return (
    <div className="min-h-screen bg-gray-100 p-10 flex flex-col items-center">
      <h1 className="text-3xl font-bold text-gray-800 mb-8">All Submitted Contacts</h1>

      <div className="bg-white shadow-md rounded-xl p-6 w-full max-w-4xl">
        {contacts.length === 0 ? (
          <p className="text-gray-500 text-center">No records found.</p>
        ) : (
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-gray-200 text-left">
                <th className="p-3">#</th>
                <th className="p-3">Name</th>
                <th className="p-3">Email</th>
                <th className="p-3">Phone</th>
                <th className="p-3">Subject</th>
                <th className="p-3">Message</th>
              </tr>
            </thead>
            <tbody>
              {contacts.map((contact: any) => (
                <tr key={contact.id} className="border-b hover:bg-gray-50">
                  <td className="p-3 text-gray-700">{contact.id}</td>
                  <td className="p-3 font-medium text-gray-800">{contact.name}</td>
                  <td className="p-3 text-gray-600">{contact.email}</td>
                  <td className="p-3 text-gray-600">{contact.phone}</td>
                  <td className="p-3 text-gray-600">{contact.subject}</td>
                  <td className="p-3 text-gray-600">{contact.message}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
