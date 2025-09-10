import React from 'react'

const Login = () => {
    return (



        <div class="bg-[#fce3fe] flex items-center justify-center min-h-screen">

            <div class="w-full max-w-md bg-white p-8 rounded-2xl shadow-lg">
                <h2 class="text-3xl font-bold text-center text-gray-800 mb-6">Login to Your Account</h2>

                <form class="space-y-5">
                    <div>
                        <label class="block text-gray-600 mb-1" for="email">Email</label>
                        <input type="email" id="email" placeholder="Enter your email"
                            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
                    </div>

                    <div>
                        <label class="block text-gray-600 mb-1" for="password">Password</label>
                        <input type="password" id="password" placeholder="Enter your password"
                            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
                    </div>

                    <div class="flex items-center justify-between">
                        <label class="flex items-center text-sm text-gray-600">
                            <input type="checkbox" class="mr-2" /> Remember me
                        </label>
                        <a href="#" class="text-sm text-blue-600 hover:underline">Forgot password?</a>
                    </div>

                    <button type="submit"
                        class="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition duration-200">
                        Sign In
                    </button>
                </form>

                <p class="mt-6 text-sm text-center text-gray-600">
                    Don't have an account?
                    <a href="#" class="text-blue-600 hover:underline">Sign up</a>
                </p>
            </div>



        </div>
    )
}

export default Login
