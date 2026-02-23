export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-purple-300 via-pink-200 to-purple-400 flex items-center justify-center p-6">

      <div className="bg-white/95 backdrop-blur-lg rounded-3xl shadow-2xl overflow-hidden max-w-6xl w-full flex flex-col md:flex-row">

        {/* Imagen con texto */}
        <div className="relative w-full md:w-1/2 h-80 md:h-auto">

          <img
            src="/astronauta.jpg"
            alt="Astronauta"
            className="w-full h-full object-cover"
          />

          <div className="absolute inset-0 bg-black/30"></div>

          {/* Texto arriba izquierda */}
          <div className="absolute top-5 left-5 text-white font-semibold text-lg">
            Astro
          </div>

          {/* Texto abajo izquierda */}
          <div className="absolute bottom-6 left-6 text-white max-w-xs">
            <h3 className="text-xl md:text-2xl font-bold leading-tight">
              Exploring new frontiers,
              <br />
              one step at a time
            </h3>
          </div>
        </div>

        {/* Formulario */}
        <div className="w-full md:w-1/2 p-8 md:p-14">

          <div className="flex flex-col md:flex-row md:justify-between md:items-center mb-8 gap-2">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
              Create Account
            </h2>
            <span className="text-sm text-gray-500 hover:text-purple-600 cursor-pointer">
              Already a member? Sign in
            </span>
          </div>

          <div className="space-y-5">

            {/* Google Button */}
            <button className="w-full py-3 rounded-full text-white font-medium bg-gradient-to-r from-purple-600 to-purple-900 hover:opacity-90 transition shadow-md flex items-center justify-center gap-3">
              <img
                src="/google.svg"
                alt="Google"
                className="w-5 h-5"
              />
              Sign up with Google
            </button>

            {/* Facebook Button */}
            <button className="w-full py-3 rounded-full bg-gray-200 text-gray-700 font-medium hover:bg-gray-300 transition flex items-center justify-center gap-3">
              <img
                src="/facebook.png"
                alt="Facebook"
                className="w-5 h-5"
              />
              Sign up with Facebook
            </button>

            <div className="text-center text-sm text-gray-400">
              Or sign up using your email address
            </div>

            <input
              type="text"
              placeholder="Name"
              className="w-full px-5 py-3 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-400"
            />

            <input
              type="email"
              placeholder="Email or Phone no."
              className="w-full px-5 py-3 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-400"
            />

            <input
              type="text"
              placeholder="Username"
              className="w-full px-5 py-3 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-400"
            />

            <input
              type="password"
              placeholder="Password"
              className="w-full px-5 py-3 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-400"
            />

            <div className="flex items-center text-sm text-gray-500">
              <input
                type="checkbox"
                className="mr-2 accent-purple-600"
              />
              <span>I agree to all terms and Privacy Policy</span>
            </div>

            <button className="w-full py-3 rounded-full text-white font-semibold bg-purple-900 hover:bg-purple-800 transition shadow-md">
              Sign up
            </button>

            <div className="text-center text-sm text-gray-500">
              Already have an account?
              <span className="text-purple-600 font-semibold ml-1 cursor-pointer hover:underline">
                Log in
              </span>
            </div>

          </div>

        </div>
      </div>

    </main>
  );
}