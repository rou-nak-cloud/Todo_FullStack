const ErrorModal = ({ errorText }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-start justify-end bg-black/50 backdrop-blur-sm p-4">
      <div className="w-full max-w-lg rounded-xl bg-white p-6 shadow-lg overflow-hidden">
        <div className="space-y-2">
          <h2 className="text-xl font-semibold text-red-600 ">
            Error while adding Todo,
            <p className="font-semibold text-2xl ml-1 text-amber-700 overflow-scroll scrollbar-none">
              {errorText}
            </p>
          </h2>
        </div>
      </div>
    </div>
  );
};
export default ErrorModal;
