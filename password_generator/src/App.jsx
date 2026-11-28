/* eslint-disable no-useless-assignment */
/* eslint-disable no-unused-vars */
import { useState, useCallback, useEffect, useRef } from "react";

function App() {
  const [length, setLength] = useState(8);
  const [numberAllowed, setnumberAllowed] = useState(false);
  const [charAllowed, setcharAllowed] = useState(false);
  const [password, setpassword] = useState("");

  const passwordGenerator = useCallback(() => {
    let pass = " ";
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
    if (numberAllowed) str += "0123456789";
    if (charAllowed) str += "!@#$%^&*()_+ {}[]";
    for (let i = 0; i <= length; i++) {
      let char = Math.floor(Math.random() * str.length + 1);
      pass += str.charAt(char);
      setpassword(pass);
    }
  }, [numberAllowed, charAllowed, length]);
  useEffect(() => {
    passwordGenerator();
  }, [length, numberAllowed, charAllowed, passwordGenerator]);

  const passwordref = useRef(null);
  const copyPasswordToClipboard = useCallback(() => {
    passwordref.current?.select();
    window.navigator.clipboard.writeText(password);
  }, [password]);

  return (
    <>
      <>
        <div className="w-full h-screen bg-black flex justify-center items-center">
          <div className="w-full max-w-xl mx-auto shadow-md rounded-lg px-6 py-8 bg-gray-800">
            <h1 className="text-2xl text-center text-white mb-6">
              Password Generator
            </h1>

            <div className="flex shadow rounded-lg overflow-hidden mb-4">
              <input
                type="text"
                value={password}
                className="outline-none w-full py-3 px-4 text-gray-700 bg-white"
                placeholder="Password"
                readOnly
                ref={passwordref}
              />
              <button onClick={copyPasswordToClipboard} className="outline-none bg-blue-700 text-white px-3 py-0.5 shrink-0">
                Copy{" "}
              </button>
            </div>
            <div className="flex text-sm gap-x-1">
              <div className="flex items-center gap-x-1">
                <input
                  type="range"
                  min={6}
                  max={15}
                  value={length}
                  className="cursor-pointer"
                  onChange={(e) => {
                    setLength(e.target.value);
                  }}
                ></input>
                <label className=" text-amber-500 ml-px text-xl">
                  length: {length}
                </label>
              </div>

              <div className="flex items-center gap-x-1">
                <input
                  type="checkbox"
                  defaultChecked={numberAllowed}
                  id="numberInput"
                  onChange={(e) => {
                    setnumberAllowed((prev) => !prev);
                  }}
                ></input>

                <label htmlFor="numberInput" className=" ml-px text-amber-500 text-xl">Numbers</label>
              </div>
              <div className="flex items-center gap-x-1">
                <input
                  type="checkbox"
                  defaultChecked={charAllowed}
                  id="charInput"
                  onChange={(e) => {
                    setcharAllowed((prev) => !prev);
                  }}
                ></input>
                <label  htmlFor="charInput" className="ml-px text-amber-500 text-xl">
                  characters
                </label>
              </div>
            </div>
          </div>
        </div>
      </>
    </>
  );
}

export default App;
