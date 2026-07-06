"use client";

import React, { useState, ChangeEvent } from "react";
import Head from "next/head";
import { useRouter } from "next/navigation";
import { handleDummyAction, handleLoginSubmit } from "@/components/componentFunctions";

export default function Login(): React.JSX.Element {
  const router = useRouter();
  const [employeeId, setEmployeeId] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>): void => {
    handleLoginSubmit(event, { employeeId, password, rememberMe }, () => {
      router.push("/fleetManagemantsection");
    });
  };

  return (
    <>
      {/* Material Icons Import */}
      <Head>
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1"
        />
      </Head>

      <div className="bg-surface text-on-surface min-h-screen flex flex-col relative overflow-hidden">

        {/* Background */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm z-10" />

          <div
            className="w-full h-full bg-cover bg-center"
            style={{
              backgroundImage:
                "url('https://lh3.googleusercontent.com/aida/AP1WRLtP46heNgz8vjzYFQdyNy_xC0yakxKgYPCwJX90vK_EY-IxVDP9ExOzjwhaVrRI-s3dBhFhjXfzPcOFzEQEKy3d6fdBIbnKc6CwOgRmNEA16Y2GlwMaD7bLSkTP4Sp1-sDcD6W3GjeiS8j59_jmgcYUq3S5bLUrFbVAUFJa11DIdWHV_w_E1LGzZXeKvbTme-2KwJeWbPpSwSZkNLgaM0BuOcQ_DuGWEMMnS13CN_xt1eD8TK6Jv8P8KF0')",
            }}
          />
        </div>

        {/* Main */}
        <main className="relative z-20 flex-grow flex items-center justify-center p-6">

          {/* Login Card */}
          <div className="bg-white border rounded-xl p-8 w-full max-w-md shadow-xl">

            {/* Header */}
            <div className="text-center mb-8">

              <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-gray-100 border mb-4">

                <span
                  className="material-symbols-outlined text-3xl"
                  style={{
                    fontVariationSettings:
                      "'FILL' 1,'wght' 400,'GRAD' 0,'opsz' 24",
                  }}
                >
                  local_shipping
                </span>

              </div>

              <h1 className="text-2xl font-bold">
                Qaswa Petroleum Pvt Ltd
              </h1>

              <p className="text-gray-500 mt-2">
                Secure Fleet Management Access
              </p>
            </div>

            {/* Form */}
            <form
              className="space-y-5"
              onSubmit={handleSubmit}
            >
              {/* Employee ID */}
              <div>
                <label className="block mb-2 font-medium">
                  Employee ID
                </label>

                <div className="relative">
                  <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                    badge
                  </span>

                  <input
                    type="text"
                    value={employeeId}
                    onChange={(
                      e: ChangeEvent<HTMLInputElement>
                    ) => setEmployeeId(e.target.value)}
                    placeholder="Enter your ID"
                    className="w-full border rounded-lg pl-11 pr-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none"
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <label className="block mb-2 font-medium">
                  Password
                </label>

                <div className="relative">
                  <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                    lock
                  </span>

                  <input
                    type="password"
                    value={password}
                    onChange={(
                      e: ChangeEvent<HTMLInputElement>
                    ) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    className="w-full border rounded-lg pl-11 pr-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none"
                  />
                </div>
              </div>

              {/* Remember Me */}
              <div className="flex justify-between items-center">

                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(
                      e: ChangeEvent<HTMLInputElement>
                    ) =>
                      setRememberMe(e.target.checked)
                    }
                  />

                  <span className="text-sm">
                    Remember me
                  </span>
                </label>

                <button
                  type="button"
                  onClick={() => handleDummyAction("Forgot Password", { section: "Login" })}
                  className="text-blue-600 text-sm hover:underline"
                >
                  Forgot Password?
                </button>

              </div>

              {/* Button */}
              <button
                type="submit"
                className="w-full bg-black text-white py-3 rounded-lg hover:opacity-90 transition flex items-center justify-center gap-2"
              >
                SIGN IN

                <span className="material-symbols-outlined">
                  arrow_forward
                </span>
              </button>

            </form>

          </div>

        </main>

        {/* Footer */}
        <footer className="relative z-20 bg-white border-t p-4 text-center text-sm">
          &copy; 2024 Qaswa Petroleum Pvt Ltd. All rights reserved.
        </footer>
      </div>
    </>
  );
}