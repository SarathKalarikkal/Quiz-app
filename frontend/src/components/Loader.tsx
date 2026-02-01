const Loader = () => {
  return (
    <div className="flex items-center justify-center p-4">
      <div className="animate-spin h-8 w-8 border-4 border-blue-500 border-t-transparent rounded-full"></div>
      <span className="ml-2 text-gray-600">Loading...</span>
    </div>
  )
}

export default Loader