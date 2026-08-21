import { signupAuth } from "@/actions/auth";
import Link from "next/link";

export default function SignupPage() {
  return (
    <div className="w-full min-h-screen flex justify-center items-center">
      <form
        action={signupAuth}
        className="p-4 flex flex-col gap-2 w-100 rounded-2xl shadow-2xl"
      >
        <h1>Signup Form</h1>
        <input
          type="email"
          name="email"
          placeholder="Input Your Email..."
          className="p-2 border border-gray-300 rounded-2xl"
        />
        <input
          type="text"
          name="bio"
          placeholder="Input Your Biography..."
          className="p-2 border border-gray-300 rounded-2xl"
        />
        <input
          type="password"
          name="password"
          placeholder="Input Your Password"
          className="p-2 border border-gray-300 rounded-2xl"
        />
        <p className="self-end text-gray-400">
          이미 가입하셨나요?{" "}
          <Link href={"/login"} className="text-gray-800">
            로그인
          </Link>
        </p>
        <button
          type="submit"
          className="p-2 rounded-2xl bg-black text-white cursor-pointer"
        >
          Register
        </button>
      </form>
    </div>
  );
}
