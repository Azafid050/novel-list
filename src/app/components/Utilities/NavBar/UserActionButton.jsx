"use client";

import { useSession, signIn, signOut } from "next-auth/react";
import Link from "next/link";

export default function UserActionButton() {
  const { data: session, status } = useSession();

  if (status === "loading") {
    return <button disabled>Loading...</button>;
  }

  // Tentukan label dan URL aksi
  const actionLabel = session ? "Sign Out" : "Sign In";
  const actionURL = session
    ? "/api/auth/signout" // URL untuk logout
    : "/api/auth/signin"; // URL untuk login

  return (
    <Link
      href={actionURL}
      onClick={(e) => {
        // Pakai fungsi signIn/signOut supaya NextAuth handle redirect
        e.preventDefault();
        session ? signOut() : signIn("github");
      }}
      className="text-white hover:text-yellow-300 transition-colors"
    >
      {actionLabel}
    </Link>
  );
}
