import { useEffect, useState } from "react";
import { Copy } from "lucide-react";

const Password = () => {
  const [password, setPassword] = useState("");
  const [length, setLength] = useState(10);
  const [copied, setCopied] = useState(false);

  const copyPassword = () => {
    navigator.clipboard.writeText(password);
    setCopied(true);

    setTimeout(() => {
      setCopied(false);
    }, 2000);
  };

  const generatePass = () => {
    let range =
      "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789~!@#$%^&*()_-+=}]{[':;?/>.<,";

    let pass = "";

    for (let i = 0; i < length; i++) {
      pass += range[Math.floor(Math.random() * range.length)];
    }

    setPassword(pass);
    setCopied(false);
  };

  useEffect(() => {
    generatePass();
  }, [length]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#8b6df6] px-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl overflow-hidden">
        {/* Heading */}
        <div className="px-6 py-5 border-b border-gray-200">
          <h1 className="text-3xl font-semibold text-gray-700">
            Random Password Generator
          </h1>
        </div>

        <div className="p-6 space-y-8">
          {/* Password Display */}
          <div className="relative border border-gray-300 rounded-xl px-4 py-3">
            <p className="text-lg font-medium text-gray-700 break-all">
              {password}
            </p>

            <button
              onClick={copyPassword}
              className="absolute right-4 top-1/2 -translate-y-1/2 flex items-center justify-center text-gray-500 hover:text-[#8b6df6] transition-all duration-300"
            >
              {copied ? (
                <span className="text-green-600 text-sm font-semibold">
                  Copied!
                </span>
              ) : (
                <Copy size={22} />
              )}
            </button>
          </div>

          {/* Slider */}
          <div className="flex items-center gap-4">
            <input
              type="range"
              min="8"
              max="15"
              value={length}
              onChange={(e) => setLength(Number(e.target.value))}
              className="w-full accent-[#8b6df6] cursor-pointer"
            />

            <span className="text-lg font-medium text-gray-700">{length}</span>
          </div>

          {/* Generate Button */}
          <button
            onClick={generatePass}
            className="w-full bg-[#8b6df6] hover:bg-[#483a78] text-white text-lg font-medium py-4 rounded-xl transition duration-300 shadow-md hover:shadow-lg"
          >
            Generate Password
          </button>
        </div>
      </div>
    </div>
  );
};

export default Password;
