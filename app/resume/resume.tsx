export default function Page() {
  return (
    <main className="w-full min-h-screen flex items-center justify-center bg-[#0f172a] p-6">

      {/* CARD */}
      <div className="bg-white border-4 border-black shadow-[8px_8px_0px_#000] rounded-2xl p-6 max-w-2xl w-full">

        {/* TITLE */}
        <h1 className="text-center text-2xl font-black mb-4">
          Bunao_CV
        </h1>

        {/* IMAGE PREVIEW OF RESUME */}
        <div className="border-4 border-black rounded-xl overflow-hidden">
          <img
            src="/images/Bunao_CV.png"
            alt="Bunao CV"
            className="w-full object-cover"
          />
        </div>

        {/* DOWNLOAD BUTTON */}
        <div className="mt-6 flex justify-center">
          <a
            href="/file/Bunao_CV.pdf"
            download="Bunao_CV.pdf"
            className="
              bg-yellow-400
              border-2 border-black
              px-6 py-3
              font-black
              rounded-xl
              shadow-[4px_4px_0px_#000]
              hover:translate-x-[2px]
              hover:translate-y-[2px]
              hover:shadow-none
              transition-all
            "
          >
            Download CV
          </a>
        </div>

      </div>
    </main>
  );
}