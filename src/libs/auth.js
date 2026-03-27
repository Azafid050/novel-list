"use client";
import { useSession, signIn, signOut } from "next-auth/react";

export default function UserActionButton() {
  const { data: session, status } = useSession();

  if (status === "loading") {
    return <button disabled>Loading...</button>;
  }

  if (!session) {
    return (
      <button
        onClick={() => signIn("github")}
        className="text-white hover:text-yellow-300 transition-colors"
      >
        Sign In
      </button>
    );
  }

  return (
    <button
      onClick={() => signOut()}
      className="text-white hover:text-yellow-300 transition-colors"
    >
      Sign Out
    </button>
  );
}
