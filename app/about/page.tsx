export default function AboutPage() {
  return (
    <main className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="bg-white rounded-lg shadow-md p-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-6">About TodoApp</h1>
          
          <div className="prose prose-lg max-w-none">
            <p className="text-gray-600 mb-4">
              TodoApp is a modern, full-stack task management application built with cutting-edge technologies.
            </p>
            
            <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Features</h2>
            <ul className="list-disc list-inside text-gray-600 space-y-2">
              <li>✅ Secure authentication with Clerk</li>
              <li>🚀 Blazing fast performance with Next.js 16</li>
              <li>💾 PostgreSQL database hosted on Neon</li>
              <li>🔒 Type-safe with TypeScript and Prisma</li>
              <li>📱 Fully responsive design</li>
              <li>🎨 Beautiful UI with Tailwind CSS</li>
              <li>🔄 Real-time updates with Server Actions</li>
            </ul>
            
            <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Tech Stack</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-gray-600">
              <div className="bg-gray-50 p-4 rounded-lg">
                <strong className="text-gray-900">Frontend:</strong>
                <p>Next.js 16, React, TypeScript, Tailwind CSS</p>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg">
                <strong className="text-gray-900">Backend:</strong>
                <p>Next.js API Routes, Server Actions</p>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg">
                <strong className="text-gray-900">Database:</strong>
                <p>PostgreSQL (Neon), Prisma ORM</p>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg">
                <strong className="text-gray-900">Auth:</strong>
                <p>Clerk Authentication</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}