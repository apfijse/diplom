"use client";

import Link from "next/link";


interface ProfileNavigationProps {
  activeTab: string;
}

export default function ProfileNavigation({ activeTab }: ProfileNavigationProps) {

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="space-y-8">
        <div>
          <h3 className="text-lg font-semibold  mb-4">Manage My Account</h3>
          <ul className="space-y-3">
            <li>
              <Link
                href="/profile?tab=profile"
                className={`block pl-4 py-2 rounded-lg transition-colors ${
                  activeTab === "profile"
                    ? "bg-gray-100"
                    : ""
                }`}
              >
                My Profile
              </Link>
            </li>
            <li>
              <Link
                href="/profile?tab=address"
                className={`block pl-4 py-2 rounded-lg transition-colors ${
                  activeTab === "address"
                    ? " bg-gray-100"
                    : "  "
                }`}
              >
                Address Book
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}