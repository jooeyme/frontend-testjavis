import { useLogout } from '../hooks/useLogout'
import { getUserName } from '../utils/auth'

export default function Dashboard() {
  const logout = useLogout();
  const userName = getUserName() || 'User';

  return (
    <div className="bg-white dark:bg-gray-900 min-h-screen transition-colors duration-300 flex flex-col items-center justify-center relative isolate px-6 pt-14 lg:px-8">
      {/* Background decoration */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-80"
      >
        <div
          style={{
            clipPath:
              'polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)',
          }}
          className="relative left-[calc(50%-11rem)] aspect-1155/678 w-144.5 -translate-x-1/2 rotate-30 bg-linear-to-tr from-[#ff80b5] to-[#9089fc] dark:from-[#3b82f6] dark:to-[#8b5cf6] opacity-30 dark:opacity-20 sm:left-[calc(50%-30rem)] sm:w-288.75 transition-colors duration-300"
        />
      </div>

      <div className="mx-auto max-w-2xl text-center z-10">
        <h1 className="text-5xl font-semibold tracking-tight text-balance text-gray-900 dark:text-white sm:text-7xl">
          Selamat datang <span className="text-indigo-600 dark:text-indigo-400 capitalize">{userName}</span>!
        </h1>
        <p className="mt-8 text-lg font-medium text-pretty text-gray-500 dark:text-gray-400 sm:text-xl/8">
          Anda berhasil login.
        </p>
        <div className="mt-10 flex items-center justify-center gap-x-6">
          <button
            onClick={logout}
            className="rounded-md bg-red-600 dark:bg-red-500 px-8 py-3 text-sm font-semibold text-white shadow-xs hover:bg-red-500 dark:hover:bg-red-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600 transition-all duration-300 hover:scale-[1.05] active:scale-[0.95] cursor-pointer"
          >
            Logout
          </button>
        </div>
      </div>

      {/* Background decoration bottom */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-[calc(100%-13rem)] -z-10 transform-gpu overflow-hidden blur-3xl sm:top-[calc(100%-30rem)]"
      >
        <div
          style={{
            clipPath:
              'polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)',
          }}
          className="relative left-[calc(50%+3rem)] aspect-1155/678 w-144.5 -translate-x-1/2 bg-linear-to-tr from-[#ff80b5] to-[#9089fc] dark:from-[#3b82f6] dark:to-[#8b5cf6] opacity-30 dark:opacity-20 sm:left-[calc(50%+36rem)] sm:w-288.75 transition-colors duration-300"
        />
      </div>
    </div>
  )
}
