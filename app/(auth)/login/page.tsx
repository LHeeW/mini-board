import { loginAuth } from "@/actions/auth";
import Link from "next/link";

export default function LoginPage() {
  return (
    <div className="w-full min-h-screen flex justify-center items-center">
      <form
        action={loginAuth}
        className="p-4 flex flex-col gap-2 w-100 rounded-2xl shadow-2xl"
      >
        <h1>Login Form</h1>
        <input
          type="email"
          name="email"
          placeholder="Input Your Email..."
          className="p-2 border border-gray-300 rounded-2xl"
        />
        <input
          type="password"
          name="password"
          placeholder="Input Your Password"
          className="p-2 border border-gray-300 rounded-2xl"
        />
        <p className="self-end text-gray-400">
          아직 회원이 아니신가요?{" "}
          <Link href={"/signup"} className="text-gray-800">
            회원가입
          </Link>
        </p>
        <button
          type="submit"
          className="p-2 rounded-2xl bg-black text-white cursor-pointer"
        >
          Login
        </button>
      </form>
    </div>
  );
}
